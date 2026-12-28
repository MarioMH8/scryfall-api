import type { McpServer } from '@modelcontextprotocol/server';
import { z } from 'zod';

import type ScryfallApi from '../../src';
import ToolRegistrar from './register';

class SymbologyTools {
	static register(server: McpServer, api: ScryfallApi): void {
		ToolRegistrar.register(server, {
			annotations: { readOnlyHint: true },
			description: 'List every Scryfall mana symbol with its meanings and SVG uri.',
			handler: async () => await api.symbology.all(),
			inputSchema: z.object({}),
			name: 'list_symbology',
		});

		ToolRegistrar.register(server, {
			annotations: { readOnlyHint: true },
			description: 'Parse a mana cost shorthand like {2}{U}{U} into its cmc, colors and flags.',
			handler: async (input: { mana: string }) => await api.symbology.parseMana(input.mana),
			inputSchema: z.object({ mana: z.string().min(1).describe('Mana cost shorthand, for example {2}{U}.') }),
			name: 'parse_mana_cost',
		});
	}
}

export default SymbologyTools;
