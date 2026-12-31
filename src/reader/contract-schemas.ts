import type { z } from 'zod';

import type { ContractKey, ContractMap } from '../api/contracts';
import { BulkDataSchema } from '../schema/bulk-data.schema';
import { CardSchema, ManifestEntrySchema } from '../schema/card.schema';
import { CardIdentifierSchema } from '../schema/card-identifier.schema';
import { CatalogSchema } from '../schema/catalog.schema';
import ListResponseSchemas from '../schema/list.schema';
import { MigrationSchema } from '../schema/migration.schema';
import { RulingSchema } from '../schema/ruling.schema';
import { SetSchema } from '../schema/set.schema';
import { ManaCostSchema, SymbologySchema } from '../schema/symbology.schema';

/*
 * Every contract maps to a schema whose output type is the contract's response
 * type, so a missing endpoint or a schema that drifts from its type is a
 * compile error here.
 */
type ContractSchemas = { [Key in ContractKey]: z.ZodType<ContractMap[Key]> };

const BulkDataListSchema = ListResponseSchemas.create(BulkDataSchema);
const CardListSchema = ListResponseSchemas.create(CardSchema);
const CardCollectionSchema = ListResponseSchemas.createWithNotFound(CardSchema, CardIdentifierSchema);
const RulingListSchema = ListResponseSchemas.create(RulingSchema);
const SetListSchema = ListResponseSchemas.create(SetSchema);
const SymbologyListSchema = ListResponseSchemas.create(SymbologySchema);
const ManifestListSchema = ListResponseSchemas.create(ManifestEntrySchema);
const MigrationListSchema = ListResponseSchemas.create(MigrationSchema);

const CONTRACT_SCHEMAS = {
	bulkDataAll: BulkDataListSchema,
	bulkDataById: BulkDataSchema,
	bulkDataByType: BulkDataSchema,
	cardsAutoComplete: CatalogSchema,
	cardsByArenaId: CardSchema,
	cardsByCardmarketId: CardSchema,
	cardsById: CardSchema,
	cardsByMtgoId: CardSchema,
	cardsByMultiverseId: CardSchema,
	cardsByName: CardSchema,
	cardsBySet: CardSchema,
	cardsByTcgPlayerId: CardSchema,
	cardsCollection: CardCollectionSchema,
	cardsManifest: ManifestListSchema,
	cardsRandom: CardSchema,
	cardsSearch: CardListSchema,
	catalog: CatalogSchema,
	migrationsAll: MigrationListSchema,
	migrationsById: MigrationSchema,
	rulingsByArenaId: RulingListSchema,
	rulingsById: RulingListSchema,
	rulingsByMtgoId: RulingListSchema,
	rulingsByMultiverseId: RulingListSchema,
	rulingsBySet: RulingListSchema,
	setsAll: SetListSchema,
	setsByCode: SetSchema,
	setsById: SetSchema,
	setsByTcgPlayerId: SetSchema,
	symbologyAll: SymbologyListSchema,
	symbologyParseMana: ManaCostSchema,
} satisfies ContractSchemas;

export default CONTRACT_SCHEMAS;
export type { ContractSchemas };
