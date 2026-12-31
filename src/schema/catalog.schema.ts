import { z } from 'zod';

const CatalogSchema = z.strictObject({
	data: z.array(z.string()),
	object: z.literal('catalog'),
	total_values: z.number(),
	uri: z.string(),
});

export { CatalogSchema };
