import { z } from 'zod';

/*
 * Envelope shared by every Scryfall list endpoint. Keys Scryfall omits when
 * they do not apply (`next_page`, `total_cards`, `warnings`) stay optional;
 * `object` and `has_more` are always present.
 */
function listResponseSchema<Item>(item: z.ZodType<Item>) {
	return z.strictObject({
		data: z.array(item),
		has_more: z.boolean().optional(),
		next_page: z.string().nullish(),
		object: z.literal('list'),
		total_cards: z.number().nullish(),
		warnings: z.array(z.string()).nullish(),
	});
}

/**
 * Collection search envelope: besides the shared fields it carries the
 * identifiers that did not resolve in `not_found`.
 */
function listResponseWithNotFoundSchema<Item, NotFound>(item: z.ZodType<Item>, notFound: z.ZodType<NotFound>) {
	return z.strictObject({
		data: z.array(item),
		has_more: z.boolean().optional(),
		next_page: z.string().nullish(),
		not_found: z.array(notFound).optional(),
		object: z.literal('list'),
		total_cards: z.number().nullish(),
		warnings: z.array(z.string()).nullish(),
	});
}

export { listResponseSchema, listResponseWithNotFoundSchema };
