import { describe, expect, it } from 'bun:test';

import type { Card, Migration, Set } from '../src';
import ScryfallApi, { CardIdentifierBuilder, Cards } from '../src';
import { ScryfallError, UnknownScryfallError } from '../src/error';
import type { ListResponse } from '../src/response';

interface Clock {
	now: () => number;
	sleep: (milliseconds: number) => Promise<void>;
	sleeps: number[];
}

function createClock(): Clock {
	let currentTime = 0;
	const sleeps: number[] = [];

	return {
		now: () => currentTime,
		sleep: (milliseconds: number) => {
			sleeps.push(milliseconds);
			currentTime += milliseconds;

			return Promise.resolve();
		},
		sleeps,
	};
}

interface RecordedRequest {
	init: RequestInit | undefined;
	url: string;
}

function urlOf(input: RequestInfo | URL): string {
	if (typeof input === 'string') {
		return input;
	}
	if (input instanceof URL) {
		return input.href;
	}

	return input.url;
}

function createFetchStub(bodies: unknown[]) {
	const requests: RecordedRequest[] = [];
	const fetchStub = ((input: RequestInfo | URL, init?: RequestInit) => {
		requests.push({ init, url: urlOf(input) });
		const body = bodies[requests.length - 1] ?? {};

		return Promise.resolve(Response.json(body, { headers: { 'content-type': 'application/json' }, status: 200 }));
	}) as typeof fetch;

	return { fetchStub, requests };
}

function createNotFoundStub() {
	const requests: string[] = [];
	const fetchStub = ((input: RequestInfo | URL) => {
		requests.push(urlOf(input));

		return Promise.resolve(
			Response.json(
				{ code: 'not_found', details: 'Missing.', status: 404, type: 'card' },
				{ headers: { 'content-type': 'application/json' }, status: 404 }
			)
		);
	}) as typeof fetch;

	return { fetchStub, requests };
}

function createApi(bodies: unknown[]) {
	const clock = createClock();
	const { fetchStub, requests } = createFetchStub(bodies);
	const api = new ScryfallApi({ fetcher: fetchStub, now: clock.now, sleep: clock.sleep });

	return { api, clock, requests };
}

const card = { id: 'card-id', name: 'Blood Scrivener' } as unknown as Card;

describe('ScryfallApi wiring', () => {
	it('routes card requests through the injected fetcher and sends the headers', async () => {
		const { api, requests } = createApi([card]);

		const result = await api.cards.byId('9ea8179a-d3c9-4cdc-a5b5-68cc73279050');

		expect(result).toEqual(card);
		expect(requests).toHaveLength(1);
		expect(requests[0]?.url).toBe('https://api.scryfall.com/cards/9ea8179a-d3c9-4cdc-a5b5-68cc73279050');
		const headers = new Headers(requests[0]?.init?.headers);
		expect(headers.get('accept')).toBe('application/json');
		expect(headers.get('user-agent')).toStartWith('scryfall-api/');
		expect(requests[0]?.init?.method).toBe('GET');
	});

	it('uses the instance User-Agent over the global one', async () => {
		const clock = createClock();
		const { fetchStub, requests } = createFetchStub([card]);
		const api = new ScryfallApi({
			fetcher: fetchStub,
			now: clock.now,
			sleep: clock.sleep,
			userAgent: 'MyApp/1.2.3',
		});

		await api.cards.byId('id');

		expect(new Headers(requests[0]?.init?.headers).get('user-agent')).toBe('MyApp/1.2.3');
	});

	it('sends named card filters as query parameters', async () => {
		const { api, requests } = createApi([card, card]);

		await api.cards.byName('Blood Scrivener', 'mrd', true);
		await api.cards.byName('Blood Scrivener', false);

		expect(requests[0]?.url).toBe('https://api.scryfall.com/cards/named?fuzzy=Blood+Scrivener&set=mrd');
		expect(requests[1]?.url).toBe('https://api.scryfall.com/cards/named?exact=Blood+Scrivener');
	});

	it('builds the by-set path with the optional language', async () => {
		const { api, requests } = createApi([card, card]);

		await api.cards.bySet('dom', 1, 'ja');
		await api.cards.bySet('plst', 'ARB-1');

		expect(requests[0]?.url).toBe('https://api.scryfall.com/cards/dom/1/ja');
		expect(requests[1]?.url).toBe('https://api.scryfall.com/cards/plst/ARB-1');
	});

	it('splits a collection into 75-card POST batches and joins the answers', async () => {
		const identifiers = Array.from({ length: 76 }, (_, index) => CardIdentifierBuilder.byId(`id-${String(index)}`));
		const { api, clock, requests } = createApi([
			{ data: [{ id: 'first' }], has_more: false },
			{ data: [{ id: 'second' }], has_more: false },
		]);

		const cards = await api.cards.collection(...identifiers);

		expect(cards).toEqual([{ id: 'first' }, { id: 'second' }] as unknown as Card[]);
		expect(requests).toHaveLength(2);
		expect(requests[0]?.init?.method).toBe('POST');
		const firstBody = JSON.parse(requests[0]?.init?.body as string) as { identifiers: unknown[] };
		const secondBody = JSON.parse(requests[1]?.init?.body as string) as { identifiers: unknown[] };
		expect(firstBody.identifiers).toHaveLength(75);
		expect(secondBody.identifiers).toHaveLength(1);
		expect(clock.sleeps).toEqual([500]);
	});

	it('applies the endpoint rate limits per instance', async () => {
		const clockA = createClock();
		const stubA = createFetchStub([card, card, card]);
		const apiA = new ScryfallApi({ fetcher: stubA.fetchStub, now: clockA.now, sleep: clockA.sleep });

		await apiA.cards.random();
		await apiA.cards.random();
		expect(clockA.sleeps).toEqual([500]);

		const clockB = createClock();
		const stubB = createFetchStub([card]);
		const apiB = new ScryfallApi({ fetcher: stubB.fetchStub, now: clockB.now, sleep: clockB.sleep });
		await apiB.cards.random();
		expect(clockB.sleeps).toEqual([]);
	});

	it('shares the global budget across buckets of the same instance', async () => {
		const { api, clock } = createApi([card, { data: [] }]);

		await api.cards.byId('id');
		await api.sets.all();

		expect(clock.sleeps).toEqual([100]);
	});

	it('counts every bucket against the shared global budget', async () => {
		const { api, clock } = createApi([card, card]);

		await api.cards.byId('id');
		await api.cards.random();

		expect(clock.sleeps).toEqual([100]);
	});

	it('paces the manifest bucket at one request every six seconds', async () => {
		const { api, clock } = createApi([{ data: [] }, { data: [] }]);

		await api.cards.manifest();
		await api.cards.manifest();

		expect(clock.sleeps).toEqual([6000]);
	});

	it('returns undefined for not_found and throws for the manifest', async () => {
		const { fetchStub } = createNotFoundStub();
		const clock = createClock();
		const api = new ScryfallApi({ fetcher: fetchStub, now: clock.now, sleep: clock.sleep });

		expect(await api.cards.byId('missing')).toBeUndefined();
		await expect(api.cards.manifest()).rejects.toBeInstanceOf(UnknownScryfallError);
	});

	it('rethrows unexpected Scryfall errors', async () => {
		const fetchStub = (() =>
			Promise.resolve(
				Response.json(
					{ code: 'internal_error', details: 'Boom.', status: 500, type: 'api' },
					{ headers: { 'content-type': 'application/json' }, status: 500 }
				)
			)) as unknown as typeof fetch;
		const clock = createClock();
		const api = new ScryfallApi({
			fetcher: fetchStub,
			maxRequestsPerSecond: 1000,
			now: clock.now,
			sleep: clock.sleep,
		});

		await expect(api.sets.all()).rejects.toBeInstanceOf(ScryfallError);
	});

	it('routes the catalog, set, ruling, symbology, bulk data and migration endpoints', async () => {
		const { api, requests } = createApi([
			{ data: ['Lightning Bolt'] },
			{ data: [{ code: 'lea' }] },
			{ data: [] },
			{ data: [], object: 'list' },
			{ data: [] },
			{ data: [] },
		]);

		expect(await api.catalogs.cardNames()).toEqual(['Lightning Bolt']);
		expect(await api.sets.all()).toEqual([{ code: 'lea' }] as unknown as Set[]);
		expect(await api.rulings.bySet('lea', 1)).toEqual([]);
		expect(await api.symbology.all()).toEqual([]);
		expect(await api.bulkData.all()).toEqual([]);
		expect(await api.migrations.all()).toEqual({ data: [] } as unknown as ListResponse<Migration>);

		expect(requests.map(request => new URL(request.url).pathname)).toEqual([
			'/catalog/card-names',
			'/sets',
			'/cards/lea/1/rulings',
			'/symbology',
			'/bulk-data',
			'/migrations',
		]);
	});

	it('returns an empty migration page when the api answers not_found', async () => {
		const fetchStub = (() =>
			Promise.resolve(
				Response.json(
					{ code: 'not_found', details: 'Missing.', status: 404, type: 'api' },
					{ headers: { 'content-type': 'application/json' }, status: 404 }
				)
			)) as unknown as typeof fetch;
		const clock = createClock();
		const api = new ScryfallApi({ fetcher: fetchStub, now: clock.now, sleep: clock.sleep });

		expect(await api.migrations.all()).toEqual({
			data: [],
			has_more: false,
			next_page: undefined,
			object: 'list',
			total_cards: undefined,
			warnings: undefined,
		} as unknown as ListResponse<Migration>);
	});

	it('keeps MagicPageResult pagination on the reader', async () => {
		const { api, clock, requests } = createApi([
			{ data: [{ id: 'one' }], has_more: true, total_cards: 2 },
			{ data: [{ id: 'two' }], has_more: false, total_cards: 2 },
		]);

		const page = api.cards.search('type:creature');
		expect(await page.next()).toEqual([{ id: 'one' }] as unknown as Card[]);
		expect(page.hasMore).toBe(true);
		expect(page.count).toBe(2);
		expect(await page.next()).toEqual([{ id: 'two' }] as unknown as Card[]);

		expect(requests[0]?.url).toContain('/cards/search?q=type%3Acreature&page=1');
		expect(requests[1]?.url).toContain('page=2');
		expect(clock.sleeps).toEqual([500]);
	});

	it('keeps the named singletons working with the default reader', async () => {
		expect(typeof Cards.byId).toBe('function');

		const original = Object.getOwnPropertyDescriptor(globalThis, 'fetch');
		const requested: string[] = [];
		const stub = ((input: RequestInfo | URL) => {
			requested.push(urlOf(input));

			return Promise.resolve(Response.json(card, { headers: { 'content-type': 'application/json' } }));
		}) as unknown as typeof fetch;
		Object.defineProperty(globalThis, 'fetch', { configurable: true, value: stub, writable: true });
		try {
			const result = await Cards.byId('legacy-id');
			expect(result).toEqual(card);
			expect(requested[0]).toBe('https://api.scryfall.com/cards/legacy-id');
		} finally {
			if (original === undefined) {
				Reflect.deleteProperty(globalThis, 'fetch');
			} else {
				Object.defineProperty(globalThis, 'fetch', original);
			}
		}
	});
});
