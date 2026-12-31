import type { FetcherBuckets } from './fetcher/fetcher.buckets';
import type { ResponseReader } from './reader/response-reader.type';
import StrictReader from './reader/strict.reader';
import ScryfallApi from './scryfall-api.class';

/**
 * Same API as `scryfall-api`, but every response is parsed against the zod
 * schema of its endpoint. Requires the optional `zod` peer dependency.
 *
 * The schemas are strict objects: unknown fields are rejected, so a field
 * Scryfall adds to a response fails the call until the schema is updated.
 */
class StrictScryfallApi extends ScryfallApi {
	protected override createReader(buckets: FetcherBuckets): ResponseReader {
		return new StrictReader(buckets);
	}
}

export type * from './api';
export * from './error';
export type { ResponseReader } from './reader/response-reader.type';
export type { ScryfallApiOptions } from './scryfall-api.class';
export default StrictScryfallApi;
