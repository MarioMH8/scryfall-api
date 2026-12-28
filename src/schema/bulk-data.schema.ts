import { z } from 'zod';

const BulkDataSchema = z.strictObject({
	compressed_size: z.number(),
	description: z.string(),
	id: z.string(),
	jsonl_download_uri: z.string(),
	name: z.string(),
	object: z.literal('bulk_data'),
	type: z.string(),
	updated_at: z.string(),
	uri: z.string(),
});

export { BulkDataSchema };
