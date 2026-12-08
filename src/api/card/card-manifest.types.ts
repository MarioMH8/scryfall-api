import type { Nullable } from '../../types';
import type { CardLanguage } from './card-core.types';

/*
 * https://scryfall.com/docs/api/cards/manifest
 * The manifest is not a list of cards: each entry only carries the identity and the timestamps of a print, so it has
 * its own type instead of reusing Card.
 */
export interface ManifestEntry {
	collector_number: string;
	// Date-only on the wire (YYYY-MM-DD). Scryfall sends null for every entry at the time of writing.
	created_at?: Nullable<string>;
	// Date-only on the wire (YYYY-MM-DD). Scryfall sends null for every entry at the time of writing.
	data_updated_at?: Nullable<string>;
	id: string;
	// ISO 8601 timestamp with time, so it is kept as a string: the fetcher date parser only handles YYYY-MM-DD.
	image_updated_at: string;
	lang: CardLanguage;
	name: string;
	oracle_id: string;
	set_code: string;
}
