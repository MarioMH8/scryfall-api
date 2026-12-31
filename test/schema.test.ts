import { describe, expect, it } from 'bun:test';

import {
	BulkDataSchema,
	CardFaceSchema,
	CardIdentifierSchema,
	CardSchema,
	CatalogSchema,
	ListResponseSchemas,
	ManifestEntrySchema,
	MigrationSchema,
	RulingSchema,
	SetSchema,
	SymbologySchema,
} from '../src/schema';
import bulkDataFixture from './fixtures/bulk-data.json';
import cardFixture from './fixtures/card.json';
import cardFaceFixture from './fixtures/card-face.json';
import catalogFixture from './fixtures/catalog.json';
import collectionFixture from './fixtures/collection.json';
import manifestFixture from './fixtures/manifest.json';
import migrationsFixture from './fixtures/migrations.json';
import rulingsFixture from './fixtures/rulings.json';
import searchFixture from './fixtures/search.json';
import leaSet from './fixtures/set.json';
import symbologyFixture from './fixtures/symbology.json';

const card = cardFixture as unknown as Record<string, unknown>;
const cardFace = cardFaceFixture as unknown as Record<string, unknown>;
const set = leaSet as unknown as Record<string, unknown>;

describe('recorded payload schemas', () => {
	it('parses a real card and revives its date fields', () => {
		const parsed = CardSchema.parse(card);

		expect(parsed.released_at).toBeInstanceOf(Date);
		expect(parsed.prices.usd).toBeString();
	});

	it('parses a real double-faced card with preview timestamps', () => {
		const parsed = CardSchema.parse(cardFace);

		expect(parsed.card_faces).toBeArray();
		expect(parsed.preview?.previewed_at).toBeInstanceOf(Date);
	});

	it('parses a real card face', () => {
		const parsed = CardFaceSchema.parse((cardFace['card_faces'] as unknown[])[0]);

		expect(parsed.object).toBe('card_face');
	});

	it('parses a real set with a released date', () => {
		const parsed = SetSchema.parse(set);

		expect(parsed.released_at).toBeInstanceOf(Date);
	});

	it('parses a real ruling list', () => {
		const parsed = ListResponseSchemas.create(RulingSchema).parse(rulingsFixture);

		expect(parsed.data.length).toBeGreaterThan(0);
		expect(parsed.data[0]?.published_at).toBeInstanceOf(Date);
	});

	it('parses a real catalog', () => {
		const parsed = CatalogSchema.parse(catalogFixture);

		expect(parsed.total_values).toBe(parsed.data.length);
	});

	it('parses a real symbology list', () => {
		const parsed = ListResponseSchemas.create(SymbologySchema).parse(symbologyFixture);

		expect(parsed.data.length).toBeGreaterThan(0);
	});

	it('parses a real bulk data list', () => {
		const parsed = ListResponseSchemas.create(BulkDataSchema).parse(bulkDataFixture);

		expect(parsed.data[0]?.object).toBe('bulk_data');
		expect(parsed.data[0]?.updated_at).toBeString();
	});

	it('parses a real migration list', () => {
		const parsed = ListResponseSchemas.create(MigrationSchema).parse(migrationsFixture);

		expect(parsed.data[0]?.performed_at).toBeInstanceOf(Date);
	});

	it('parses a real manifest page and keeps timestamps as strings', () => {
		const parsed = ListResponseSchemas.create(ManifestEntrySchema).parse(manifestFixture);

		expect(parsed.data[0]?.image_updated_at).toBeString();
		expect(parsed.data[0]?.created_at).toBeNull();
	});

	it('parses a real search page', () => {
		const parsed = ListResponseSchemas.create(CardSchema).parse(searchFixture);

		expect(parsed.data[0]?.released_at).toBeInstanceOf(Date);
	});

	it('parses a real collection answer with not_found identifiers', () => {
		const parsed = ListResponseSchemas.createWithNotFound(CardSchema, CardIdentifierSchema).parse(
			collectionFixture
		);

		expect(parsed.not_found?.[0]).toEqual({ id: '94c70f23-0ca9-425e-a53a-111111111111' });
	});

	it('rejects an unknown field on a card', () => {
		expect(CardSchema.safeParse({ ...card, mystery_field: true }).success).toBe(false);
	});

	it('rejects a card missing a required field', () => {
		const { released_at: _releasedAt, ...withoutRelease } = card;

		expect(CardSchema.safeParse(withoutRelease).success).toBe(false);
	});

	it('rejects an unknown field on a list envelope', () => {
		expect(
			ListResponseSchemas.create(RulingSchema).safeParse({ ...rulingsFixture, mystery_field: true }).success
		).toBe(false);
	});

	it('rejects an unknown field inside a list item', () => {
		const page = searchFixture as { data: Record<string, unknown>[] };
		const [first] = page.data;
		const tampered = { ...searchFixture, data: [{ ...first, mystery_field: true }] };

		expect(ListResponseSchemas.create(CardSchema).safeParse(tampered).success).toBe(false);
	});

	it('rejects a card whose enum value is unknown', () => {
		expect(CardSchema.safeParse({ ...card, rarity: 'ultra' }).success).toBe(false);
	});
});
