import { describe, expect, it } from 'bun:test';

import type { CardSearchFormat } from '../src';

describe('card search format contract', () => {
	it('only supports the json format', () => {
		const formats: Record<CardSearchFormat, true> = { json: true };

		expect(Object.keys(formats)).toEqual(['json']);
	});
});
