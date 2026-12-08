import { UnknownScryfallError } from '../../error';
import fetcher, { MagicPageResult } from '../../fetcher';
import { createFetcher } from '../../fetcher/fetcher';
import type { ListResponse } from '../../response';
import type { CardIdentifier } from '../card-identifier';
import type { Catalog } from '../catalog';
import type { Card } from './card.types';
import type { ManifestEntry } from './card-manifest.types';
import type { CardSearch } from './card-search.types';

/*
 * https://scryfall.com/docs/api/rate-limits
 * These endpoints allow 2 requests per second, and each one has its own budget
 */
const cardsPerSecond = 2;

const collectionFetcher = createFetcher({ maxRequestsPerSecond: cardsPerSecond });
const namedFetcher = createFetcher({ maxRequestsPerSecond: cardsPerSecond });
const randomFetcher = createFetcher({ maxRequestsPerSecond: cardsPerSecond });
const searchFetcher = createFetcher({ maxRequestsPerSecond: cardsPerSecond });
// The manifest endpoint allows 10 requests per minute, which is one request every 6 seconds
const manifestFetcher = createFetcher({ maxRequestsPerSecond: 1 / 6 });

class CardApi {
	/*
	 * Returns up to 20 full English card names that could be autocompletions of the given string parameter.
	 * @param {string} name
	 * 	The string to search for
	 * @returns {Promise<string[]>}
	 * 	A list of up to 20 full English card names.
	 */
	public async autoCompleteName(name: string): Promise<string[]> {
		const result = await fetcher<Catalog>('cards/autocomplete', {
			q: name,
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
		return fetcher<Card>(['cards/arena', id]);
	}

	/*
	 * Returns a single card with the given Cardmarket ID (also called idProduct).
	 * @param {number} id
	 * 	The Cardmarket ID of the card to retrieve.
	 * @returns {Promise<Card | undefined>}
	 * 	Returns a single card or undefined if no card is found.
	 */
	public async byCardmarketId(id: number): Promise<Card | undefined> {
		return fetcher<Card>(['cards', 'cardmarket', id]);
	}

	/*
	 * Returns a single card with the given Scryfall ID.
	 * @param {number} id
	 * 	The Scryfall ID.
	 * @returns {Promise<Card | undefined>}
	 * 	Returns a single card or undefined if no card is found.
	 */
	public async byId(id: string): Promise<Card | undefined> {
		return fetcher<Card>(['cards', id]);
	}

	public async byMtgoId(id: number): Promise<Card | undefined> {
		return fetcher<Card>(['cards/mtgo', id]);
	}

	public async byMultiverseId(id: number): Promise<Card | undefined> {
		return fetcher<Card>(['cards/multiverse', id]);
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

		return namedFetcher<Card>('cards/named', {
			[isF ? 'fuzzy' : 'exact']: name,
			set: s,
		});
	}

	public async bySet(set: string, collectorNumber: number | string, lang?: string): Promise<Card | undefined> {
		const path = ['cards', set, collectorNumber];
		if (lang) {
			path.push(lang);
		}

		return fetcher<Card>(path);
	}

	public async byTcgPlayerId(id: number): Promise<Card | undefined> {
		return fetcher<Card>(['cards/tcgplayer', id]);
	}

	public async collection(...identifiers: CardIdentifier[]): Promise<Card[]> {
		const cards: Card[] = [];
		for (let index = 0; index < identifiers.length; index += 75) {
			/*
			 * The api only supports a max collection size of 75, so we take the list of identifiers (any length)
			 * and split it into 75 card-max requests
			 */
			const collectionSection = { identifiers: identifiers.slice(index, index + 75) };
			const result = await collectionFetcher<ListResponse<Card, CardIdentifier>>(
				'cards/collection',
				undefined,
				collectionSection
			);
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
		const result = await manifestFetcher<ListResponse<ManifestEntry>>('cards/manifest', { ...options });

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
		return randomFetcher<Card>('cards/random') as Promise<Card>;
	}

	public search(query: string, options?: CardSearch | number): MagicPageResult<Card> {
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

export default cards;
