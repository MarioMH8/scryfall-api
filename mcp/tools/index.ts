import type { McpServer } from '@modelcontextprotocol/server';

import type ScryfallApi from '../../src';
import BulkDataTools from './bulk-data';
import CardTools from './cards';
import CatalogTools from './catalogs';
import MigrationTools from './migrations';
import RulingTools from './rulings';
import SetTools from './sets';
import SymbologyTools from './symbology';

interface ToolRegistrar {
	register(server: McpServer, api: ScryfallApi): void;
}

/**
 * Registers every MCP tool domain on the server.
 */
class McpTools {
	private static readonly registrars: ToolRegistrar[] = [
		CardTools,
		SetTools,
		RulingTools,
		SymbologyTools,
		CatalogTools,
		BulkDataTools,
		MigrationTools,
	];

	static register(server: McpServer, api: ScryfallApi): void {
		for (const registrar of this.registrars) {
			registrar.register(server, api);
		}
	}
}

export default McpTools;
