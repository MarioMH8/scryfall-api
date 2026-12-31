import defaultReader from '../../reader/default.reader';
import type { ResponseReader } from '../../reader/response-reader.type';
import type { ListResponse } from '../../response';
import type { Migration } from './migration.types';

/*
 * https://scryfall.com/docs/api/migrations
 * Scryfall serves the migrations 350 at a time, so `all` returns one page as is instead of flattening it
 */
const emptyPage: ListResponse<Migration> = {
	data: [],
	has_more: false,
	next_page: undefined,
	object: 'list',
	total_cards: undefined,
	warnings: undefined,
};

class MigrationApi {
	constructor(private readonly reader: ResponseReader = defaultReader) {}

	public async all(page?: number): Promise<ListResponse<Migration>> {
		const response = await this.reader.json('migrationsAll', { parameters: { page }, path: 'migrations' });

		return response ?? emptyPage;
	}

	public async byId(id: string): Promise<Migration | undefined> {
		return this.reader.json('migrationsById', { path: ['migrations', id] });
	}
}

const migrations = new MigrationApi();

export { MigrationApi };
export default migrations;
