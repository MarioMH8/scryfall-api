import { BulkDataApi } from './api/bulk-data/bulk-data.api';
import { CardApi } from './api/card/card.api';
import { CatalogApi } from './api/catalog/catalog.api';
import { MigrationApi } from './api/migration/migration.api';
import { RulingApi } from './api/ruling/ruling.api';
import { SetApi } from './api/set/set.api';
import { SymbologyApi } from './api/symbology/symbology.api';
import type { FetcherBuckets } from './fetcher/fetcher.buckets';
import { ScryfallFetcherBuckets } from './fetcher/fetcher.buckets';
import type { FetcherType } from './fetcher/fetcher.type';
import JsonReader from './reader/json.reader';
import type { ResponseReader } from './reader/response-reader.type';

interface ScryfallApiOptions {
	/**
	 * Base transport used for every request. Defaults to the global `fetch`.
	 */
	fetcher?: FetcherType;
	/**
	 * Global request budget per second for this instance. Defaults to Scryfall's
	 * 10 requests per second; the slower card lookup endpoints and the manifest
	 * keep their own lower budget on top.
	 */
	maxRequestsPerSecond?: number;
	/**
	 * Clock used by the rate limiter. Inject it in tests to avoid real waits.
	 */
	now?: () => number;
	/**
	 * Sleep used by the rate limiter. Inject it in tests to avoid real waits.
	 */
	sleep?: (milliseconds: number) => Promise<void>;
	/**
	 * User-Agent sent with every request of this instance. Takes precedence over
	 * the process-wide `UserAgent.set()` value.
	 */
	userAgent?: string;
}

/**
 * Instantiable Scryfall client: every namespace owns the rate-limit buckets and
 * the transport configured in the constructor, so two instances never share
 * budgets. The named exports (`Cards`, `Sets`, ...) keep working on top of a
 * shared default instance for backwards compatibility.
 */
class ScryfallApi {
	readonly bulkData: BulkDataApi;
	readonly cards: CardApi;
	readonly catalogs: CatalogApi;
	readonly migrations: MigrationApi;
	readonly rulings: RulingApi;
	readonly sets: SetApi;
	readonly symbology: SymbologyApi;

	constructor(options: ScryfallApiOptions = {}) {
		const buckets = ScryfallFetcherBuckets.create({
			...(options.fetcher !== undefined && { fetch: options.fetcher }),
			...(options.maxRequestsPerSecond !== undefined && {
				maxRequestsPerSecond: options.maxRequestsPerSecond,
			}),
			...(options.now !== undefined && { now: options.now }),
			...(options.sleep !== undefined && { sleep: options.sleep }),
			...(options.userAgent !== undefined && { userAgent: options.userAgent }),
		});
		const reader = this.createReader(buckets);

		this.bulkData = new BulkDataApi(reader);
		this.cards = new CardApi(reader);
		this.catalogs = new CatalogApi(reader);
		this.migrations = new MigrationApi(reader);
		this.rulings = new RulingApi(reader);
		this.sets = new SetApi(reader);
		this.symbology = new SymbologyApi(reader);
	}

	/**
	 * Builds the reader this entrypoint hands to every API class.
	 * `scryfall-api/strict` overrides it, so both entries take the same options
	 * and differ only in whether responses are validated.
	 */
	protected createReader(buckets: FetcherBuckets): ResponseReader {
		return new JsonReader(buckets);
	}
}

export default ScryfallApi;
export type { ScryfallApiOptions };
