import { z } from 'zod';

/*
 * Envelope shared by every Scryfall list endpoint. Keys Scryfall omits when
 * they do not apply (`next_page`, `total_cards`, `warnings`) stay optional;
 * `object` is always present and `has_more` is omitted by the collection answer.
 */
class ListResponseSchemas {
	static create<Item>(item: z.ZodType<Item>) {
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
	static createWithNotFound<Item, NotFound>(item: z.ZodType<Item>, notFound: z.ZodType<NotFound>) {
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
}

export default ListResponseSchemas;
