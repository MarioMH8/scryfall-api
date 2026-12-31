import type { McpServer } from '@modelcontextprotocol/server';
import { z } from 'zod';

import type ScryfallApi from '../../src';
import ToolRegistrar from './register';

const cardIdField = z.string().trim().min(1).describe('Scryfall card id (UUID).');
const codeField = z.string().trim().min(1).describe('Set code, for example lea.');
const collectorNumberField = z
	.union([z.number(), z.string().trim().min(1)])
	.describe('Collector number inside the set.');

class RulingTools {
	static register(server: McpServer, api: ScryfallApi): void {
		ToolRegistrar.register(server, {
			annotations: { readOnlyHint: true },
			description: 'List the rulings of a card by its Scryfall id.',
			handler: async (input: { id: string }) => await api.rulings.byId(input.id),
			inputSchema: z.object({ id: cardIdField }),
			name: 'get_rulings_by_card_id',
		});

		ToolRegistrar.register(server, {
			annotations: { readOnlyHint: true },
			description: 'List the rulings of a card by its Magic Arena id.',
			handler: async (input: { id: number }) => await api.rulings.byArenaId(input.id),
			inputSchema: z.object({ id: this.numericIdField('Arena') }),
			name: 'get_rulings_by_arena_id',
		});

		ToolRegistrar.register(server, {
			annotations: { readOnlyHint: true },
			description: 'List the rulings of a card by its Magic Online (MTGO) id.',
			handler: async (input: { id: number }) => await api.rulings.byMtgoId(input.id),
			inputSchema: z.object({ id: this.numericIdField('MTGO') }),
			name: 'get_rulings_by_mtgo_id',
		});

		ToolRegistrar.register(server, {
			annotations: { readOnlyHint: true },
			description: 'List the rulings of a card by its Multiverse id.',
			handler: async (input: { id: number }) => await api.rulings.byMultiverseId(input.id),
			inputSchema: z.object({ id: this.numericIdField('Multiverse') }),
			name: 'get_rulings_by_multiverse_id',
		});

		ToolRegistrar.register(server, {
			annotations: { readOnlyHint: true },
			description: 'List the rulings of a card by set code and collector number.',
			handler: async (input: { collectorNumber: number | string; set: string }) =>
				await api.rulings.bySet(input.set, input.collectorNumber),
			inputSchema: z.object({ collectorNumber: collectorNumberField, set: codeField }),
			name: 'get_rulings_by_set',
		});
	}

	private static numericIdField(label: string) {
		return z.number().int().describe(`${label} id.`);
	}
}

export default RulingTools;
