import defaultReader from '../../reader/default.reader';
import type { ResponseReader } from '../../reader/response-reader.type';

class CatalogApi {
	constructor(private readonly reader: ResponseReader = defaultReader) {}

	public async abilityWords(): Promise<string[]> {
		return await this.data('catalog/ability-words');
	}

	public async artifactTypes(): Promise<string[]> {
		return await this.data('catalog/artifact-types');
	}

	public async artistNames(): Promise<string[]> {
		return await this.data('catalog/artist-names');
	}

	public async cardNames(): Promise<string[]> {
		return await this.data('catalog/card-names');
	}

	public async cardTypes(): Promise<string[]> {
		return await this.data('catalog/card-types');
	}

	public async creatureTypes(): Promise<string[]> {
		return await this.data('catalog/creature-types');
	}

	public async enchantmentTypes(): Promise<string[]> {
		return await this.data('catalog/enchantment-types');
	}

	public async flavorWords(): Promise<string[]> {
		return await this.data('catalog/flavor-words');
	}

	public async keywordAbilities(): Promise<string[]> {
		return await this.data('catalog/keyword-abilities');
	}

	public async keywordActions(): Promise<string[]> {
		return await this.data('catalog/keyword-actions');
	}

	public async landTypes(): Promise<string[]> {
		return await this.data('catalog/land-types');
	}

	public async loyalties(): Promise<string[]> {
		return await this.data('catalog/loyalties');
	}

	public async planeswalkerTypes(): Promise<string[]> {
		return await this.data('catalog/planeswalker-types');
	}

	public async powers(): Promise<string[]> {
		return await this.data('catalog/powers');
	}

	public async spellTypes(): Promise<string[]> {
		return await this.data('catalog/spell-types');
	}

	public async supertypes(): Promise<string[]> {
		return await this.data('catalog/supertypes');
	}

	public async toughnesses(): Promise<string[]> {
		return await this.data('catalog/toughnesses');
	}

	public async watermarks(): Promise<string[]> {
		return await this.data('catalog/watermarks');
	}

	public async wordBank(): Promise<string[]> {
		return await this.data('catalog/word-bank');
	}

	private async data(path: string): Promise<string[]> {
		const response = await this.reader.json('catalog', { path });

		return response?.data ?? [];
	}
}

const catalog = new CatalogApi();

export { CatalogApi };
export default catalog;
