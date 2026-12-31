import type { McpServer } from '@modelcontextprotocol/server';
import type { z } from 'zod';

import type ScryfallApi from '../src';
import McpTools from './tools';

interface ToolResultLike {
	content?: undefined | { text?: string; type?: string }[];
	isError?: boolean | undefined;
}

interface CapturedTool {
	description: string;
	invoke: (input: unknown) => Promise<ToolResultLike>;
	name: string;
	schema: z.ZodType;
}

/**
 * Registers every tool against a fake server so unit tests can invoke the
 * handlers directly while keeping the real registration wrapper (result and
 * error mapping).
 */
class McpTestSupport {
	static captureTools(api: ScryfallApi): Map<string, CapturedTool> {
		const tools = new Map<string, CapturedTool>();
		const fakeServer = {
			registerTool(
				name: string,
				config: { description: string; inputSchema: z.ZodType },
				callback: CapturedTool['invoke']
			) {
				tools.set(name, {
					description: config.description,
					invoke: callback,
					name,
					schema: config.inputSchema,
				});

				return {};
			},
		} as unknown as McpServer;

		McpTools.register(fakeServer, api);

		return tools;
	}

	// eslint-disable-next-line typescript/no-unnecessary-type-parameters -- tests name the parsed payload type
	static payloadOf<Value>(result: ToolResultLike): Value {
		return JSON.parse(this.textOf(result)) as Value;
	}

	static textOf(result: ToolResultLike): string {
		return result.content?.[0]?.text ?? '';
	}
}

export default McpTestSupport;
export type { CapturedTool, ToolResultLike };
