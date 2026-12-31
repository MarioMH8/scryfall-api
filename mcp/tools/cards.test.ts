import { describe, expect, it } from 'bun:test';

import type ScryfallApi from '../../src';
import type { Card } from '../../src';
import { InvalidScryfallArgumentError, ScryfallError } from '../../src/error';
import type { CapturedTool } from '../test-support';
import McpTestSupport from '../test-support';

interface Call {
	args: unknown[];
	method: string;
}

const card = {
	artist: 'Artist',
	cmc: 2,
	collector_number: '132',
	color_identity: ['B'],
	colors: ['B'],
	id: 'card-id',
	image_status: 'highres_scan',
	mana_cost: '{1}{B}',
	name: 'Blood Scrivener',
	oracle_id: 'oracle-id',
	oracle_text: 'If you have no cards in hand...',
	power: '2',
	rarity: 'rare',
	released_at: new Date('2013-05-03'),
	set: 'dgm',
	set_name: 'Dragon\u{2019}s Maze',
	toughness: '1',
	type_line: 'Creature \u{2014} Zombie Wizard',
	uri: 'https://api.scryfall.com/cards/card-id',
} as unknown as Card;

function createStub(cards: Record<string, (...arguments_: unknown[]) => unknown>) {
	const calls: Call[] = [];
	const wrapped: Record<string, (...arguments_: unknown[]) => unknown> = {};
	for (const [method, implementation] of Object.entries(cards)) {
		wrapped[method] = (...arguments_: unknown[]) => {
			calls.push({ args: arguments_, method });

			return implementation(...arguments_);
		};
	}

	return { api: { cards: wrapped } as unknown as ScryfallApi, calls };
}

function requireTool(tools: Map<string, CapturedTool>, name: string): CapturedTool {
	const found = tools.get(name);
	if (found === undefined) {
		throw new Error(`Missing tool ${name}`);
	}

	return found;
}

describe('MCP card tools', () => {
	it('registers one tool per card method', () => {
		const { api } = createStub({});
		const tools = McpTestSupport.captureTools(api);

		const expected = [
			'autocomplete_card_name',
			'get_card_by_arena_id',
			'get_card_by_cardmarket_id',
			'get_card_by_id',
			'get_card_by_multiverse_id',
			'get_card_by_mtgo_id',
			'get_card_by_name',
			'get_card_by_set',
			'get_card_by_tcgplayer_id',
			'get_card_manifest',
			'get_cards_collection',
			'get_random_card',
			'search_cards',
		].toSorted((left, right) => left.localeCompare(right));

		const registered = new Set(tools.keys());

		expect(expected.filter(name => registered.has(name))).toEqual(expected);
	});

	it('returns a compact card summary by default and the raw card on detail full', async () => {
		const { api, calls } = createStub({ byId: () => Promise.resolve(card) });
		const tools = McpTestSupport.captureTools(api);
		const cardTool = requireTool(tools, 'get_card_by_id');

		const summary = McpTestSupport.payloadOf<Record<string, unknown>>(await cardTool.invoke({ id: 'card-id' }));
		expect(summary['name']).toBe('Blood Scrivener');
		expect(summary['uri']).toBeUndefined();
		expect(calls[0]?.args).toEqual(['card-id']);

		const full = McpTestSupport.payloadOf<Record<string, unknown>>(
			await cardTool.invoke({ detail: 'full', id: 'card-id' })
		);
		expect(full['uri']).toBe('https://api.scryfall.com/cards/card-id');

		const picked = McpTestSupport.payloadOf<Record<string, unknown>>(
			await cardTool.invoke({ fields: ['name'], id: 'card-id' })
		);
		expect(picked).toEqual({ name: 'Blood Scrivener' });
	});

	it('forwards numeric ids to the matching card lookup', async () => {
		const { api, calls } = createStub({
			byArenaId: () => Promise.resolve(card),
			byCardmarketId: () => Promise.resolve(card),
			byMtgoId: () => Promise.resolve(card),
			byMultiverseId: () => Promise.resolve(card),
			byTcgPlayerId: () => Promise.resolve(card),
		});
		const tools = McpTestSupport.captureTools(api);

		await requireTool(tools, 'get_card_by_arena_id').invoke({ id: 67_330 });
		await requireTool(tools, 'get_card_by_cardmarket_id').invoke({ id: 379_041 });
		await requireTool(tools, 'get_card_by_mtgo_id').invoke({ id: 48_338 });
		await requireTool(tools, 'get_card_by_multiverse_id').invoke({ id: 369_030 });
		await requireTool(tools, 'get_card_by_tcgplayer_id').invoke({ id: 1030 });

		expect(calls).toEqual([
			{ args: [67_330], method: 'byArenaId' },
			{ args: [379_041], method: 'byCardmarketId' },
			{ args: [48_338], method: 'byMtgoId' },
			{ args: [369_030], method: 'byMultiverseId' },
			{ args: [1030], method: 'byTcgPlayerId' },
		]);
	});

	it('maps the by-name tool over the two overloads', async () => {
		const { api, calls } = createStub({ byName: () => Promise.resolve(card) });
		const tools = McpTestSupport.captureTools(api);

		await requireTool(tools, 'get_card_by_name').invoke({ fuzzy: true, name: 'Blood Scrivener', set: 'dgm' });
		await requireTool(tools, 'get_card_by_name').invoke({ name: 'Blood Scrivener' });

		expect(calls).toEqual([
			{ args: ['Blood Scrivener', 'dgm', true], method: 'byName' },
			{ args: ['Blood Scrivener', false], method: 'byName' },
		]);
	});

	it('maps the by-set tool with the optional language', async () => {
		const { api, calls } = createStub({ bySet: () => Promise.resolve(card) });
		const tools = McpTestSupport.captureTools(api);

		await requireTool(tools, 'get_card_by_set').invoke({ collectorNumber: 1, lang: 'ja', set: 'dom' });

		expect(calls).toEqual([{ args: ['dom', 1, 'ja'], method: 'bySet' }]);
	});

	it('spreads collection identifiers and projects the cards', async () => {
		const { api, calls } = createStub({ collection: () => Promise.resolve([card, card]) });
		const tools = McpTestSupport.captureTools(api);

		const result = await requireTool(tools, 'get_cards_collection').invoke({
			identifiers: [{ id: 'one' }, { multiverse_id: 2 }],
		});

		expect(calls[0]?.method).toBe('collection');
		expect(calls[0]?.args).toEqual([{ id: 'one' }, { multiverse_id: 2 }]);
		const payload = McpTestSupport.payloadOf<{ name: string }[]>(result);
		expect(payload).toHaveLength(2);
		expect(payload[0]?.name).toBe('Blood Scrivener');
	});

	it('slices the manifest page to the requested limit', async () => {
		const entries = Array.from({ length: 30 }, (_, index) => ({ id: `entry-${String(index)}` }));
		const { api, calls } = createStub({
			manifest: () => Promise.resolve({ data: entries, has_more: true, next_page: 'next', total_cards: 15_000 }),
		});
		const tools = McpTestSupport.captureTools(api);

		const defaultPage = McpTestSupport.payloadOf<{ data: unknown[]; returned: number }>(
			await requireTool(tools, 'get_card_manifest').invoke({})
		);
		expect(defaultPage.returned).toBe(20);
		expect(defaultPage.data).toHaveLength(20);
		expect(calls[0]?.args).toEqual([{}]);

		const small = McpTestSupport.payloadOf<{ data: unknown[]; returned: number }>(
			await requireTool(tools, 'get_card_manifest').invoke({ lang: 'ja', limit: 5, order: 'released', page: 2 })
		);
		expect(small.returned).toBe(5);
		expect(calls[1]?.args).toEqual([{ lang: 'ja', order: 'released', page: 2 }]);
	});

	it('search cards uses one page or drains until the limit', async () => {
		const page = {
			count: 12,
			get: (limit: number) => Promise.resolve(Array.from({ length: limit }, () => card)),
			hasMore: true,
			next: () => Promise.resolve([card]),
		};
		const calls: unknown[][] = [];
		const { api } = createStub({
			search: (...arguments_: unknown[]) => {
				calls.push(arguments_);

				return page;
			},
		});
		const tools = McpTestSupport.captureTools(api);

		const onePage = McpTestSupport.payloadOf<{ data: unknown[]; returned: number }>(
			await requireTool(tools, 'search_cards').invoke({ query: 'set:lea name:lotus' })
		);
		expect(onePage.returned).toBe(1);
		expect(calls[0]).toEqual(['set:lea name:lotus', {}]);

		const limited = McpTestSupport.payloadOf<{ returned: number }>(
			await requireTool(tools, 'search_cards').invoke({
				includeExtras: true,
				limit: 3,
				page: 2,
				query: 'type:creature',
				unique: 'prints',
			})
		);
		expect(limited.returned).toBe(3);
		expect(calls[1]).toEqual(['type:creature', { include_extras: true, page: 2, unique: 'prints' }]);
	});

	it('random and autocomplete delegate to the sandboxed api', async () => {
		const { api, calls } = createStub({
			autoCompleteName: () => Promise.resolve(['Blood Scrivener']),
			random: () => Promise.resolve(card),
		});
		const tools = McpTestSupport.captureTools(api);

		const random = McpTestSupport.payloadOf<{ name: string }>(
			await requireTool(tools, 'get_random_card').invoke({})
		);
		expect(random.name).toBe('Blood Scrivener');

		const names = McpTestSupport.payloadOf<string[]>(
			await requireTool(tools, 'autocomplete_card_name').invoke({ name: 'bloodsc' })
		);
		expect(names).toEqual(['Blood Scrivener']);
		expect(calls.map(call => call.method).toSorted((left, right) => left.localeCompare(right))).toEqual([
			'autoCompleteName',
			'random',
		]);
	});

	it('turns library errors into MCP tool errors', async () => {
		const { api } = createStub({
			byId: () => {
				throw new ScryfallError('internal_error', 'Boom.', 500, 'api', undefined);
			},
		});
		const tools = McpTestSupport.captureTools(api);

		const error = await requireTool(tools, 'get_card_by_id').invoke({ id: 'card-id' });
		expect(error.isError).toBe(true);
		expect(McpTestSupport.textOf(error)).toContain('status 500');
		expect(McpTestSupport.textOf(error)).toContain('internal_error');

		const { api: invalidApi } = createStub({
			byId: () => {
				throw new InvalidScryfallArgumentError('id must be defined');
			},
		});
		const invalidError = await requireTool(McpTestSupport.captureTools(invalidApi), 'get_card_by_id').invoke({
			id: 'card-id',
		});
		expect(invalidError.isError).toBe(true);
		expect(McpTestSupport.textOf(invalidError)).toContain('Invalid argument: id must be defined');
	});
});
