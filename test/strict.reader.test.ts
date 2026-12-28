import { describe, expect, it } from 'bun:test';
import { ZodError } from 'zod';

import StrictScryfallApi from '../src/scryfall-api.strict';
import cardFixture from './fixtures/card.json';
import collectionFixture from './fixtures/collection.json';
import manifestFixture from './fixtures/manifest.json';
import searchFixture from './fixtures/search.json';

const card = cardFixture as unknown as Record<string, unknown>;

interface Clock {
	now: () => number;
	sleep: (milliseconds: number) => Promise<void>;
}

function createClock(): Clock {
	let currentTime = 0;

	return {
		now: () => currentTime,
		sleep: (milliseconds: number) => {
			currentTime += milliseconds;

			return Promise.resolve();
		},
	};
}

function responseFetcher(body: unknown, status = 200): typeof fetch {
	return (() =>
		Promise.resolve(
			Response.json(body, { headers: { 'content-type': 'application/json' }, status })
		)) as unknown as typeof fetch;
}

function createStrictApi(body: unknown, status = 200): StrictScryfallApi {
	const clock = createClock();

	return new StrictScryfallApi({ fetcher: responseFetcher(body, status), now: clock.now, sleep: clock.sleep });
}

describe('StrictReader through StrictScryfallApi', () => {
	it('parses a card response and revives dates', async () => {
		const api = createStrictApi(card);

		const result = await api.cards.byId('card-id');

		expect(result?.name).toBe(card['name'] as string);
		expect(result?.released_at).toBeInstanceOf(Date);
	});

	it('rejects a response with an unknown field', async () => {
		const api = createStrictApi({ ...card, unexpected_field: true });

		await expect(api.cards.byId('card-id')).rejects.toBeInstanceOf(ZodError);
	});

	it('keeps not_found as undefined', async () => {
		const api = createStrictApi({ code: 'not_found', details: 'Missing.', status: 404, type: 'card' }, 404);

		expect(await api.cards.byId('missing')).toBeUndefined();
	});

	it('validates search pages loaded through MagicPageResult', async () => {
		const api = createStrictApi(searchFixture);

		const page = api.cards.search('set:lea name:lotus');
		const results = await page.next();

		expect(results.length).toBeGreaterThan(0);
		expect(results[0]?.released_at).toBeInstanceOf(Date);
	});

	it('rejects a tampered search page', async () => {
		const search = searchFixture as { data: Record<string, unknown>[] };
		const [first] = search.data;
		const api = createStrictApi({ ...searchFixture, data: [{ ...first, unexpected_field: true }] });

		await expect(api.cards.search('set:lea name:lotus').next()).rejects.toBeInstanceOf(ZodError);
	});

	it('validates the manifest page', async () => {
		const api = createStrictApi(manifestFixture);

		const page = await api.cards.manifest();

		expect(page.data[0]?.image_updated_at).toBeString();
	});

	it('validates the collection answer with not_found', async () => {
		const api = createStrictApi(collectionFixture);

		const cards = await api.cards.collection({ id: '9ea8179a-d3c9-4cdc-a5b5-68cc73279050' });

		expect(cards).toHaveLength(1);
	});
});
