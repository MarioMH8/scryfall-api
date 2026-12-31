import type { ContractKey, ContractResponse } from '../api/contracts';
import type { FetcherBucket } from '../fetcher/fetcher.buckets';
import type { FetcherParams as FetcherParameters } from '../fetcher/fetcher.parameters';
import type { TOrArrayOfT } from '../types';

/**
 * One endpoint request: the API class keeps the path, query, body and rate-limit
 * bucket, and the reader decides what happens with the parsed response.
 */
interface ReaderRequest {
	body?: object | undefined;
	bucket?: FetcherBucket | undefined;
	parameters?: FetcherParameters | undefined;
	path: TOrArrayOfT<number | string | undefined>;
}

/**
 * Turns an endpoint request into its parsed (and, in the strict entrypoint,
 * validated) response. `scryfall-api` and `scryfall-api/strict` expose the same
 * API because they differ only in the implementation of this interface.
 */
interface ResponseReader {
	json<Contract extends ContractKey>(
		contract: Contract,
		request: ReaderRequest
	): Promise<ContractResponse<Contract> | undefined>;
}

export type { ReaderRequest, ResponseReader };
