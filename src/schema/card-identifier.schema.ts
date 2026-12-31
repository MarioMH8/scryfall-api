import { z } from 'zod';

const CardIdentifierSchema = z.union([
	z.strictObject({ collector_number: z.string(), set: z.string() }),
	z.strictObject({ id: z.string() }),
	z.strictObject({ illustration_id: z.string() }),
	z.strictObject({ mtgo_id: z.number() }),
	z.strictObject({ multiverse_id: z.number() }),
	z.strictObject({ name: z.string(), set: z.string().optional() }),
	z.strictObject({ oracle_id: z.string() }),
]);

export { CardIdentifierSchema };
