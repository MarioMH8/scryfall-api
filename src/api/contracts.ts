import type { ListResponse } from '../response';
import type { BulkData } from './bulk-data';
import type { Card } from './card/card.types';
import type { ManifestEntry } from './card/card-manifest.types';
import type { CardIdentifier } from './card-identifier';
import type { Catalog } from './catalog';
import type { Migration } from './migration';
import type { Ruling } from './ruling';
import type { Set } from './set';
import type { ManaCost, Symbology } from './symbology';

/*
 * Every endpoint names the shape it returns. `ResponseReader` implementations
 * key validation on these names, so a new endpoint without a contract is a
 * compile error at the call site.
 */
interface ContractMap {
	bulkDataAll: ListResponse<BulkData>;
	bulkDataById: BulkData;
	bulkDataByType: BulkData;
	cardsAutoComplete: Catalog;
	cardsByArenaId: Card;
	cardsByCardmarketId: Card;
	cardsById: Card;
	cardsByMtgoId: Card;
	cardsByMultiverseId: Card;
	cardsByName: Card;
	cardsBySet: Card;
	cardsByTcgPlayerId: Card;
	cardsCollection: ListResponse<Card, CardIdentifier>;
	cardsManifest: ListResponse<ManifestEntry>;
	cardsRandom: Card;
	cardsSearch: ListResponse<Card>;
	catalog: Catalog;
	migrationsAll: ListResponse<Migration>;
	migrationsById: Migration;
	rulingsByArenaId: ListResponse<Ruling>;
	rulingsById: ListResponse<Ruling>;
	rulingsByMtgoId: ListResponse<Ruling>;
	rulingsByMultiverseId: ListResponse<Ruling>;
	rulingsBySet: ListResponse<Ruling>;
	setsAll: ListResponse<Set>;
	setsByCode: Set;
	setsById: Set;
	setsByTcgPlayerId: Set;
	symbologyAll: ListResponse<Symbology>;
	symbologyParseMana: ManaCost;
}

type ContractKey = keyof ContractMap;
type ContractResponse<Contract extends ContractKey> = ContractMap[Contract];

export type { ContractKey, ContractMap, ContractResponse };
