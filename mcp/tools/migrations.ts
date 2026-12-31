import type { McpServer } from '@modelcontextprotocol/server';
import { z } from 'zod';

import type ScryfallApi from '../../src';
import ToolRegistrar from './register';

const idField = z.string().trim().min(1).describe('Migration id (UUID).');
const pageField = z.number().int().min(1).optional().describe('Migrations page to retrieve.');

class MigrationTools {
	static register(server: McpServer, api: ScryfallApi): void {
		ToolRegistrar.register(server, {
			annotations: { readOnlyHint: true },
			description: 'List one page of Scryfall card migrations (350 entries per page).',
			handler: async (input: { page?: number | undefined }) =>
				await (input.page === undefined ? api.migrations.all() : api.migrations.all(input.page)),
			inputSchema: z.object({ page: pageField }),
			name: 'list_migrations',
		});

		ToolRegistrar.register(server, {
			annotations: { readOnlyHint: true },
			description: 'Get one Scryfall card migration by its id.',
			handler: async (input: { id: string }) => await api.migrations.byId(input.id),
			inputSchema: z.object({ id: idField }),
			name: 'get_migration_by_id',
		});
	}
}

export default MigrationTools;
