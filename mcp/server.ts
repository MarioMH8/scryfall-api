import { McpServer } from '@modelcontextprotocol/server';

import type ScryfallApi from '../src';
import McpTools from './tools';
import McpVersion from './version';

interface CreateMcpServerOptions {
	api: ScryfallApi;
}

/**
 * Builds the MCP server and registers the tools. The caller owns the transport
 * and the `ScryfallApi` instance, so tests can connect it in memory and the CLI
 * can wire the stdio transport.
 */
class McpServerFactory {
	static create(options: CreateMcpServerOptions): McpServer {
		const server = new McpServer(
			{
				name: McpVersion.NAME,
				version: McpVersion.VERSION,
			},
			{ capabilities: { tools: {} } }
		);
		McpTools.register(server, options.api);

		return server;
	}
}

export default McpServerFactory;
export type { CreateMcpServerOptions };
