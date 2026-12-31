import defaultReader from '../../reader/default.reader';
import type { ResponseReader } from '../../reader/response-reader.type';
import type { BulkData } from './bulk-data.types';

class BulkDataApi {
	constructor(private readonly reader: ResponseReader = defaultReader) {}

	public async all(): Promise<BulkData[]> {
		const result = await this.reader.json('bulkDataAll', { path: 'bulk-data' });

		return result?.data ?? [];
	}

	public async byId(id: string): Promise<BulkData | undefined> {
		return this.reader.json('bulkDataById', { path: ['bulk-data', id] });
	}

	public async byType(type: string): Promise<BulkData | undefined> {
		return this.reader.json('bulkDataByType', { path: ['bulk-data', type] });
	}
}

const bulkData = new BulkDataApi();

export { BulkDataApi };
export default bulkData;
