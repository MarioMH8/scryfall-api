import type { McpServer } from '@modelcontextprotocol/server';
import { z } from 'zod';

import type ScryfallApi from '../../src';
import type { CardSearch } from '../../src';
import type { Card } from '../../src/api/card/card.types';
import type { ProjectionOptions } from './projections';
import Projections from './projections';
import ToolRegistrar from './register';
import projectionFields from './schemas';

const idField = z.string().trim().min(1).describe('Scryfall card id (UUID).');
const codeField = z.string().trim().min(1).describe('Set code, for example lea.');
const collectorNumberField = z
	.union([z.number(), z.string().trim().min(1)])
	.describe('Collector number inside the set.');
const cardIdentifierSchema = z.union([
	z.object({ collector_number: z.string().trim().min(1), set: z.string().trim().min(1) }),
	z.object({ id: z.string().trim().min(1) }),
	z.object({ illustration_id: z.string().trim().min(1) }),
	z.object({ mtgo_id: z.number().int() }),
	z.object({ multiverse_id: z.number().int() }),
	z.object({ name: z.string().trim().min(1), set: z.string().trim().min(1).optional() }),
	z.object({ oracle_id: z.string().trim().min(1) }),
]);

const cardProjectionSchema = z.object({ ...projectionFields, id: idField });
const nameSchema = z.object({
	...projectionFields,
	fuzzy: z.boolean().optional().describe('Use fuzzy name matching instead of exact matching.'),
	name: z.string().trim().min(1).describe('Exact or partial card name.'),
	set: codeField.optional(),
});
const cardBySetSchema = z.object({
	...projectionFields,
	collectorNumber: collectorNumberField,
	lang: z.string().trim().min(1).optional().describe('Language code, for example ja.'),
	set: codeField,
});
const collectionSchema = z.object({
	...projectionFields,
	identifiers: z.array(cardIdentifierSchema).min(1).describe('Scryfall card identifiers.'),
});
const manifestSchema = z.object({
	lang: z.string().trim().min(1).optional().describe('Language to filter by.'),
	limit: z.number().int().min(1).max(100).optional().describe('Maximum entries to return (default 20).'),
	order: z.enum(['imageupdated', 'released']).optional().describe('Order of the manifest entries.'),
	page: z.number().int().min(1).optional().describe('Manifest page to retrieve.'),
});
const searchSchema = z.object({
	...projectionFields,
	dir: z.enum(['asc', 'auto', 'desc']).optional(),
	includeExtras: z.boolean().optional(),
	includeMultilingual: z.boolean().optional(),
	includeVariations: z.boolean().optional(),
	limit: z
		.number()
		.int()
		.min(1)
		.max(175)
		.optional()
		.describe('Requested number of cards; omit to return just the requested page.'),
	order: z
		.enum([
			'artist',
			'cmc',
			'color',
			'edhrec',
			'eur',
			'name',
			'penny',
			'power',
			'rarity',
			'released',
			'review',
			'set',
			'tix',
			'toughness',
			'usd',
		])
		.optional(),
	page: z.number().int().min(1).optional(),
	pretty: z.boolean().optional(),
	query: z.string().trim().min(1).describe('Scryfall search syntax query, for example set:lea name:lotus.'),
	unique: z.enum(['art', 'cards', 'prints']).optional(),
});

class CardTools {
	static register(server: McpServer, api: ScryfallApi): void {
		ToolRegistrar.register(server, {
			annotations: { readOnlyHint: true },
			description: 'Get a Scryfall card by its Scryfall id (compact summary by default).',
			handler: async (input: ProjectionOptions & { id: string }) =>
				Projections.projectCard(await api.cards.byId(input.id), input),
			inputSchema: cardProjectionSchema,
			name: 'get_card_by_id',
		});

		ToolRegistrar.register(server, {
			annotations: { readOnlyHint: true },
			description: 'Get a Scryfall card by its Magic Arena id.',
			handler: async (input: ProjectionOptions & { id: number }) =>
				Projections.projectCard(await api.cards.byArenaId(input.id), input),
			inputSchema: this.numericCardProjectionSchema('Arena'),
			name: 'get_card_by_arena_id',
		});

		ToolRegistrar.register(server, {
			annotations: { readOnlyHint: true },
			description: 'Get a Scryfall card by its Cardmarket id.',
			handler: async (input: ProjectionOptions & { id: number }) =>
				Projections.projectCard(await api.cards.byCardmarketId(input.id), input),
			inputSchema: this.numericCardProjectionSchema('Cardmarket'),
			name: 'get_card_by_cardmarket_id',
		});

		ToolRegistrar.register(server, {
			annotations: { readOnlyHint: true },
			description: 'Get a Scryfall card by its Magic Online (MTGO) id.',
			handler: async (input: ProjectionOptions & { id: number }) =>
				Projections.projectCard(await api.cards.byMtgoId(input.id), input),
			inputSchema: this.numericCardProjectionSchema('MTGO'),
			name: 'get_card_by_mtgo_id',
		});

		ToolRegistrar.register(server, {
			annotations: { readOnlyHint: true },
			description: 'Get a Scryfall card by its Multiverse id.',
			handler: async (input: ProjectionOptions & { id: number }) =>
				Projections.projectCard(await api.cards.byMultiverseId(input.id), input),
			inputSchema: this.numericCardProjectionSchema('Multiverse'),
			name: 'get_card_by_multiverse_id',
		});

		ToolRegistrar.register(server, {
			annotations: { readOnlyHint: true },
			description: 'Get a Scryfall card by its TCGplayer id.',
			handler: async (input: ProjectionOptions & { id: number }) =>
				Projections.projectCard(await api.cards.byTcgPlayerId(input.id), input),
			inputSchema: this.numericCardProjectionSchema('TCGplayer'),
			name: 'get_card_by_tcgplayer_id',
		});

		ToolRegistrar.register(server, {
			annotations: { readOnlyHint: true },
			description: 'Get a Scryfall card by exact or fuzzy name, optionally filtered by set code.',
			handler: async (
				input: ProjectionOptions & { fuzzy?: boolean | undefined; name: string; set?: string | undefined }
			) => {
				const card =
					input.set === undefined
						? await api.cards.byName(input.name, input.fuzzy ?? false)
						: await api.cards.byName(input.name, input.set, input.fuzzy ?? false);

				return Projections.projectCard(card, input);
			},
			inputSchema: nameSchema,
			name: 'get_card_by_name',
		});

		ToolRegistrar.register(server, {
			annotations: { readOnlyHint: true },
			description: 'Get a Scryfall card by set code and collector number, optionally in a language.',
			handler: async (
				input: ProjectionOptions & { collectorNumber: number | string; lang?: string | undefined; set: string }
			) => Projections.projectCard(await api.cards.bySet(input.set, input.collectorNumber, input.lang), input),
			inputSchema: cardBySetSchema,
			name: 'get_card_by_set',
		});

		ToolRegistrar.register(server, {
			annotations: { readOnlyHint: true },
			description: 'Resolve a batch of Scryfall card identifiers (the API batches at 75 per request).',
			handler: async (input: ProjectionOptions & { identifiers: unknown[] }) =>
				Projections.projectCards(await api.cards.collection(...(input.identifiers as never[])), input),
			inputSchema: collectionSchema,
			name: 'get_cards_collection',
		});

		ToolRegistrar.register(server, {
			annotations: { readOnlyHint: true },
			description:
				'Read one page of the Scryfall card manifest (15,000 lightweight entries per page; returns the first 20 by default).',
			handler: async (input: {
				lang?: string | undefined;
				limit?: number | undefined;
				order?: 'imageupdated' | 'released' | undefined;
				page?: number | undefined;
			}) => {
				const options = {
					...(input.lang !== undefined && { lang: input.lang }),
					...(input.order !== undefined && { order: input.order }),
					...(input.page !== undefined && { page: input.page }),
				};
				const result = await api.cards.manifest(options);
				const limit = input.limit ?? 20;

				return {
					data: result.data.slice(0, limit),
					has_more: result.has_more ?? false,
					next_page: result.next_page,
					returned: Math.min(limit, result.data.length),
					total_cards: result.total_cards,
				};
			},
			inputSchema: manifestSchema,
			name: 'get_card_manifest',
		});

		ToolRegistrar.register(server, {
			annotations: { readOnlyHint: true },
			description: 'Get a random Scryfall card.',
			handler: async (input: ProjectionOptions) => Projections.projectCard(await api.cards.random(), input),
			inputSchema: z.object({ ...projectionFields }),
			name: 'get_random_card',
		});

		ToolRegistrar.register(server, {
			annotations: { readOnlyHint: true },
			description:
				'Search Scryfall cards with the Scryfall query syntax. Returns one page by default, or `limit` cards across pages.',
			handler: async (input: {
				detail?: 'full' | 'summary' | undefined;
				dir?: 'asc' | 'auto' | 'desc' | undefined;
				fields?: string[] | undefined;
				includeExtras?: boolean | undefined;
				includeMultilingual?: boolean | undefined;
				includeVariations?: boolean | undefined;
				limit?: number | undefined;
				order?:
					| 'artist'
					| 'cmc'
					| 'color'
					| 'edhrec'
					| 'eur'
					| 'name'
					| 'penny'
					| 'power'
					| 'rarity'
					| 'released'
					| 'review'
					| 'set'
					| 'tix'
					| 'toughness'
					| 'usd'
					| undefined;
				page?: number | undefined;
				pretty?: boolean | undefined;
				query: string;
				unique?: 'art' | 'cards' | 'prints' | undefined;
			}) => {
				const options: CardSearch = {
					...(input.dir !== undefined && { dir: input.dir }),
					...(input.includeExtras !== undefined && { include_extras: input.includeExtras }),
					...(input.includeMultilingual !== undefined && {
						include_multilingual: input.includeMultilingual,
					}),
					...(input.includeVariations !== undefined && { include_variations: input.includeVariations }),
					...(input.order !== undefined && { order: input.order }),
					...(input.page !== undefined && { page: input.page }),
					...(input.pretty !== undefined && { pretty: input.pretty }),
					...(input.unique !== undefined && { unique: input.unique }),
				};
				const page = api.cards.search(input.query, options);
				const cards: Card[] = input.limit === undefined ? await page.next() : await page.get(input.limit);

				return {
					count: page.count,
					data: Projections.projectCards(cards, input),
					has_more: page.hasMore,
					returned: cards.length,
				};
			},
			inputSchema: searchSchema,
			name: 'search_cards',
		});

		ToolRegistrar.register(server, {
			annotations: { readOnlyHint: true },
			description: 'Autocomplete card names from a partial name.',
			handler: async (input: { name: string }) => await api.cards.autoCompleteName(input.name),
			inputSchema: z.object({ name: z.string().trim().min(1).describe('Partial card name.') }),
			name: 'autocomplete_card_name',
		});
	}

	private static numericCardProjectionSchema(label: string) {
		return z.object({ ...projectionFields, id: this.numericIdField(label) });
	}

	private static numericIdField(label: string) {
		return z.number().int().describe(`${label} id.`);
	}
}

export default CardTools;
