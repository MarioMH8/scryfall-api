import { describe, expect, it } from 'bun:test';

import ScryfallApi, { InvalidScryfallArgumentError } from '../src';

const api = new ScryfallApi();

describe('scryfall-api', () => {
	describe('Symbology', () => {
		describe('.all()', () => {
			it('should works as expected', async () => {
				const symbology = await api.symbology.all();
				expect(symbology.length).toBeGreaterThanOrEqual(75);
			});
		});
		describe('.parseMana()', () => {
			it('should works as expected', async () => {
				const cost = await api.symbology.parseMana('2ww');
				expect(cost.cost).toBe('{2}{W}{W}');
			});
			it('should throw if invalid shorthand', () => {
				// @ts-expect-error TS2554: Expected 1 arguments, but got 0
				expect(() => api.symbology.parseMana()).toThrow(InvalidScryfallArgumentError);
				// @ts-expect-error TS2345: Argument of type number is not assignable to parameter of type string
				expect(() => api.symbology.parseMana(1)).toThrow(InvalidScryfallArgumentError);
				expect(() => api.symbology.parseMana('')).toThrow(InvalidScryfallArgumentError);
			});
		});
	});
});
