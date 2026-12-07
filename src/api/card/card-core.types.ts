import type { Nullable } from '../../types';

type CardLanguage =
	| 'ar'
	| 'de'
	| 'dw'
	| 'en'
	| 'es'
	| 'fr'
	| 'grc'
	| 'he'
	| 'it'
	| 'ja'
	| 'ko'
	| 'la'
	| 'ph'
	| 'pt'
	| 'qya'
	| 'ru'
	| 'sa'
	| 'tlh'
	| 'zhs'
	| 'zht';

type CardLayout =
	| 'adventure'
	| 'art_series'
	| 'augment'
	| 'battle'
	| 'case'
	| 'class'
	| 'double_faced_token'
	| 'emblem'
	| 'flip'
	| 'front_card'
	| 'host'
	| 'leveler'
	| 'meld'
	| 'modal_dfc'
	| 'mutate'
	| 'normal'
	| 'planar'
	| 'prepare'
	| 'prototype'
	| 'reversible_card'
	| 'saga'
	| 'scheme'
	| 'split'
	| 'token'
	| 'transform'
	| 'vanguard';

interface CardCore {
	arena_id?: Nullable<string>;
	cardmarket_id?: Nullable<number>;
	id: string;
	// ISO 8601 timestamp with time, so it is kept as a string: the fetcher date parser only handles YYYY-MM-DD.
	image_updated_at?: Nullable<string>;
	lang: CardLanguage;
	layout: CardLayout;
	mtgo_foil_id?: Nullable<number>;
	mtgo_id?: Nullable<number>;
	multiverse_ids?: Nullable<number[]>;
	object: 'card';
	oracle_id?: Nullable<string>;
	prints_search_uri: string;
	resource_id?: Nullable<string>;
	rulings_uri: string;
	scryfall_uri: string;
	tcgplayer_etched_id?: Nullable<number>;
	tcgplayer_id?: Nullable<number>;
	uri: string;
}

export type { CardCore, CardLanguage, CardLayout };
