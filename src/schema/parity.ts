import type { z } from 'zod';

import type { BulkData } from '../api/bulk-data';
import type {
	BorderColor,
	Card,
	CardComponent,
	CardFace,
	CardLanguage,
	CardLayout,
	Finish,
	Frame,
	FrameEffect,
	Game,
	ImageStatus,
	ImageUris,
	Legalities,
	Legality,
	Preview,
	Prices,
	PromoType,
	PurchaseUris,
	Rarity,
	RelatedCard,
	RelatedUris,
	SecurityStamp,
} from '../api/card/card.types';
import type { ManifestEntry } from '../api/card/card-manifest.types';
import type { CardIdentifier } from '../api/card-identifier';
import type { Catalog } from '../api/catalog';
import type { Migration } from '../api/migration';
import type { Ruling } from '../api/ruling';
import type { Set, SetType } from '../api/set';
import type { Color, ManaCost, Symbology } from '../api/symbology';
import type CONTRACT_SCHEMAS from '../reader/contract-schemas';
import type { ListResponse } from '../response';
import type { BulkDataSchema } from './bulk-data.schema';
import type {
	BorderColorSchema,
	CardComponentSchema,
	CardFaceSchema,
	CardLanguageSchema,
	CardLayoutSchema,
	CardSchema,
	FinishSchema,
	FrameEffectSchema,
	FrameSchema,
	GameSchema,
	ImageStatusSchema,
	ImageUrisSchema,
	LegalitiesSchema,
	LegalitySchema,
	ManifestEntrySchema,
	PreviewSchema,
	PricesSchema,
	PromoTypeSchema,
	PurchaseUrisSchema,
	RaritySchema,
	RelatedCardSchema,
	RelatedUrisSchema,
	SecurityStampSchema,
} from './card.schema';
import type { CardIdentifierSchema } from './card-identifier.schema';
import type { CatalogSchema } from './catalog.schema';
import type { MigrationSchema } from './migration.schema';
import type { RulingSchema } from './ruling.schema';
import type { SetSchema, SetTypeSchema } from './set.schema';
import type { ColorSchema, ManaCostSchema, SymbologySchema } from './symbology.schema';

type Output<Schema> = Schema extends z.ZodType ? z.output<Schema> : never;

/*
 * Mutual assignability: the schema output must satisfy the published type and
 * the published type must satisfy the schema output. That catches both a
 * missing field in the schema and a schema that is more permissive than the
 * type it documents.
 */
type Same<Left, Right> = [Left] extends [Right] ? ([Right] extends [Left] ? true : false) : false;
type Assert<Condition extends true> = Condition;

type CardParity = Assert<Same<Output<typeof CardSchema>, Card>>;
type CardFaceParity = Assert<Same<Output<typeof CardFaceSchema>, CardFace>>;
type RelatedCardParity = Assert<Same<Output<typeof RelatedCardSchema>, RelatedCard>>;
type ImageUrisParity = Assert<Same<Output<typeof ImageUrisSchema>, ImageUris>>;
type PreviewParity = Assert<Same<Output<typeof PreviewSchema>, Preview>>;
type PricesParity = Assert<Same<Output<typeof PricesSchema>, Prices>>;
type PurchaseUrisParity = Assert<Same<Output<typeof PurchaseUrisSchema>, PurchaseUris>>;
type RelatedUrisParity = Assert<Same<Output<typeof RelatedUrisSchema>, RelatedUris>>;
type LegalitiesParity = Assert<Same<Output<typeof LegalitiesSchema>, Legalities>>;
type CardLanguageParity = Assert<Same<Output<typeof CardLanguageSchema>, CardLanguage>>;
type CardLayoutParity = Assert<Same<Output<typeof CardLayoutSchema>, CardLayout>>;
type CardComponentParity = Assert<Same<Output<typeof CardComponentSchema>, CardComponent>>;
type LegalityParity = Assert<Same<Output<typeof LegalitySchema>, Legality>>;
type BorderColorParity = Assert<Same<Output<typeof BorderColorSchema>, BorderColor>>;
type FinishParity = Assert<Same<Output<typeof FinishSchema>, Finish>>;
type FrameParity = Assert<Same<Output<typeof FrameSchema>, Frame>>;
type FrameEffectParity = Assert<Same<Output<typeof FrameEffectSchema>, FrameEffect>>;
type GameParity = Assert<Same<Output<typeof GameSchema>, Game>>;
type ImageStatusParity = Assert<Same<Output<typeof ImageStatusSchema>, ImageStatus>>;
type PromoTypeParity = Assert<Same<Output<typeof PromoTypeSchema>, PromoType>>;
type RarityParity = Assert<Same<Output<typeof RaritySchema>, Rarity>>;
type SecurityStampParity = Assert<Same<Output<typeof SecurityStampSchema>, SecurityStamp>>;
type ManifestEntryParity = Assert<Same<Output<typeof ManifestEntrySchema>, ManifestEntry>>;
type SetParity = Assert<Same<Output<typeof SetSchema>, Set>>;
type SetTypeParity = Assert<Same<Output<typeof SetTypeSchema>, SetType>>;
type RulingParity = Assert<Same<Output<typeof RulingSchema>, Ruling>>;
type SymbologyParity = Assert<Same<Output<typeof SymbologySchema>, Symbology>>;
type ManaCostParity = Assert<Same<Output<typeof ManaCostSchema>, ManaCost>>;
type ColorParity = Assert<Same<Output<typeof ColorSchema>, Color>>;
type CatalogParity = Assert<Same<Output<typeof CatalogSchema>, Catalog>>;
type BulkDataParity = Assert<Same<Output<typeof BulkDataSchema>, BulkData>>;
type MigrationParity = Assert<Same<Output<typeof MigrationSchema>, Migration>>;
type CardIdentifierParity = Assert<Same<Output<typeof CardIdentifierSchema>, CardIdentifier>>;

type Listed<Key extends keyof typeof CONTRACT_SCHEMAS> = Output<(typeof CONTRACT_SCHEMAS)[Key]>;

type BulkDataListParity = Assert<Same<Listed<'bulkDataAll'>, ListResponse<BulkData>>>;
type CardSearchListParity = Assert<Same<Listed<'cardsSearch'>, ListResponse<Card>>>;
type CardCollectionListParity = Assert<Same<Listed<'cardsCollection'>, ListResponse<Card, CardIdentifier>>>;
type ManifestListParity = Assert<Same<Listed<'cardsManifest'>, ListResponse<ManifestEntry>>>;
type MigrationListParity = Assert<Same<Listed<'migrationsAll'>, ListResponse<Migration>>>;
type RulingListParity = Assert<Same<Listed<'rulingsById'>, ListResponse<Ruling>>>;
type SetListParity = Assert<Same<Listed<'setsAll'>, ListResponse<Set>>>;
type SymbologyListParity = Assert<Same<Listed<'symbologyAll'>, ListResponse<Symbology>>>;

export type {
	BorderColorParity,
	BulkDataListParity,
	BulkDataParity,
	CardCollectionListParity,
	CardComponentParity,
	CardFaceParity,
	CardIdentifierParity,
	CardLanguageParity,
	CardLayoutParity,
	CardParity,
	CardSearchListParity,
	CatalogParity,
	ColorParity,
	FinishParity,
	FrameEffectParity,
	FrameParity,
	GameParity,
	ImageStatusParity,
	ImageUrisParity,
	LegalitiesParity,
	LegalityParity,
	ManaCostParity,
	ManifestEntryParity,
	ManifestListParity,
	MigrationListParity,
	MigrationParity,
	PreviewParity,
	PricesParity,
	PromoTypeParity,
	PurchaseUrisParity,
	RarityParity,
	RelatedCardParity,
	RelatedUrisParity,
	RulingListParity,
	RulingParity,
	SecurityStampParity,
	SetListParity,
	SetParity,
	SetTypeParity,
	SymbologyListParity,
	SymbologyParity,
};
