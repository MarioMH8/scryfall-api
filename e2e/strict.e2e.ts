import { describe, expect, it } from 'bun:test';

import StrictScryfallApi from '../src/scryfall-api.strict';

const api = new StrictScryfallApi();

describe('scryfall-api/strict e2e', () => {
	it('validates a live card', async () => {
		const card = await api.cards.byId('9ea8179a-d3c9-4cdc-a5b5-68cc73279050');

		expect(card?.name).toBe('Blood Scrivener');
		expect(card?.released_at).toBeInstanceOf(Date);
	}, 20_000);

	it('validates a live double-faced card', async () => {
		const card = await api.cards.byId('6904ea20-e504-47da-95a0-08739fdde260');

		expect(card?.card_faces?.length).toBeGreaterThan(1);
	}, 20_000);

	it('validates a live set', async () => {
		const set = await api.sets.byCode('lea');

		expect(set?.code).toBe('lea');
		expect(set?.released_at).toBeInstanceOf(Date);
	}, 20_000);

	it('validates live rulings', async () => {
		const rulings = await api.rulings.byId('9ea8179a-d3c9-4cdc-a5b5-68cc73279050');

		expect(rulings.length).toBeGreaterThan(0);
		expect(rulings[0]?.published_at).toBeInstanceOf(Date);
	}, 20_000);

	it('validates a live search page', async () => {
		const results = await api.cards.search('set:lea name:lotus').next();

		expect(results).toHaveLength(1);
		expect(results[0]?.released_at).toBeInstanceOf(Date);
	}, 20_000);

	it('validates a live collection answer with not_found', async () => {
		const cards = await api.cards.collection(
			{ id: '9ea8179a-d3c9-4cdc-a5b5-68cc73279050' },
			{ id: '94c70f23-0ca9-425e-a53a-111111111111' }
		);

		expect(cards).toHaveLength(1);
	}, 20_000);

	it('validates a live catalog', async () => {
		const types = await api.catalogs.cardTypes();

		expect(types.length).toBeGreaterThan(0);
	}, 20_000);

	it('validates live symbology', async () => {
		const symbols = await api.symbology.all();

		expect(symbols.length).toBeGreaterThan(0);
	}, 20_000);

	it('validates live bulk data', async () => {
		const bulk = await api.bulkData.all();

		expect(bulk.length).toBeGreaterThan(0);
	}, 20_000);

	it('validates a live migrations page', async () => {
		const page = await api.migrations.all();

		expect(page.data.length).toBeGreaterThan(0);
		expect(page.data[0]?.performed_at).toBeInstanceOf(Date);
	}, 20_000);

	it('validates the live manifest page', async () => {
		const page = await api.cards.manifest();

		expect(page.data.length).toBeGreaterThan(0);
		expect(typeof page.data[0]?.image_updated_at).toBe('string');
	}, 30_000);
});
