import { beforeAll, describe, expect, it } from 'bun:test';

import { BulkDataApi } from '../src';

describe('scryfall-api', () => {
	describe('BulkDataApi', () => {
		let bulkData: Awaited<ReturnType<typeof BulkDataApi.all>> = [];

		beforeAll(async () => {
			bulkData = await BulkDataApi.all();
		});

		it('all', () => {
			expect(bulkData.length).toBeGreaterThan(0);
		});

		it('by type', async () => {
			const oracleCards = await BulkDataApi.byType('oracle_cards');
			expect(oracleCards?.type).toBe('oracle_cards');
			expect(oracleCards?.jsonl_download_uri).toBeString();
		});

		it('by id', async () => {
			const id = bulkData[0]?.id ?? '';
			const result = await BulkDataApi.byId(id);
			expect(result?.id).toBe(id);
		});
	});
});
