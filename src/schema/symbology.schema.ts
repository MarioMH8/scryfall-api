import { z } from 'zod';

const ColorSchema = z.enum(['B', 'C', 'G', 'R', 'U', 'W']);

const ManaCostSchema = z.strictObject({
	cmc: z.number(),
	colorless: z.boolean(),
	colors: z.array(ColorSchema),
	cost: z.string(),
	monocolored: z.boolean(),
	multicolored: z.boolean(),
	object: z.literal('mana_cost'),
});

const SymbologySchema = z.strictObject({
	appears_in_mana_costs: z.boolean(),
	cmc: z.number().nullable(),
	colors: z.array(ColorSchema),
	english: z.string(),
	funny: z.boolean(),
	gatherer_alternates: z.array(z.string()).nullish(),
	hybrid: z.boolean(),
	loose_variant: z.string().nullish(),
	mana_value: z.number().nullish(),
	object: z.literal('card_symbol'),
	phyrexian: z.boolean(),
	represents_mana: z.boolean(),
	svg_uri: z.string().nullish(),
	symbol: z.string(),
	transposable: z.boolean(),
});

export { ColorSchema, ManaCostSchema, SymbologySchema };
