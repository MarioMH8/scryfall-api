import { beforeAll, describe, expect, it } from 'bun:test';

import ScryfallApi from '../src';

const api = new ScryfallApi();

describe('scryfall-api', () => {
	describe('Migrations', () => {
		let page: Awaited<ReturnType<typeof api.migrations.all>>;

		beforeAll(async () => {
			page = await api.migrations.all();
		});

		it('all', () => {
			expect(Array.isArray(page.data)).toBe(true);
			expect(typeof page.has_more).toBe('boolean');
		});

		it('by id', async () => {
			const id = page.data[0]?.id ?? '';
			const migration = await api.migrations.byId(id);
			expect(migration?.id).toBe(id);
			expect(migration?.performed_at).toBeInstanceOf(Date);
		});
	});
});
