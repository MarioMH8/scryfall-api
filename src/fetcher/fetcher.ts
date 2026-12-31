import { ScryfallError } from '../error';
import type { TOrArrayOfT } from '../types';
import DebounceFetcher from './debounce.fetcher';
import type { FetcherParams as FetcherParameters } from './fetcher.parameters';
import type { FetcherType } from './fetcher.type';
import RetryFetcher from './retry.fetcher';
import { UserAgent } from './user-agent';

const scryfallEndpoint = 'https://api.scryfall.com';

// https://scryfall.com/docs/api/rate-limits
const defaultRequestsPerSecond = 10;

const DATE_REGEXP = /^\d{4}-\d{2}-\d{2}?$/;

type TFetcher = <TData>(
	apiPath: TOrArrayOfT<number | string | undefined>,
	parameters?: FetcherParameters,
	body?: object
) => Promise<TData | undefined>;

interface CreateFetcherOptions {
	fetch?: FetcherType | undefined;
	maxRequestsPerSecond?: number | undefined;
	now?: (() => number) | undefined;
	sleep?: ((milliseconds: number) => Promise<void>) | undefined;
	userAgent?: string | undefined;
}

interface FetcherOptions {
	fetch?: FetcherType | undefined;
	globalRequestsPerSecond?: number | undefined;
	now?: (() => number) | undefined;
	sleep?: ((milliseconds: number) => Promise<void>) | undefined;
	userAgent?: string | undefined;
}

/**
 * Builds Scryfall fetchers sharing one global limit: every request counts
 * against Scryfall's global limit, so the inner debounce is created once and
 * every endpoint bucket created by the same instance wraps it with its own
 * rate.
 */
class ScryfallFetcher {
	private readonly retryingFetch: FetcherType;

	constructor(private readonly options: FetcherOptions = {}) {
		const { fetch: fetchFunction, globalRequestsPerSecond = defaultRequestsPerSecond, now, sleep } = options;
		/*
		 * The default transport resolves the global `fetch` on every request so a
		 * test stub (or a polyfill loaded later) reaches readers created at import time.
		 */
		const baseFetch: FetcherType =
			fetchFunction ??
			(((input: RequestInfo | URL, init?: RequestInit) => fetch(input, init)) as unknown as FetcherType);
		const globallyLimitedFetch = DebounceFetcher.create(baseFetch, {
			maxRequestsPerSecond: globalRequestsPerSecond,
			now,
			sleep,
		});
		this.retryingFetch = RetryFetcher.create(globallyLimitedFetch);
	}

	static create(options: CreateFetcherOptions = {}): TFetcher {
		const { maxRequestsPerSecond, ...fetcherOptions } = options;

		return new ScryfallFetcher(fetcherOptions).createBucket(maxRequestsPerSecond);
	}

	private static parseDate(value: unknown): unknown {
		if (typeof value === 'string' && DATE_REGEXP.test(value)) {
			return new Date(value);
		}

		return value;
	}

	private static parseJson(content: string): unknown {
		return JSON.parse(content, (_key: string, value: unknown) => this.parseDate(value));
	}

	createBucket(maxRequestsPerSecond?: number): TFetcher {
		const { globalRequestsPerSecond = defaultRequestsPerSecond, now, sleep, userAgent } = this.options;
		const limit = maxRequestsPerSecond ?? globalRequestsPerSecond;
		const simpleFetcher =
			limit === globalRequestsPerSecond
				? this.retryingFetch
				: DebounceFetcher.create(this.retryingFetch, { maxRequestsPerSecond: limit, now, sleep });

		return async function fetcher<TData>(
			apiPath: TOrArrayOfT<number | string | undefined>,
			parameters?: FetcherParameters,
			body?: object
		): Promise<TData | undefined> {
			let path: number | string = '';
			if (typeof apiPath === 'number' || typeof apiPath === 'string') {
				path = apiPath;
			} else if (apiPath) {
				path = apiPath.join('/');
			}

			const url = new URL(`${scryfallEndpoint}/${String(path)}`);
			if (parameters) {
				for (const [key, value] of Object.entries(parameters)) {
					if (value !== undefined) {
						url.searchParams.append(key, value.toString());
					}
				}
			}

			try {
				// Resolved per request so a global UserAgent.set also reaches fetchers created earlier
				const headers: Record<string, string> = {
					Accept: 'application/json',
					'User-Agent': userAgent ?? UserAgent.get(),
				};
				const init: RequestInit = {
					headers,
					method: body ? 'POST' : 'GET',
				};
				if (body) {
					init.body = JSON.stringify(body);
					headers['Content-Type'] = 'application/json';
				}
				const response = await simpleFetcher(url, init);

				const content = await response.text();

				return ScryfallFetcher.parseJson(content) as TData;
			} catch (error) {
				if (error instanceof ScryfallError) {
					if (error.warnings) {
						console.warn(error.warnings);
					}
					if (error.code === 'not_found' || error.code === 'bad_request') {
						return undefined;
					}
				}
				throw error;
			}
		};
	}
}

const fetcher = ScryfallFetcher.create();

export { type CreateFetcherOptions, type FetcherOptions, ScryfallFetcher, type TFetcher };
export default fetcher;
