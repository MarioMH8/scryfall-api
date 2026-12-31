import { z } from 'zod';

import { SetTypeSchema } from './set.schema';
import { ColorSchema } from './symbology.schema';

const CardLanguageSchema = z.enum([
	'ar',
	'de',
	'dw',
	'en',
	'es',
	'fr',
	'grc',
	'he',
	'it',
	'ja',
	'ko',
	'la',
	'ph',
	'pt',
	'qya',
	'ru',
	'sa',
	'tlh',
	'zhs',
	'zht',
]);

const CardLayoutSchema = z.enum([
	'adventure',
	'art_series',
	'augment',
	'battle',
	'case',
	'class',
	'double_faced_token',
	'emblem',
	'flip',
	'front_card',
	'host',
	'leveler',
	'meld',
	'modal_dfc',
	'mutate',
	'normal',
	'planar',
	'prepare',
	'prototype',
	'reversible_card',
	'saga',
	'scheme',
	'split',
	'token',
	'transform',
	'vanguard',
]);

const CardComponentSchema = z.enum(['combo_piece', 'meld_part', 'meld_result', 'token']);

const LegalitySchema = z.enum(['banned', 'legal', 'not_legal', 'restricted']);

const BorderColorSchema = z.enum(['black', 'borderless', 'gold', 'silver', 'white', 'yellow']);

const FinishSchema = z.enum(['etched', 'foil', 'nonfoil']);

const FrameSchema = z.enum(['1993', '1997', '2003', '2015', 'future']);

const FrameEffectSchema = z.enum([
	'colorshifted',
	'companion',
	'compasslanddfc',
	'convertdfc',
	'dark',
	'devoid',
	'draft',
	'enchantment',
	'etched',
	'extendedart',
	'fandfc',
	'inverted',
	'legendary',
	'lesson',
	'miracle',
	'mooneldrazidfc',
	'nyxtouched',
	'originpwdfc',
	'shatteredglass',
	'showcase',
	'snow',
	'spree',
	'sunmoondfc',
	'tombstone',
	'upsidedowndfc',
	'waxingandwaningmoondfc',
]);

const GameSchema = z.enum(['arena', 'astral', 'mtgo', 'paper', 'sega']);

const ImageStatusSchema = z.enum(['highres_scan', 'lowres', 'missing', 'placeholder']);

const PromoTypeSchema = z.enum([
	'arenaleague',
	'buyabox',
	'convention',
	'datestamped',
	'draftweekend',
	'duels',
	'event',
	'fnm',
	'gameday',
	'gateway',
	'giftbox',
	'instore',
	'intropack',
	'judgegift',
	'league',
	'openhouse',
	'ourney',
	'planeswalkerdeck',
	'playerrewards',
	'premiereshop',
	'prerelease',
	'release',
	'setpromo',
	'starterdeck',
	'wizardsplaynetwork',
]);

const RaritySchema = z.enum(['bonus', 'common', 'mythic', 'rare', 'special', 'uncommon']);

const SecurityStampSchema = z.enum(['acorn', 'arena', 'circle', 'heart', 'oval', 'triangle']);

const ImageUrisSchema = z.strictObject({
	art: z.string(),
	art_crop: z.string(),
	border_crop: z.string(),
	crop: z.string(),
	display: z.string(),
	grid: z.string(),
	jpeg: z.string(),
	large: z.string(),
	normal: z.string(),
	png: z.string(),
	small: z.string(),
	thumb: z.string(),
});

const PreviewSchema = z.strictObject({
	previewed_at: z.coerce.date().nullish(),
	source: z.string().nullish(),
	source_uri: z.string().nullish(),
});

const PricesSchema = z.strictObject({
	eur: z.string().nullish(),
	eur_etched: z.string().nullish(),
	eur_foil: z.string().nullish(),
	tix: z.string().nullish(),
	usd: z.string().nullish(),
	usd_etched: z.string().nullish(),
	usd_foil: z.string().nullish(),
});

const PurchaseUrisSchema = z.record(z.string(), z.string().nullish());

const RelatedUrisSchema = z.record(z.string(), z.string().nullish());

const LegalitiesSchema = z.strictObject({
	alchemy: LegalitySchema,
	brawl: LegalitySchema,
	commander: LegalitySchema,
	competitivebrawl: LegalitySchema,
	duel: LegalitySchema,
	future: LegalitySchema,
	gladiator: LegalitySchema,
	historic: LegalitySchema,
	legacy: LegalitySchema,
	modern: LegalitySchema,
	oathbreaker: LegalitySchema,
	oldschool: LegalitySchema,
	pauper: LegalitySchema,
	paupercommander: LegalitySchema,
	penny: LegalitySchema,
	pioneer: LegalitySchema,
	predh: LegalitySchema,
	premodern: LegalitySchema,
	standard: LegalitySchema,
	standardbrawl: LegalitySchema,
	timeless: LegalitySchema,
	tlr: LegalitySchema,
	vintage: LegalitySchema,
});

const CardFaceSchema = z.strictObject({
	artist: z.string().nullish(),
	artist_id: z.string().nullish(),
	cmc: z.number().nullish(),
	color_indicator: z.array(ColorSchema).nullish(),
	colors: z.array(ColorSchema).nullish(),
	defense: z.string().nullish(),
	flavor_text: z.string().nullish(),
	illustration_id: z.string().nullish(),
	image_uris: ImageUrisSchema.nullish(),
	layout: z.string().nullish(),
	loyalty: z.string().nullish(),
	mana_cost: z.string(),
	name: z.string(),
	object: z.literal('card_face'),
	oracle_id: z.string().nullish(),
	oracle_text: z.string().nullish(),
	power: z.string().nullish(),
	printed_name: z.string().nullish(),
	printed_text: z.string().nullish(),
	printed_type_line: z.string().nullish(),
	toughness: z.string().nullish(),
	type_line: z.string().nullish(),
	watermark: z.string().nullish(),
});

const RelatedCardSchema = z.strictObject({
	component: CardComponentSchema,
	id: z.string(),
	name: z.string(),
	object: z.literal('related_card'),
	type_line: z.string(),
	uri: z.string(),
});

const CardCoreSchema = z.strictObject({
	arena_id: z.number().nullish(),
	cardmarket_id: z.number().nullish(),
	id: z.string(),
	image_updated_at: z.string().nullish(),
	lang: CardLanguageSchema,
	layout: CardLayoutSchema,
	mtgo_foil_id: z.number().nullish(),
	mtgo_id: z.number().nullish(),
	multiverse_ids: z.array(z.number()).nullish(),
	object: z.literal('card'),
	oracle_id: z.string().nullish(),
	prints_search_uri: z.string(),
	resource_id: z.string().nullish(),
	rulings_uri: z.string(),
	scryfall_uri: z.string(),
	tcgplayer_etched_id: z.number().nullish(),
	tcgplayer_id: z.number().nullish(),
	uri: z.string(),
});

const CardGameplaySchema = z.strictObject({
	all_parts: z.array(RelatedCardSchema).nullish(),
	card_faces: z.array(CardFaceSchema).nullish(),
	cmc: z.number(),
	color_identity: z.array(ColorSchema),
	color_indicator: z.array(ColorSchema).nullish(),
	colors: z.array(ColorSchema).nullish(),
	defense: z.string().nullish(),
	edhrec_rank: z.number().nullish(),
	game_changer: z.boolean().nullish(),
	hand_modifier: z.string().nullish(),
	keywords: z.array(z.string()),
	legalities: LegalitiesSchema,
	life_modifier: z.string().nullish(),
	loyalty: z.string().nullish(),
	mana_cost: z.string().nullish(),
	name: z.string(),
	oracle_text: z.string().nullish(),
	penny_rank: z.number().nullish(),
	power: z.string().nullish(),
	produced_mana: z.array(ColorSchema).nullish(),
	reserved: z.boolean(),
	toughness: z.string().nullish(),
	type_line: z.string(),
});

const CardPrintSchema = z.strictObject({
	artist: z.string().nullish(),
	artist_ids: z.array(z.string()).nullish(),
	attraction_lights: z.array(z.number()).nullish(),
	booster: z.boolean(),
	border_color: BorderColorSchema,
	// Double-faced cards omit the shared back art id.
	card_back_id: z.string().nullish(),
	collector_number: z.string(),
	content_warning: z.boolean().nullish(),
	digital: z.boolean(),
	finishes: z.array(FinishSchema),
	flavor_name: z.string().nullish(),
	flavor_text: z.string().nullish(),
	foil: z.boolean().optional(),
	frame: FrameSchema,
	frame_effects: z.array(FrameEffectSchema).nullish(),
	full_art: z.boolean(),
	games: z.array(GameSchema),
	highres_image: z.boolean(),
	illustration_id: z.string().nullish(),
	image_status: ImageStatusSchema,
	image_uris: ImageUrisSchema.nullish(),
	nonfoil: z.boolean().optional(),
	oversized: z.boolean(),
	preview: PreviewSchema.optional(),
	prices: PricesSchema,
	printed_name: z.string().nullish(),
	printed_text: z.string().nullish(),
	printed_type_line: z.string().nullish(),
	promo: z.boolean(),
	promo_types: z.array(PromoTypeSchema).nullish(),
	purchase_uris: PurchaseUrisSchema.nullish(),
	rarity: RaritySchema,
	related_uris: RelatedUrisSchema,
	released_at: z.coerce.date(),
	reprint: z.boolean(),
	scryfall_set_uri: z.string(),
	security_stamp: SecurityStampSchema.nullish(),
	set: z.string(),
	set_id: z.string(),
	set_name: z.string(),
	set_search_uri: z.string(),
	set_type: SetTypeSchema,
	set_uri: z.string(),
	story_spotlight: z.boolean(),
	textless: z.boolean(),
	variation: z.boolean(),
	variation_of: z.string().nullish(),
	watermark: z.string().nullish(),
});

const CardSchema = z.strictObject({
	...CardCoreSchema.shape,
	...CardGameplaySchema.shape,
	...CardPrintSchema.shape,
});

const ManifestEntrySchema = z.strictObject({
	collector_number: z.string(),
	created_at: z.string().nullish(),
	data_updated_at: z.string().nullish(),
	id: z.string(),
	image_updated_at: z.string(),
	lang: CardLanguageSchema,
	name: z.string(),
	oracle_id: z.string(),
	set_code: z.string(),
});

export {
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
};
