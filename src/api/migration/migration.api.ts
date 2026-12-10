import fetcher from '../../fetcher';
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
	total_cards: undefined,
	warnings: undefined,
};

class MigrationApi {
	public async all(page?: number): Promise<ListResponse<Migration>> {
		const response = await fetcher<ListResponse<Migration>>('migrations', { page });

		return response ?? emptyPage;
	}

	public async byId(id: string): Promise<Migration | undefined> {
		return fetcher<Migration>(['migrations', id]);
	}
}

const migrations = new MigrationApi();

export default migrations;
