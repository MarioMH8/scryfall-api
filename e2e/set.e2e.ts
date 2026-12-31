import { describe, expect, it } from 'bun:test';

import ScryfallApi from '../src';

const api = new ScryfallApi();

describe('scryfall-api', () => {
	describe('Sets', () => {
		describe('by code,', () => {
			it('exact', async () => {
				const set = await api.sets.byCode('hou');
				expect(set?.name).toBe('Hour of Devastation');
			});
			it('not found', async () => {
				const set = await api.sets.byCode('sada');
				expect(set).toBeUndefined();
			});
		});

		it('by id', async () => {
			const set = await api.sets.byId('65ff168b-bb94-47a5-a8f9-4ec6c213e768');
			expect(set?.name).toBe('Hour of Devastation');
		});

		it('by tgc player id', async () => {
			const set = await api.sets.byTcgPlayerId(1934);
			expect(set?.name).toBe('Hour of Devastation');
		});

		it('all', async () => {
			const sets = await api.sets.all();
			expect(sets.length).toBeGreaterThanOrEqual(394);
		});
	});
});
