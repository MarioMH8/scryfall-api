import { z } from 'zod';

const MigrationSchema = z.strictObject({
	id: z.string(),
	metadata: z.record(z.string(), z.unknown()).nullish(),
	migration_strategy: z.string(),
	new_scryfall_id: z.string().nullish(),
	note: z.string().nullish(),
	object: z.literal('migration'),
	old_scryfall_id: z.string(),
	performed_at: z.coerce.date(),
	uri: z.string(),
});

export { MigrationSchema };
