import { beforeAll, describe, expect, it } from 'bun:test';

import { Migrations } from '../src';

describe('scryfall-api', () => {
	describe('Migrations', () => {
		let page: Awaited<ReturnType<typeof Migrations.all>>;

		beforeAll(async () => {
			page = await Migrations.all();
		});

		it('all', () => {
			expect(Array.isArray(page.data)).toBe(true);
			expect(typeof page.has_more).toBe('boolean');
		});

		it('by id', async () => {
			const id = page.data[0]?.id ?? '';
			const migration = await Migrations.byId(id);
			expect(migration?.id).toBe(id);
			expect(migration?.performed_at).toBeInstanceOf(Date);
		});
	});
});
