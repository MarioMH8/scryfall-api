import { describe, expect, it } from 'bun:test';

import { Cards } from '../src';

describe('scryfall-api', () => {
	describe('Cards', () => {
		describe('manifest', () => {
			it('returns the first page of the manifest', async () => {
				const page = await Cards.manifest();

				expect(page.total_cards).toBeGreaterThan(1000);
				expect(page.data.length).toBeGreaterThan(0);
				expect(typeof page.has_more).toBe('boolean');

				const first = page.data[0];
				expect(first).toBeDefined();
				expect(typeof first?.set_code).toBe('string');
				expect(typeof first?.collector_number).toBe('string');
				expect(typeof first?.image_updated_at).toBe('string');
			}, 60_000);
		});
	});
});
