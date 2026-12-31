import type { ContractKey, ContractResponse } from '../api/contracts';
import type { FetcherBuckets } from '../fetcher/fetcher.buckets';
import type { ReaderRequest, ResponseReader } from './response-reader.type';

/**
 * Reader behind the default entrypoint: parses the body and trusts the contract
 * types. Timestamp handling lives in the fetcher (`YYYY-MM-DD` strings become
 * `Date`); `not_found` and `bad_request` answers resolve to `undefined`.
 */
class JsonReader implements ResponseReader {
	constructor(private readonly fetchers: FetcherBuckets) {}

	async json<Contract extends ContractKey>(
		_contract: Contract,
		request: ReaderRequest
	): Promise<ContractResponse<Contract> | undefined> {
		// The contract is a compile-time promise only: this entrypoint does not validate.
		const fetcher = this.fetchers[request.bucket ?? 'global'];

		return fetcher<ContractResponse<Contract>>(request.path, request.parameters, request.body);
	}
}

export default JsonReader;
