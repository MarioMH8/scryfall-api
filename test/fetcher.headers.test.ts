import { afterEach, describe, expect, it } from 'bun:test';

import { ScryfallFetcher } from '../src/fetcher/fetcher';
import { defaultUserAgent, UserAgent } from '../src/fetcher/user-agent';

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

function createFetchStub() {
	const inits: (RequestInit | undefined)[] = [];
	const fetchStub = ((_input: RequestInfo | URL, init?: RequestInit) => {
		inits.push(init);

		return Promise.resolve(Response.json({}, { headers: { 'content-type': 'application/json' }, status: 200 }));
	}) as typeof fetch;

	return { fetchStub, inits };
}

function headersOf(init: RequestInit | undefined): Headers {
	return new Headers(init?.headers);
}

describe('fetcher headers', () => {
	const initialUserAgent = UserAgent.get();

	afterEach(() => {
		UserAgent.set(initialUserAgent);
	});

	it('sends an identifying User-Agent and a JSON Accept by default', async () => {
		const clock = createClock();
		const { fetchStub, inits } = createFetchStub();
		const fetcher = ScryfallFetcher.create({
			fetch: fetchStub,
			maxRequestsPerSecond: 2,
			now: clock.now,
			sleep: clock.sleep,
		});

		await fetcher('cards/search');

		const headers = headersOf(inits[0]);
		expect(headers.get('accept')).toBe('application/json');
		expect(headers.get('user-agent')).toStartWith('scryfall-api/');
		expect(headers.get('user-agent')).not.toStartWith('Bun/');
	});

	it('uses the User-Agent configured for the fetcher instance', async () => {
		const clock = createClock();
		const { fetchStub, inits } = createFetchStub();
		const fetcher = ScryfallFetcher.create({
			fetch: fetchStub,
			maxRequestsPerSecond: 2,
			now: clock.now,
			sleep: clock.sleep,
			userAgent: 'MyApp/1.2.3',
		});

		await fetcher('cards/search');

		expect(headersOf(inits[0]).get('user-agent')).toBe('MyApp/1.2.3');
	});

	it('applies a global User-Agent to fetchers created before the change', async () => {
		const clock = createClock();
		const { fetchStub, inits } = createFetchStub();
		const fetcher = ScryfallFetcher.create({
			fetch: fetchStub,
			maxRequestsPerSecond: 2,
			now: clock.now,
			sleep: clock.sleep,
		});

		UserAgent.set('Other/2.0');
		await fetcher('cards/search');

		expect(headersOf(inits[0]).get('user-agent')).toBe('Other/2.0');
	});

	it('keeps the JSON content type and the User-Agent on POST requests', async () => {
		const clock = createClock();
		const { fetchStub, inits } = createFetchStub();
		const fetcher = ScryfallFetcher.create({
			fetch: fetchStub,
			maxRequestsPerSecond: 2,
			now: clock.now,
			sleep: clock.sleep,
		});

		await fetcher('cards/collection', undefined, { identifiers: [] });

		const headers = headersOf(inits[0]);
		expect(inits[0]?.method).toBe('POST');
		expect(headers.get('content-type')).toBe('application/json');
		expect(headers.get('user-agent')).toBe(defaultUserAgent);
	});

	it('gives the instance User-Agent precedence over the global one', async () => {
		const clock = createClock();
		const { fetchStub, inits } = createFetchStub();
		const fetcher = ScryfallFetcher.create({
			fetch: fetchStub,
			maxRequestsPerSecond: 2,
			now: clock.now,
			sleep: clock.sleep,
			userAgent: 'MyApp/1.2.3',
		});

		UserAgent.set('Other/2.0');
		await fetcher('cards/search');

		expect(headersOf(inits[0]).get('user-agent')).toBe('MyApp/1.2.3');
	});
});
