import type { CreateFetcherOptions, FetcherFactory, TFetcher } from './fetcher';
import { createFetcherFactory } from './fetcher';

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

function createBucketFetchers(options: CreateFetcherOptions = {}): FetcherBuckets {
	const { maxRequestsPerSecond, ...factoryOptions } = options;
	const factory: FetcherFactory = createFetcherFactory({
		...factoryOptions,
		...(maxRequestsPerSecond !== undefined && { globalRequestsPerSecond: maxRequestsPerSecond }),
	});

	return {
		collection: factory(bucketLimits.collection),
		global: factory(bucketLimits.global),
		manifest: factory(bucketLimits.manifest),
		named: factory(bucketLimits.named),
		random: factory(bucketLimits.random),
		search: factory(bucketLimits.search),
	};
}

export { createBucketFetchers, type FetcherBucket, type FetcherBuckets };
