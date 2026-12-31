import { z } from 'zod';

const RulingSchema = z.strictObject({
	comment: z.string(),
	object: z.literal('ruling'),
	oracle_id: z.string(),
	published_at: z.coerce.date(),
	source: z.string(),
});

export { RulingSchema };
