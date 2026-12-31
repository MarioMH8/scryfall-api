import defaultReader from '../../reader/default.reader';
import type { ResponseReader } from '../../reader/response-reader.type';
import type { Set } from './set.types';

class SetApi {
	constructor(private readonly reader: ResponseReader = defaultReader) {}

	public async all(): Promise<Set[]> {
		const result = await this.reader.json('setsAll', { path: 'sets' });

		return result?.data ?? [];
	}

	public async byCode(code: string): Promise<Set | undefined> {
		return await this.reader.json('setsByCode', { path: ['sets', code] });
	}

	public async byId(id: string): Promise<Set | undefined> {
		return this.reader.json('setsById', { path: ['sets', id] });
	}

	public async byTcgPlayerId(id: number): Promise<Set | undefined> {
		return this.reader.json('setsByTcgPlayerId', { path: ['sets/tcgplayer', id] });
	}
}

const set = new SetApi();

export { SetApi };
export default set;
