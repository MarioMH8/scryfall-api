import { UnknownScryfallError } from '../../error';
import { MagicPageResult } from '../../fetcher';
import type { TFetcher } from '../../fetcher/fetcher';
import defaultReader from '../../reader/default.reader';
import type { ResponseReader } from '../../reader/response-reader.type';
import type { ListResponse } from '../../response';
import type { CardIdentifier } from '../card-identifier';
import type { Card } from './card.types';
import type { ManifestEntry } from './card-manifest.types';
import type { CardSearch } from './card-search.types';

class CardApi {
	constructor(private readonly reader: ResponseReader = defaultReader) {}

	/*
	 * Returns up to 20 full English card names that could be autocompletions of the given string parameter.
	 * @param {string} name
	 * 	The string to search for
	 * @returns {Promise<string[]>}
	 * 	A list of up to 20 full English card names.
	 */
	public async autoCompleteName(name: string): Promise<string[]> {
		const result = await this.reader.json('cardsAutoComplete', {
			parameters: { q: name },
			path: 'cards/autocomplete',
		});

		return result?.data ?? [];
	}

	/*
	 * Returns a single card with the given Magic: The Gathering Arena ID.
	 * @param {number} id
	 * 	The Magic: The Gathering Arena ID of the card to retrieve.
	 * @returns {Promise<Card | undefined>}
	 * 	Returns a single card or undefined if no card is found.
	 */
	public async byArenaId(id: number): Promise<Card | undefined> {
		return this.reader.json('cardsByArenaId', { path: ['cards/arena', id] });
	}

	/*
	 * Returns a single card with the given Cardmarket ID (also called idProduct).
	 * @param {number} id
	 * 	The Cardmarket ID of the card to retrieve.
	 * @returns {Promise<Card | undefined>}
	 * 	Returns a single card or undefined if no card is found.
	 */
	public async byCardmarketId(id: number): Promise<Card | undefined> {
		return this.reader.json('cardsByCardmarketId', { path: ['cards', 'cardmarket', id] });
	}

	/*
	 * Returns a single card with the given Scryfall ID.
	 * @param {string} id
	 * 	The Scryfall ID.
	 * @returns {Promise<Card | undefined>}
	 * 	Returns a single card or undefined if no card is found.
	 */
	public async byId(id: string): Promise<Card | undefined> {
		return this.reader.json('cardsById', { path: ['cards', id] });
	}

	public async byMtgoId(id: number): Promise<Card | undefined> {
		return this.reader.json('cardsByMtgoId', { path: ['cards/mtgo', id] });
	}

	public async byMultiverseId(id: number): Promise<Card | undefined> {
		return this.reader.json('cardsByMultiverseId', { path: ['cards/multiverse', id] });
	}

	public async byName(name: string, isFuzzySearch?: boolean): Promise<Card | undefined>;

	public async byName(name: string, set?: string, isFuzzySearch?: boolean): Promise<Card | undefined>;

	public async byName(name: string, set?: boolean | string, isFuzzySearch = false): Promise<Card | undefined> {
		let isF = isFuzzySearch;
		let s = set;
		if (typeof set === 'boolean') {
			isF = set;
			s = undefined;
		}

		return this.reader.json('cardsByName', {
			bucket: 'named',
			parameters: {
				[isF ? 'fuzzy' : 'exact']: name,
				set: s,
			},
			path: 'cards/named',
		});
	}

	public async bySet(set: string, collectorNumber: number | string, lang?: string): Promise<Card | undefined> {
		const path: (number | string)[] = ['cards', set, collectorNumber];
		if (lang) {
			path.push(lang);
		}

		return this.reader.json('cardsBySet', { path });
	}

	public async byTcgPlayerId(id: number): Promise<Card | undefined> {
		return this.reader.json('cardsByTcgPlayerId', { path: ['cards/tcgplayer', id] });
	}

	public async collection(...identifiers: CardIdentifier[]): Promise<Card[]> {
		const cards: Card[] = [];
		for (let index = 0; index < identifiers.length; index += 75) {
			/*
			 * The api only supports a max collection size of 75, so we take the list of identifiers (any length)
			 * and split it into 75 card-max requests
			 */
			const collectionSection = { identifiers: identifiers.slice(index, index + 75) };
			// eslint-disable-next-line no-await-in-loop -- the endpoint enforces the 75-card batch size and its own rate budget
			const result = await this.reader.json('cardsCollection', {
				body: collectionSection,
				bucket: 'collection',
				path: 'cards/collection',
			});
			cards.push(...(result?.data ?? []));
		}

		return cards;
	}

	/*
	 * Returns one page of the card manifest: a lightweight index of every print, 15,000 entries per page.
	 * The entries are manifest entries, not cards, and the endpoint allows 10 requests per minute.
	 * @param {{ lang?: string; order?: 'imageupdated' | 'released'; page?: number }} options
	 * 	The language to filter by, the order of the entries and the page to retrieve.
	 * @returns {Promise<ListResponse<ManifestEntry>>}
	 * 	The requested page of manifest entries.
	 */
	public async manifest(options?: {
		lang?: string;
		order?: 'imageupdated' | 'released';
		page?: number;
	}): Promise<ListResponse<ManifestEntry>> {
		const result = await this.reader.json('cardsManifest', {
			bucket: 'manifest',
			parameters: { ...options },
			path: 'cards/manifest',
		});

		if (!result) {
			/*
			 * The fetcher only resolves undefined on a not_found or bad_request response, which the manifest endpoint
			 * never sends for valid parameters. An empty page would hide that failure, so it is surfaced instead.
			 */
			throw new UnknownScryfallError('Scryfall returned no card manifest page');
		}

		return result;
	}

	public async random(): Promise<Card> {
		const card = await this.reader.json('cardsRandom', { bucket: 'random', path: 'cards/random' });

		// Same runtime answer as the old cast: undefined when Scryfall answers not_found.
		return card ?? (undefined as unknown as Card);
	}

	public search(query: string, options?: CardSearch | number): MagicPageResult<Card> {
		/*
		 * MagicPageResult pages a fetcher; the adapter routes each page through the
		 * reader so the strict entrypoint validates every search answer as well.
		 */
		const searchFetcher = (async (
			apiPath: Parameters<TFetcher>[0],
			parameters?: Parameters<TFetcher>[1],
			body?: Parameters<TFetcher>[2]
		) =>
			await this.reader.json('cardsSearch', {
				bucket: 'search',
				...(body !== undefined && { body }),
				...(parameters !== undefined && { parameters }),
				path: apiPath,
			})) as TFetcher;

		return new MagicPageResult<Card>(
			'cards/search',
			{
				q: query,
				...(typeof options === 'number' ? { page: options } : { ...options, page: options?.page ?? 1 }),
			},
			searchFetcher
		);
	}
}

const cards = new CardApi();

export { CardApi };
export default cards;
