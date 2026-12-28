import type { CallToolResult } from '@modelcontextprotocol/server';

import { InvalidScryfallArgumentError, ScryfallError, UnknownScryfallError } from '../../src/error';

/**
 * MCP tool result helpers. String payloads are returned verbatim; objects and
 * arrays are serialized compactly to keep context small.
 */
class ToolResult {
	static describeError(error: unknown): string {
		if (error instanceof InvalidScryfallArgumentError) {
			return `Invalid argument: ${this.textOf(error.message, 'invalid argument')}`;
		}
		if (error instanceof ScryfallError) {
			return `Scryfall request failed (status ${String(error.status)}, ${error.code}): ${this.textOf(error.message, 'unknown error')}`;
		}
		if (error instanceof UnknownScryfallError) {
			return `Scryfall request failed: ${this.textOf(error.message, 'unknown error')}`;
		}
		if (error instanceof Error) {
			return this.textOf(error.message, 'unknown error');
		}

		return String(error);
	}

	static error(error: unknown): CallToolResult {
		return { content: [{ text: this.describeError(error), type: 'text' }], isError: true };
	}

	static json(value: unknown): CallToolResult {
		let text: string;
		if (typeof value === 'string') {
			text = value;
		} else if (value === undefined) {
			text = 'ok';
		} else {
			const serialized: unknown = JSON.stringify(value);
			text = typeof serialized === 'string' ? serialized : 'null';
		}

		return { content: [{ text, type: 'text' }] };
	}

	private static textOf(value: unknown, fallback: string): string {
		return typeof value === 'string' ? value : fallback;
	}
}

export default ToolResult;
