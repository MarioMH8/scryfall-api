import type { Nullable } from '../../types';

export interface Migration {
	id: string;
	metadata?: Nullable<Record<string, unknown>>;
	migration_strategy: string;
	new_scryfall_id?: Nullable<string>;
	note?: Nullable<string>;
	object: 'migration';
	old_scryfall_id: string;
	performed_at: Date;
	uri: string;
}
