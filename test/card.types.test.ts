import { describe, expect, it } from 'bun:test';

import type {
	BorderColor,
	Card,
	CardLanguage,
	CardLayout,
	Color,
	FrameEffect,
	Game,
	Legalities,
	Legality,
	Prices,
	SetType,
} from '../src';

describe('card types contract', () => {
	it('accepts the new card layouts', () => {
		const layouts: CardLayout[] = ['prepare', 'front_card'];

		expect(layouts).toEqual(['prepare', 'front_card']);
	});

	it('accepts the new card languages', () => {
		const languages: CardLanguage[] = ['qya', 'dw', 'tlh'];

		expect(languages).toEqual(['qya', 'dw', 'tlh']);
	});

	it('accepts the new border colors', () => {
		const borderColors: BorderColor[] = ['yellow'];

		expect(borderColors).toEqual(['yellow']);
	});

	it('accepts the new frame effects', () => {
		const frameEffects: FrameEffect[] = ['enchantment', 'spree', 'dark'];

		expect(frameEffects).toEqual(['enchantment', 'spree', 'dark']);
	});

	it('accepts the new games', () => {
		const games: Game[] = ['astral', 'sega'];

		expect(games).toEqual(['astral', 'sega']);
	});

	it('accepts the new set types', () => {
		const values: SetType[] = ['eternal'];

		expect(values).toEqual(['eternal']);
	});

	it('accepts colorless as a color', () => {
		const colors: Color[] = ['C'];

		expect(colors).toEqual(['C']);
	});

	it('accepts the new card fields', () => {
		const fields = {
			image_updated_at: '2026-07-13T10:42:12Z',
			resource_id: '12345',
		} satisfies Partial<Card>;

		expect(fields.image_updated_at).toBe('2026-07-13T10:42:12Z');
		expect(fields.resource_id).toBe('12345');
	});

	it('accepts the etched euro price', () => {
		const etched: Prices = { eur_etched: '1.00' };

		expect(etched.eur_etched).toBe('1.00');
	});

	it('exposes the new legality keys', () => {
		const competitiveBrawl: Legalities['competitivebrawl'] = 'legal';
		const tlr: Legalities['tlr'] = 'legal';
		const legalities: Legality[] = [competitiveBrawl, tlr];

		expect(legalities).toEqual(['legal', 'legal']);
	});
});
