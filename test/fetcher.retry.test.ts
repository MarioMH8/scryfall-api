import { describe, expect, it } from 'bun:test';

import { ScryfallError } from '../src/error';
import { ScryfallFetcher } from '../src/fetcher/fetcher';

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

function toUrl(input: RequestInfo | URL): string {
	if (typeof input === 'string') {
		return input;
	}
	if (input instanceof URL) {
		return input.href;
	}

	return input.url;
}

function createFetchStub(statuses: number[]) {
	const calls: string[] = [];
	const fetchStub = ((input: RequestInfo | URL) => {
		calls.push(toUrl(input));
		const status = statuses[calls.length - 1] ?? statuses.at(-1) ?? 200;
		const body =
			status === 200
				? { id: 'card-id', object: 'card' }
				: {
						code: status >= 500 ? 'server_error' : 'not_found',
						details: 'boom',
						object: 'error',
						status,
					};

		return Promise.resolve(Response.json(body, { status }));
	}) as typeof fetch;

	return { calls, fetchStub };
}

function createTestFetcher(statuses: number[]) {
	const clock = createClock();
	const { calls, fetchStub } = createFetchStub(statuses);
	const fetcher = ScryfallFetcher.create({
		fetch: fetchStub,
		maxRequestsPerSecond: 2,
		now: clock.now,
		sleep: clock.sleep,
	});

	return { calls, fetcher };
}

describe('fetcher retries', () => {
	it('retries a request that fails with a retryable error', async () => {
		const { calls, fetcher } = createTestFetcher([500, 500, 200]);

		const result = await fetcher('cards/1');

		expect(result).toEqual({ id: 'card-id', object: 'card' });
		expect(calls).toHaveLength(3);
	});

	it('stops after maxAttempts', async () => {
		const { calls, fetcher } = createTestFetcher([500]);

		let thrown: unknown;
		try {
			await fetcher('cards/1');
		} catch (error) {
			thrown = error;
		}

		expect(thrown).toBeInstanceOf(ScryfallError);
		expect(calls).toHaveLength(3);
	});

	it('keeps retrying later requests', async () => {
		const { calls, fetcher } = createTestFetcher([500, 500, 200, 500, 200]);

		await fetcher('cards/1');
		await fetcher('cards/2');

		expect(calls).toHaveLength(5);
	});

	it('does not retry an error the API asked not to retry', async () => {
		const { calls, fetcher } = createTestFetcher([404, 200]);

		const result = await fetcher('cards/1');

		expect(result).toBeUndefined();
		expect(calls).toHaveLength(1);
	});

	it('throws a ScryfallError with the API details', async () => {
		const { fetcher } = createTestFetcher([500]);

		let thrown: unknown;
		try {
			await fetcher('cards/1');
		} catch (error) {
			thrown = error;
		}

		expect(thrown).toMatchObject({ code: 'server_error', status: 500 });
	});
});
