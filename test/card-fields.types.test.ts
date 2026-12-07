import { describe, expect, it } from 'bun:test';

import type { Card, Preview } from '../src';

describe('card field types contract', () => {
	it('types arena_id as a number', () => {
		const arenaId: Card['arena_id'] = 67_330;

		expect(arenaId).toBe(67_330);
	});

	it('makes the whole preview object optional', () => {
		const preview: Card['preview'] = undefined;

		expect(preview).toBeUndefined();
	});

	it('keeps every preview member optional', () => {
		const preview: Preview = {
			previewed_at: new Date('2026-01-01T00:00:00Z'),
			source: 'Scryfall',
		};

		expect(preview.previewed_at).toEqual(new Date('2026-01-01T00:00:00Z'));
		expect(preview.source).toBe('Scryfall');
		expect(preview.source_uri).toBeUndefined();
	});
});
