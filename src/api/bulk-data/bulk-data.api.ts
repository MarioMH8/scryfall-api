import fetcher from '../../fetcher';
import type { ListResponse } from '../../response';
import type { BulkData } from './bulk-data.types';

class BulkDataApi {
	public async all(): Promise<BulkData[]> {
		const result = await fetcher<ListResponse<BulkData>>('bulk-data');

		return result?.data ?? [];
	}

	public async byId(id: string): Promise<BulkData | undefined> {
		return fetcher<BulkData>(['bulk-data', id]);
	}

	public async byType(type: string): Promise<BulkData | undefined> {
		return fetcher<BulkData>(['bulk-data', type]);
	}
}

const bulkData = new BulkDataApi();

export default bulkData;
