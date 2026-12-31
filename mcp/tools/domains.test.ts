import { describe, expect, it } from 'bun:test';

import type ScryfallApi from '../../src';
import { UnknownScryfallError } from '../../src/error';
import type { CapturedTool } from '../test-support';
import McpTestSupport from '../test-support';

interface Call {
	args: unknown[];
	method: string;
	namespace: string;
}

function requireTool(tools: Map<string, CapturedTool>, name: string): CapturedTool {
	const found = tools.get(name);
	if (found === undefined) {
		throw new Error(`Missing tool ${name}`);
	}

	return found;
}

function createStub(namespaces: Record<string, Record<string, (...arguments_: unknown[]) => unknown>>) {
	const calls: Call[] = [];
	const api: Record<string, Record<string, (...arguments_: unknown[]) => unknown>> = {};
	for (const [namespace, methods] of Object.entries(namespaces)) {
		const wrapped: Record<string, (...arguments_: unknown[]) => unknown> = {};
		for (const [method, implementation] of Object.entries(methods)) {
			wrapped[method] = (...arguments_: unknown[]) => {
				calls.push({ args: arguments_, method, namespace });

				return implementation(...arguments_);
			};
		}
		api[namespace] = wrapped;
	}

	return { api: api as unknown as ScryfallApi, calls };
}

describe('MCP set tools', () => {
	it('covers the set methods with their arguments', async () => {
		const { api, calls } = createStub({
			sets: {
				all: () => Promise.resolve([{ code: 'lea' }]),
				byCode: () => Promise.resolve({ code: 'lea' }),
				byId: () => Promise.resolve({ code: 'lea' }),
				byTcgPlayerId: () => Promise.resolve({ code: 'lea' }),
			},
		});
		const tools = McpTestSupport.captureTools(api);

		expect(
			McpTestSupport.payloadOf<{ code: string }[]>(await requireTool(tools, 'list_sets').invoke({}))
		).toHaveLength(1);
		await requireTool(tools, 'get_set_by_code').invoke({ code: 'lea' });
		await requireTool(tools, 'get_set_by_id').invoke({ id: 'set-id' });
		await requireTool(tools, 'get_set_by_tcgplayer_id').invoke({ id: 55_000 });

		expect(calls).toEqual([
			{ args: [], method: 'all', namespace: 'sets' },
			{ args: ['lea'], method: 'byCode', namespace: 'sets' },
			{ args: ['set-id'], method: 'byId', namespace: 'sets' },
			{ args: [55_000], method: 'byTcgPlayerId', namespace: 'sets' },
		]);
	});
});

describe('MCP ruling tools', () => {
	it('covers the ruling methods with their arguments', async () => {
		const { api, calls } = createStub({
			rulings: {
				byArenaId: () => Promise.resolve([]),
				byId: () => Promise.resolve([]),
				byMtgoId: () => Promise.resolve([]),
				byMultiverseId: () => Promise.resolve([]),
				bySet: () => Promise.resolve([]),
			},
		});
		const tools = McpTestSupport.captureTools(api);

		await requireTool(tools, 'get_rulings_by_card_id').invoke({ id: 'card-id' });
		await requireTool(tools, 'get_rulings_by_arena_id').invoke({ id: 67_330 });
		await requireTool(tools, 'get_rulings_by_mtgo_id').invoke({ id: 48_338 });
		await requireTool(tools, 'get_rulings_by_multiverse_id').invoke({ id: 369_030 });
		await requireTool(tools, 'get_rulings_by_set').invoke({ collectorNumber: 'ARB-1', set: 'plst' });

		expect(calls).toEqual([
			{ args: ['card-id'], method: 'byId', namespace: 'rulings' },
			{ args: [67_330], method: 'byArenaId', namespace: 'rulings' },
			{ args: [48_338], method: 'byMtgoId', namespace: 'rulings' },
			{ args: [369_030], method: 'byMultiverseId', namespace: 'rulings' },
			{ args: ['plst', 'ARB-1'], method: 'bySet', namespace: 'rulings' },
		]);
	});
});

describe('MCP symbology tools', () => {
	it('lists symbols and parses a mana cost', async () => {
		const { api, calls } = createStub({
			symbology: {
				all: () => Promise.resolve([{ symbol: '{U}' }]),
				parseMana: () => Promise.resolve({ cmc: 2 }),
			},
		});
		const tools = McpTestSupport.captureTools(api);

		expect(
			McpTestSupport.payloadOf<{ symbol: string }[]>(await requireTool(tools, 'list_symbology').invoke({}))
		).toHaveLength(1);
		const cost = McpTestSupport.payloadOf<{ cmc: number }>(
			await requireTool(tools, 'parse_mana_cost').invoke({ mana: '{1}{U}' })
		);
		expect(cost.cmc).toBe(2);

		expect(calls).toEqual([
			{ args: [], method: 'all', namespace: 'symbology' },
			{ args: ['{1}{U}'], method: 'parseMana', namespace: 'symbology' },
		]);
	});
});

describe('MCP catalog tools', () => {
	it('registers one tool per catalog and filters and limits values', async () => {
		const { api, calls } = createStub({
			catalogs: {
				abilityWords: () => Promise.resolve(['Landfall']),
				artifactTypes: () => Promise.resolve(['Equipment']),
				artistNames: () => Promise.resolve([]),
				cardNames: () => Promise.resolve(['Black Lotus', 'Lightning Bolt', 'Lightning Greaves']),
				cardTypes: () => Promise.resolve([]),
				creatureTypes: () => Promise.resolve([]),
				enchantmentTypes: () => Promise.resolve([]),
				flavorWords: () => Promise.resolve([]),
				keywordAbilities: () => Promise.resolve([]),
				keywordActions: () => Promise.resolve([]),
				landTypes: () => Promise.resolve([]),
				loyalties: () => Promise.resolve([]),
				planeswalkerTypes: () => Promise.resolve([]),
				powers: () => Promise.resolve([]),
				spellTypes: () => Promise.resolve([]),
				supertypes: () => Promise.resolve([]),
				toughnesses: () => Promise.resolve([]),
				watermarks: () => Promise.resolve([]),
				wordBank: () => Promise.resolve([]),
			},
		});
		const tools = McpTestSupport.captureTools(api);

		const nonCatalogTools = new Set(['list_bulk_data', 'list_migrations', 'list_sets', 'list_symbology']);
		const catalogTools = tools
			.keys()
			.filter(name => name.startsWith('list_') && !nonCatalogTools.has(name))
			.toArray();
		expect(catalogTools).toHaveLength(19);

		const filtered = McpTestSupport.payloadOf<{ returned: number; total: number; values: string[] }>(
			await requireTool(tools, 'list_card_names').invoke({ filter: 'LIGHTNING', limit: 1 })
		);
		expect(filtered).toEqual({ returned: 1, total: 2, values: ['Lightning Bolt'] });

		const all = McpTestSupport.payloadOf<{ returned: number; values: string[] }>(
			await requireTool(tools, 'list_card_names').invoke({})
		);
		expect(all.values).toHaveLength(3);

		await requireTool(tools, 'list_ability_words').invoke({});
		expect(calls.map(call => call.method)).toEqual(['cardNames', 'cardNames', 'abilityWords']);
	});
});

describe('MCP bulk data and migration tools', () => {
	it('covers the bulk data methods', async () => {
		const { api, calls } = createStub({
			bulkData: {
				all: () => Promise.resolve([]),
				byId: () => Promise.resolve({ id: 'bulk-id' }),
				byType: () => Promise.resolve({ type: 'oracle_cards' }),
			},
		});
		const tools = McpTestSupport.captureTools(api);

		await requireTool(tools, 'list_bulk_data').invoke({});
		await requireTool(tools, 'get_bulk_data_by_id').invoke({ id: 'bulk-id' });
		await requireTool(tools, 'get_bulk_data_by_type').invoke({ type: 'oracle_cards' });

		expect(calls).toEqual([
			{ args: [], method: 'all', namespace: 'bulkData' },
			{ args: ['bulk-id'], method: 'byId', namespace: 'bulkData' },
			{ args: ['oracle_cards'], method: 'byType', namespace: 'bulkData' },
		]);
	});

	it('covers the migration methods', async () => {
		const { api, calls } = createStub({
			migrations: {
				all: () => Promise.resolve({ data: [] }),
				byId: () => Promise.resolve({ id: 'migration-id' }),
			},
		});
		const tools = McpTestSupport.captureTools(api);

		await requireTool(tools, 'list_migrations').invoke({});
		await requireTool(tools, 'list_migrations').invoke({ page: 2 });
		await requireTool(tools, 'get_migration_by_id').invoke({ id: 'migration-id' });

		expect(calls).toEqual([
			{ args: [], method: 'all', namespace: 'migrations' },
			{ args: [2], method: 'all', namespace: 'migrations' },
			{ args: ['migration-id'], method: 'byId', namespace: 'migrations' },
		]);
	});
});

describe('MCP tool errors', () => {
	it('reports unknown Scryfall errors as tool errors', async () => {
		const { api } = createStub({
			sets: {
				byCode: () => {
					throw new UnknownScryfallError('No set answered.');
				},
			},
		});
		const result = await requireTool(McpTestSupport.captureTools(api), 'get_set_by_code').invoke({ code: 'lea' });

		expect(result.isError).toBe(true);
		expect(McpTestSupport.textOf(result)).toContain('No set answered.');
	});
});
