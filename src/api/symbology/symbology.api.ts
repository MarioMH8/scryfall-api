import { InvalidScryfallArgumentError } from '../../error';
import defaultReader from '../../reader/default.reader';
import type { ResponseReader } from '../../reader/response-reader.type';
import type { ManaCost, Symbology } from './symbology.types';

class SymbologyApi {
	constructor(private readonly reader: ResponseReader = defaultReader) {}

	public async all(): Promise<Symbology[]> {
		const list = await this.reader.json('symbologyAll', { path: 'symbology' });

		return list?.data ?? [];
	}

	public async parseMana(shorthand: string): Promise<ManaCost> {
		if (!shorthand || typeof shorthand !== 'string') {
			throw new InvalidScryfallArgumentError('shorthand must be a string');
		}

		const cost = await this.reader.json('symbologyParseMana', {
			parameters: { cost: shorthand },
			path: 'symbology/parse-mana',
		});

		return (
			cost ?? {
				cmc: 0,
				colorless: false,
				colors: [],
				cost: '',
				monocolored: false,
				multicolored: false,
				object: 'mana_cost',
			}
		);
	}
}

const symbology = new SymbologyApi();

export { SymbologyApi };
export default symbology;
