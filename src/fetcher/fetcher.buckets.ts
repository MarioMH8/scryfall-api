import type { CreateFetcherOptions, TFetcher } from './fetcher';
import { ScryfallFetcher } from './fetcher';

/*
 * https://scryfall.com/docs/api/rate-limits
 * The card lookup endpoints allow 2 requests per second, each one with its own
 * budget, and the manifest allows 10 requests per minute.
 */
const bucketLimits = {
	collection: 2,
	global: undefined,
	manifest: 1 / 6,
	named: 2,
	random: 2,
	search: 2,
} as const;

type FetcherBucket = keyof typeof bucketLimits;
type FetcherBuckets = Record<FetcherBucket, TFetcher>;

class ScryfallFetcherBuckets {
	static create(options: CreateFetcherOptions = {}): FetcherBuckets {
		const { maxRequestsPerSecond, ...fetcherOptions } = options;
		const fetcher = new ScryfallFetcher({
			...fetcherOptions,
			...(maxRequestsPerSecond !== undefined && { globalRequestsPerSecond: maxRequestsPerSecond }),
		});

		return {
			collection: fetcher.createBucket(bucketLimits.collection),
			global: fetcher.createBucket(bucketLimits.global),
			manifest: fetcher.createBucket(bucketLimits.manifest),
			named: fetcher.createBucket(bucketLimits.named),
			random: fetcher.createBucket(bucketLimits.random),
			search: fetcher.createBucket(bucketLimits.search),
		};
	}
}

export { type FetcherBucket, type FetcherBuckets, ScryfallFetcherBuckets };
