import type { McpServer } from '@modelcontextprotocol/server';

import type ScryfallApi from '../../src';
import CardTools from './cards';

interface ToolRegistrar {
	register(server: McpServer, api: ScryfallApi): void;
}

/**
 * Registers every MCP tool domain on the server.
 */
class McpTools {
	private static readonly registrars: ToolRegistrar[] = [CardTools];

	static register(server: McpServer, api: ScryfallApi): void {
		for (const registrar of this.registrars) {
			registrar.register(server, api);
		}
	}
}

export default McpTools;
