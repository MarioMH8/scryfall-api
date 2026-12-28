import type { McpServer } from '@modelcontextprotocol/server';
import { z } from 'zod';

import type ScryfallApi from '../../src';
import ToolRegistrar from './register';

const codeField = z.string().trim().min(1).describe('Set code, for example lea.');
const idField = z.string().trim().min(1).describe('Scryfall set id (UUID).');
const tcgPlayerIdField = z.number().int().describe('TCGplayer set id.');

class SetTools {
	static register(server: McpServer, api: ScryfallApi): void {
		ToolRegistrar.register(server, {
			annotations: { readOnlyHint: true },
			description: 'List every Scryfall set with its code, name, type, card count and release date.',
			handler: async () => await api.sets.all(),
			inputSchema: z.object({}),
			name: 'list_sets',
		});

		ToolRegistrar.register(server, {
			annotations: { readOnlyHint: true },
			description: 'Get one Scryfall set by its set code.',
			handler: async (input: { code: string }) => await api.sets.byCode(input.code),
			inputSchema: z.object({ code: codeField }),
			name: 'get_set_by_code',
		});

		ToolRegistrar.register(server, {
			annotations: { readOnlyHint: true },
			description: 'Get one Scryfall set by its Scryfall id.',
			handler: async (input: { id: string }) => await api.sets.byId(input.id),
			inputSchema: z.object({ id: idField }),
			name: 'get_set_by_id',
		});

		ToolRegistrar.register(server, {
			annotations: { readOnlyHint: true },
			description: 'Get one Scryfall set by its TCGplayer id.',
			handler: async (input: { id: number }) => await api.sets.byTcgPlayerId(input.id),
			inputSchema: z.object({ id: tcgPlayerIdField }),
			name: 'get_set_by_tcgplayer_id',
		});
	}
}

export default SetTools;
