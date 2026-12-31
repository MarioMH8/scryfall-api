import { beforeAll, describe, expect, it } from 'bun:test';

import ScryfallApi from '../src';

const api = new ScryfallApi();

describe('scryfall-api', () => {
	describe('BulkDataApi', () => {
		let bulkData: Awaited<ReturnType<typeof api.bulkData.all>> = [];

		beforeAll(async () => {
			bulkData = await api.bulkData.all();
		});

		it('all', () => {
			expect(bulkData.length).toBeGreaterThan(0);
		});

		it('by type', async () => {
			const oracleCards = await api.bulkData.byType('oracle_cards');
			expect(oracleCards?.type).toBe('oracle_cards');
			expect(oracleCards?.jsonl_download_uri).toBeString();
		});

		it('by id', async () => {
			const id = bulkData[0]?.id ?? '';
			const result = await api.bulkData.byId(id);
			expect(result?.id).toBe(id);
		});
	});
});
