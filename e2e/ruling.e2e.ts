import { describe, expect, it } from 'bun:test';

import ScryfallApi from '../src';

const api = new ScryfallApi();

describe('scryfall-api', () => {
	describe('Rulings', () => {
		it('by id', async () => {
			const rulings = await api.rulings.byId('9ea8179a-d3c9-4cdc-a5b5-68cc73279050');
			expect(rulings.length).toBeGreaterThanOrEqual(2);
		});

		it('by set', async () => {
			const rulings = await api.rulings.bySet('dgm', '22');
			expect(rulings.length).toBeGreaterThanOrEqual(2);
		});

		it('by multiverse id', async () => {
			const rulings = await api.rulings.byMultiverseId(369_030);
			expect(rulings.length).toBeGreaterThanOrEqual(2);
		});

		it('by mtgo id', async () => {
			const rulings = await api.rulings.byMtgoId(48_338);
			expect(rulings.length).toBeGreaterThanOrEqual(2);
		});

		it('by arena id', async () => {
			const rulings = await api.rulings.byArenaId(67_204);
			expect(rulings.length).toBeGreaterThanOrEqual(3);
		});
	});
});
