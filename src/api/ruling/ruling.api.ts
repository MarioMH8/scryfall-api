import defaultReader from '../../reader/default.reader';
import type { ResponseReader } from '../../reader/response-reader.type';
import type { Ruling } from './ruling.types';

class RulingApi {
	constructor(private readonly reader: ResponseReader = defaultReader) {}

	public async byArenaId(id: number): Promise<Ruling[]> {
		const response = await this.reader.json('rulingsByArenaId', { path: ['cards/arena', id, 'rulings'] });

		return response?.data ?? [];
	}

	public async byId(id: string): Promise<Ruling[]> {
		const response = await this.reader.json('rulingsById', { path: ['cards', id, 'rulings'] });

		return response?.data ?? [];
	}

	public async byMtgoId(id: number): Promise<Ruling[]> {
		const response = await this.reader.json('rulingsByMtgoId', { path: ['cards/mtgo', id, 'rulings'] });

		return response?.data ?? [];
	}

	public async byMultiverseId(id: number): Promise<Ruling[]> {
		const response = await this.reader.json('rulingsByMultiverseId', {
			path: ['cards/multiverse', id, 'rulings'],
		});

		return response?.data ?? [];
	}

	public async bySet(set: string, collectorNumber: number | string): Promise<Ruling[]> {
		const response = await this.reader.json('rulingsBySet', {
			path: ['cards', set, String(collectorNumber), 'rulings'],
		});

		return response?.data ?? [];
	}
}

const rulings = new RulingApi();

export { RulingApi };
export default rulings;
