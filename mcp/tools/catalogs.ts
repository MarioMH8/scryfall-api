import type { McpServer } from '@modelcontextprotocol/server';
import { z } from 'zod';

import type ScryfallApi from '../../src';
import ToolRegistrar from './register';

type CatalogMethod =
	| 'abilityWords'
	| 'artifactTypes'
	| 'artistNames'
	| 'cardNames'
	| 'cardTypes'
	| 'creatureTypes'
	| 'enchantmentTypes'
	| 'flavorWords'
	| 'keywordAbilities'
	| 'keywordActions'
	| 'landTypes'
	| 'loyalties'
	| 'planeswalkerTypes'
	| 'powers'
	| 'spellTypes'
	| 'supertypes'
	| 'toughnesses'
	| 'watermarks'
	| 'wordBank';

interface CatalogDefinition {
	description: string;
	method: CatalogMethod;
	name: string;
}

const catalogDefinitions: readonly CatalogDefinition[] = [
	{ description: 'Ability words.', method: 'abilityWords', name: 'list_ability_words' },
	{ description: 'Artifact types.', method: 'artifactTypes', name: 'list_artifact_types' },
	{ description: 'Artist names.', method: 'artistNames', name: 'list_artist_names' },
	{ description: 'Card names.', method: 'cardNames', name: 'list_card_names' },
	{ description: 'Card types.', method: 'cardTypes', name: 'list_card_types' },
	{ description: 'Creature types.', method: 'creatureTypes', name: 'list_creature_types' },
	{ description: 'Enchantment types.', method: 'enchantmentTypes', name: 'list_enchantment_types' },
	{ description: 'Flavor words.', method: 'flavorWords', name: 'list_flavor_words' },
	{ description: 'Keyword abilities.', method: 'keywordAbilities', name: 'list_keyword_abilities' },
	{ description: 'Keyword actions.', method: 'keywordActions', name: 'list_keyword_actions' },
	{ description: 'Land types.', method: 'landTypes', name: 'list_land_types' },
	{ description: 'Loyalties.', method: 'loyalties', name: 'list_loyalties' },
	{ description: 'Planeswalker types.', method: 'planeswalkerTypes', name: 'list_planeswalker_types' },
	{ description: 'Powers.', method: 'powers', name: 'list_powers' },
	{ description: 'Spell types.', method: 'spellTypes', name: 'list_spell_types' },
	{ description: 'Supertypes.', method: 'supertypes', name: 'list_supertypes' },
	{ description: 'Toughnesses.', method: 'toughnesses', name: 'list_toughnesses' },
	{ description: 'Watermarks.', method: 'watermarks', name: 'list_watermarks' },
	{ description: 'Word bank.', method: 'wordBank', name: 'list_word_bank' },
];

const catalogSchema = z.object({
	filter: z.string().min(1).optional().describe('Case-insensitive substring filter applied before the limit.'),
	limit: z.number().int().min(1).max(1000).optional().describe('Maximum values to return (default 100).'),
});

class CatalogTools {
	static register(server: McpServer, api: ScryfallApi): void {
		for (const definition of catalogDefinitions) {
			ToolRegistrar.register(server, {
				annotations: { readOnlyHint: true },
				description: `Read the Scryfall ${definition.description.toLowerCase()} catalog. Values are capped at 100 by default; pass filter and limit to narrow them.`,
				handler: async (input: { filter?: string | undefined; limit?: number | undefined }) => {
					const values = await api.catalogs[definition.method]();
					const filter = input.filter?.toLowerCase();
					const filtered =
						filter === undefined ? values : values.filter(value => value.toLowerCase().includes(filter));
					const limit = input.limit ?? 100;

					return {
						returned: Math.min(limit, filtered.length),
						total: filtered.length,
						values: filtered.slice(0, limit),
					};
				},
				inputSchema: catalogSchema,
				name: definition.name,
			});
		}
	}
}

export default CatalogTools;
