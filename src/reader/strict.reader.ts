import type { ContractKey, ContractResponse } from '../api/contracts';
import type { FetcherBuckets } from '../fetcher/fetcher.buckets';
import type { ContractSchemas } from './contract-schemas';
import CONTRACT_SCHEMAS from './contract-schemas';
import type { ReaderRequest, ResponseReader } from './response-reader.type';

/**
 * Reader behind `scryfall-api/strict`: same requests, but every response body
 * is parsed against the zod schema registered for the endpoint.
 */
class StrictReader implements ResponseReader {
	constructor(
		private readonly fetchers: FetcherBuckets,
		private readonly schemas: ContractSchemas = CONTRACT_SCHEMAS
	) {}

	async json<Contract extends ContractKey>(
		contract: Contract,
		request: ReaderRequest
	): Promise<ContractResponse<Contract> | undefined> {
		const fetcher = this.fetchers[request.bucket ?? 'global'];
		const result = await fetcher<unknown>(request.path, request.parameters, request.body);

		if (result === undefined) {
			return undefined;
		}

		return this.schemas[contract].parse(result);
	}
}

export default StrictReader;
