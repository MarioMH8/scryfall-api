#!/usr/bin/env node
import process from 'node:process';

import { serveStdio } from '@modelcontextprotocol/server/stdio';

import ScryfallApi from '../src';
import McpServerFactory from './server';

/**
 * Stdio entrypoint of the MCP server: wires the Scryfall client and owns the
 * server shutdown on signal or when stdin closes.
 */
class McpCli {
	static main(): number {
		const api = new ScryfallApi();
		const handle = serveStdio(() => McpServerFactory.create({ api }), {
			onerror: error => this.writeError(error),
		});

		let isStopping = false;
		const stop = (): void => {
			if (isStopping) {
				return;
			}
			isStopping = true;
			void handle.close().catch((error: unknown) => this.writeError(error));
		};

		process.once('SIGINT', stop);
		process.once('SIGTERM', stop);
		process.stdin.once('end', stop);

		return 0;
	}

	static readonly writeError = (error: unknown): void => {
		const message = error instanceof Error ? error.message : String(error);
		process.stderr.write(`${message}\n`);
	};
}

try {
	process.exitCode = McpCli.main();
} catch (error) {
	McpCli.writeError(error);
	process.exitCode = 1;
}
