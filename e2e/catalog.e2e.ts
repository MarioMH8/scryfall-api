import { describe, expect, it } from 'bun:test';

import ScryfallApi from '../src';

const api = new ScryfallApi();

describe('scryfall-api', () => {
	describe('Catalog', () => {
		it('card names', async () => {
			const result = await api.catalogs.cardNames();
			expect(result.length).toBeGreaterThanOrEqual(18_059);
		});

		it('artist names', async () => {
			const result = await api.catalogs.artistNames();
			expect(result.length).toBeGreaterThanOrEqual(676);
		});

		it('word bank', async () => {
			const result = await api.catalogs.wordBank();
			expect(result.length).toBeGreaterThanOrEqual(12_892);
		});

		it('creature types', async () => {
			const result = await api.catalogs.creatureTypes();
			expect(result.length).toBeGreaterThanOrEqual(242);
		});

		it('planeswalker types', async () => {
			const result = await api.catalogs.planeswalkerTypes();
			expect(result.length).toBeGreaterThanOrEqual(42);
		});

		it('land types', async () => {
			const result = await api.catalogs.landTypes();
			expect(result.length).toBeGreaterThanOrEqual(13);
		});

		it('artifact types', async () => {
			const result = await api.catalogs.artifactTypes();
			expect(result.length).toBeGreaterThanOrEqual(6);
		});

		it('enchantment types', async () => {
			const result = await api.catalogs.enchantmentTypes();
			expect(result.length).toBeGreaterThanOrEqual(5);
		});

		it('spell types', async () => {
			const result = await api.catalogs.spellTypes();
			expect(result.length).toBeGreaterThanOrEqual(2);
		});

		it('powers', async () => {
			const result = await api.catalogs.powers();
			expect(result.length).toBeGreaterThanOrEqual(33);
		});

		it('toughnesses', async () => {
			const result = await api.catalogs.toughnesses();
			expect(result.length).toBeGreaterThanOrEqual(35);
		});

		it('loyalties', async () => {
			const result = await api.catalogs.loyalties();
			expect(result.length).toBeGreaterThanOrEqual(9);
		});

		it('watermarks', async () => {
			const result = await api.catalogs.watermarks();
			expect(result.length).toBeGreaterThanOrEqual(50);
		});

		it('keyword abilities', async () => {
			const result = await api.catalogs.keywordAbilities();
			expect(result.length).toBeGreaterThanOrEqual(224);
			expect(result).toContain('Living weapon');
		});

		it('keyword actions', async () => {
			const result = await api.catalogs.keywordActions();
			expect(result.length).toBeGreaterThanOrEqual(80);
			expect(result).toContain('Scry');
		});

		it('ability words', async () => {
			const result = await api.catalogs.abilityWords();
			expect(result.length).toBeGreaterThanOrEqual(74);
			expect(result).toContain('Battalion');
		});

		it('flavor words', async () => {
			const result = await api.catalogs.flavorWords();
			expect(result.length).toBeGreaterThanOrEqual(731);
		});

		it('card types', async () => {
			const result = await api.catalogs.cardTypes();
			expect(result.length).toBeGreaterThanOrEqual(19);
			expect(result).toContain('Artifact');
		});

		it('supertypes', async () => {
			const result = await api.catalogs.supertypes();
			expect(result.length).toBeGreaterThanOrEqual(7);
			expect(result).toContain('Legendary');
		});
	});
});
