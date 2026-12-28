import type { McpServer } from '@modelcontextprotocol/server';
import { z } from 'zod';

import type ScryfallApi from '../../src';
import ToolRegistrar from './register';

const idField = z.string().trim().min(1).describe('Bulk data id (UUID).');
const typeField = z.string().trim().min(1).describe('Bulk data type, for example oracle_cards.');

class BulkDataTools {
	static register(server: McpServer, api: ScryfallApi): void {
		ToolRegistrar.register(server, {
			annotations: { readOnlyHint: true },
			description: 'List the bulk data downloads Scryfall publishes with their sizes and download uris.',
			handler: async () => await api.bulkData.all(),
			inputSchema: z.object({}),
			name: 'list_bulk_data',
		});

		ToolRegistrar.register(server, {
			annotations: { readOnlyHint: true },
			description: 'Get one bulk data download by its Scryfall id.',
			handler: async (input: { id: string }) => await api.bulkData.byId(input.id),
			inputSchema: z.object({ id: idField }),
			name: 'get_bulk_data_by_id',
		});

		ToolRegistrar.register(server, {
			annotations: { readOnlyHint: true },
			description: 'Get one bulk data download by its type, for example oracle_cards.',
			handler: async (input: { type: string }) => await api.bulkData.byType(input.type),
			inputSchema: z.object({ type: typeField }),
			name: 'get_bulk_data_by_type',
		});
	}
}

export default BulkDataTools;
