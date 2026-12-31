# Table of Contents

> [!NOTE]
> As of [Feb 26th, 2024](./CHANGELOG.md), almost all features described in
the [documentation](https://scryfall.com/docs/api) are supported. If you see something that isn't supported,
make an issue! See [SUPPORT.md](./SUPPORT.md).

The method reference below uses the legacy named exports (`Cards.byId(...)`),
which keep working on the shared default client. Every method is also available
on an instance: create `const api = new ScryfallApi()` and call the matching
namespace (`api.cards.byId(...)`, `api.sets.all()`, `api.rulings.byId(...)`,
`api.symbology.all()`, `api.catalogs.cardNames()`, `api.bulkData.all()` and
`api.migrations.all()`); see [Entrypoints](#entrypoints).

- [Cards](#cards)
    - [`Cards.autoCompleteName(name: string): Promise<string[]>;`](#cardsautocompletenamename-string-promisestring)
    - [`Cards.byArenaId(id: number): Promise<Card | undefined>;`](#cardsbyarenaidid-number-promisecard--undefined)
    - [`Cards.byCardmarketId(id: number): Promise<Card | undefined>;`](#cardsbycardmarketidid-number-promisecard--undefined)
    - [`Cards.byId(id: string): Promise<Card | undefined>;`](#cardsbyidid-string-promisecard--undefined)
    - [`Cards.byMtgoId(id: number): Promise<Card | undefined>;`](#cardsbymtgoidid-number-promisecard--undefined)
    - [`Cards.byMultiverseId(id: number): Promise<Card | undefined>;`](#cardsbymultiverseidid-number-promisecard--undefined)
    - [`Cards.byName(name: string, set?: string, isFuzzySearch?: boolean): Promise<Card | undefined>;`](#cardsbynamename-string-set-string-isfuzzysearch-boolean-promisecard--undefined)
    - [`Cards.bySet(setCode: string, collectorNumber: string | number, lang?: string): Promise<Card | undefined>;`](#cardsbysetsetcode-string-collectornumber-string--number-lang-string-promisecard--undefined)
    - [`Cards.byTcgPlayerId(id: number): Promise<Card | undefined>;`](#cardsbytcgplayeridid-number-promisecard--undefined)
    - [`Cards.collection(...identifiers: CardIdentifier[]): Promise<Card[]>;`](#cardscollectionidentifiers-cardidentifier-promisecard)
    - [`Cards.random(): Promise<Card>;`](#cardsrandom-promisecard)
    - [`Cards.search(query: string, options?: CardSearch | number): MagicPageResult<Card>;`](#cardssearchquery-string-options-cardsearch--number-magicpageresultcard)
    - [`Cards.manifest(options?: { lang?: string; order?: 'released' | 'imageupdated'; page?: number }): Promise<ListResponse<ManifestEntry>>;`](#cardsmanifestoptions--lang-string-order-released--imageupdated-page-number--promiselistresponsemanifestentry)
- [Sets](#sets)
    - [`Sets.all(): Promise<Set[]>;`](#setsall-promiseset)
    - [`Sets.byCode(code: string): Promise<Set | undefined>;`](#setsbycodecode-string-promiseset--undefined)
    - [`Sets.byId(id: string): Promise<Set | undefined>;`](#setsbyidid-string-promiseset--undefined)
    - [`Sets.byTcgPlayerId(id: number): Promise<Set | undefined>;`](#setsbytcgplayeridid-number-promiseset--undefined)
- [Rulings](#rulings)
    - [`Rulings.byArenaId(id: number): Promise<Ruling[]>;`](#rulingsbyarenaidid-number-promiseruling)
    - [`Rulings.byId(id: string): Promise<Ruling[]>;`](#rulingsbyidid-string-promiseruling)
    - [`Rulings.byMtgoId(id: number): Promise<Ruling[]>;`](#rulingsbymtgoidid-number-promiseruling)
    - [`Rulings.byMultiverseId(id: number): Promise<Ruling[]>;`](#rulingsbymultiverseidid-number-promiseruling)
    - [`Rulings.bySet(set: string, collectorNumber: string | number): Promise<Ruling[]>;`](#rulingsbysetset-string-collectornumber-string--number-promiseruling)
- [Symbology](#symbology)
    - [`SymbologyApi.all(): Promise<Symbology[]>;`](#symbologyapiall-promisesymbology)
    - [`SymbologyApi.parseMana(shorthand: string): Promise<ManaCost>;`](#symbologyapiparsemanashorthand-string-promisemanacost)
- [Catalogs](#catalogs)
    - [`Catalogs.cardNames(): Promise<string[]>;`](#catalogscardnames-promisestring)
    - [`Catalogs.artistNames(): Promise<string[]>;`](#catalogsartistnames-promisestring)
    - [`Catalogs.wordBank(): Promise<string[]>;`](#catalogswordbank-promisestring)
    - [`Catalogs.creatureTypes(): Promise<string[]>;`](#catalogscreaturetypes-promisestring)
    - [`Catalogs.planeswalkerTypes(): Promise<string[]>;`](#catalogsplaneswalkertypes-promisestring)
    - [`Catalogs.landTypes(): Promise<string[]>;`](#catalogslandtypes-promisestring)
    - [`Catalogs.artifactTypes(): Promise<string[]>;`](#catalogsartifacttypes-promisestring)
    - [`Catalogs.enchantmentTypes(): Promise<string[]>;`](#catalogsenchantmenttypes-promisestring)
    - [`Catalogs.spellTypes(): Promise<string[]>;`](#catalogsspelltypes-promisestring)
    - [`Catalogs.powers(): Promise<string[]>;`](#catalogspowers-promisestring)
    - [`Catalogs.toughnesses(): Promise<string[]>;`](#catalogstoughnesses-promisestring)
    - [`Catalogs.loyalties(): Promise<string[]>;`](#catalogsloyalties-promisestring)
    - [`Catalogs.watermarks(): Promise<string[]>;`](#catalogswatermarks-promisestring)
    - [`Catalogs.keywordAbilities(): Promise<string[]>;`](#catalogskeywordabilities-promisestring)
    - [`Catalogs.keywordActions(): Promise<string[]>;`](#catalogskeywordactions-promisestring)
    - [`Catalogs.abilityWords(): Promise<string[]>;`](#catalogsabilitywords-promisestring)
    - [`Catalogs.flavorWords(): Promise<string[]>;`](#catalogsflavorwords-promisestring)
    - [`Catalogs.cardTypes(): Promise<string[]>;`](#catalogscardtypes-promisestring)
    - [`Catalogs.supertypes(): Promise<string[]>;`](#catalogssupertypes-promisestring)
- [Bulk Data](#bulk-data)
    - [`BulkDataApi.all(): Promise<BulkData[]>;`](#bulkdataapiall-promisebulkdata)
    - [`BulkDataApi.byId(id: string): Promise<BulkData | undefined>;`](#bulkdataapibyidid-string-promisebulkdata--undefined)
    - [`BulkDataApi.byType(type: string): Promise<BulkData | undefined>;`](#bulkdataapibytypetype-string-promisebulkdata--undefined)
- [Migrations](#migrations)
    - [`Migrations.all(page?: number): Promise<ListResponse<Migration>>;`](#migrationsallpage-number-promiselistresponsemigration)
    - [`Migrations.byId(id: string): Promise<Migration | undefined>;`](#migrationsbyidid-string-promisemigration--undefined)
- [Entrypoints](#entrypoints)
- [MCP server](#mcp-server)
- [Configuration](#configuration)
    - [Instance options](#instance-options)
    - [User-Agent](#user-agent)

## Cards
- Full documentation [here](https://scryfall.com/docs/api/cards).

### `Cards.autoCompleteName(name: string): Promise<string[]>;`

Returns up to 20 full English card names that could be autocompletions of the given string parameter.

This method is designed for creating assistive UI elements that allow users to free-type card names.
The names are sorted with the nearest match first, highly favoring results that begin with your given string.
Spaces, punctuation, and capitalization are ignored.

If q is less than 2 characters long, or if no names match, the array will contain 0 items (instead of returning any errors).

- **URL**: `/cards/autocomplete`
- **Documentation**: [here](https://scryfall.com/docs/api/cards/autocomplete).

```ts
import { Cards } from 'scryfall-api';

const results = await Cards.autoCompleteName('bloodsc');

for (const result of results) {
  console.log(result);
  // Bloodscent
  // Blood Scrivener
  // Bloodscale Prowler
  // Burning-Tree Bloodscale
  // Ghor-Clan Bloodscale
}
```

### `Cards.byArenaId(id: number): Promise<Card | undefined>;`

Returns a single card with the given Magic: The Gathering Arena ID.

- **URL**: `/cards/arena/:id`
- **Documentation**: [here](https://scryfall.com/docs/api/cards/arena).

```ts
import { Cards } from 'scryfall-api';

const card = await Cards.byArenaId(67_330);
console.log(card?.name); // Yargle, Glutton of Urborg
```

### `Cards.byCardmarketId(id: number): Promise<Card | undefined>;`

Gets a card based on its Cardmarket id (also called `idProduct`).

```ts
import { Cards } from 'scryfall-api';

Cards.byCardmarketId(379_041).then(result => console.log(result?.name)); // Embodiment of Agonies
```

### `Cards.byId(id: string): Promise<Card | undefined>;`

Returns a single card with the given Scryfall ID.

- **URL**: `/cards/:id`
- **Documentation**: [here](https://scryfall.com/docs/api/cards/id).

```ts
import { Cards } from 'scryfall-api';

const card = await Cards.byId('9ea8179a-d3c9-4cdc-a5b5-68cc73279050');
console.log(card?.name); // Blood Scrivener
```

### `Cards.byMtgoId(id: number): Promise<Card | undefined>;`

Gets a card based on its MTGO(sometimes called "Cat") id.

```ts
import { Cards } from 'scryfall-api';

Cards.byMtgoId(48_338).then(result => console.log(result?.name)); // Blood Scrivener
```

### `Cards.byMultiverseId(id: number): Promise<Card | undefined>;`

Gets a card based on its multiverse id.

```ts
import { Cards } from 'scryfall-api';

Cards.byMultiverseId(369_030).then(result => console.log(result?.name)); // Blood Scrivener
```

### `Cards.byName(name: string, set?: string, isFuzzySearch?: boolean): Promise<Card | undefined>;`

Gets a card based on its name. Supports fuzzy searching, by 1-2 replacements/translations. Pass the fuzzy flag as the second argument
(`Cards.byName('Bliid Scrivener', true)`) when you are not filtering by set.

```ts
import { Cards } from 'scryfall-api';

Cards.byName('Blood Scrivener').then(result => console.log(result?.name)); // Blood Scrivener
Cards.byName('Bliid Scrivener', true).then(result => console.log(result?.name)); // Blood Scrivener
Cards.byName('Loxodon Warhammer', 'MRD').then(result => console.log(result?.name, result?.set)); // Loxodon Warhammer, mrd
Cards.byName('Warhammer', 'MRD', true).then(result => console.log(result?.name, result?.set)); // Loxodon Warhammer, mrd
```

### `Cards.bySet(setCode: string, collectorNumber: string | number, lang?: string): Promise<Card | undefined>;`

Gets a card based on its set and collector id. Collector numbers are not always numeric, so both strings and numbers
are accepted. You can use the optional `lang` argument to get cards in another language. See the
[Scryfall Documentation for a list of all languages](https://scryfall.com/docs/api/languages).

```ts
import { Cards } from 'scryfall-api';

Cards.bySet('dgm', 22).then(result => console.log(`${result?.name}, ${result?.printed_name}`)); // Blood Scrivener, undefined
Cards.bySet('dgm', 22, 'ja').then(result => console.log(`${result?.name}, ${result?.printed_name}`)); // Blood Scrivener, 血の公証人
Cards.bySet('plst', 'ARB-1').then(result => console.log(result?.name)); // Ardent Plea
```

### `Cards.byTcgPlayerId(id: number): Promise<Card | undefined>;`

Gets a card based on its TCG Player id.

```ts
import { Cards } from 'scryfall-api';

Cards.byTcgPlayerId(1030).then(result => console.log(result?.name)); // Ankh of Mishra
```

### `Cards.collection(...identifiers: CardIdentifier[]): Promise<Card[]>;`

Takes a list of "card identifiers", which describe a card, and returns their actual card objects.

This method is useful for decks and even entire collections. Scryfall has a limit of 75 cards, but this API will split
your request into multiple API calls, allowing requests of _as many cards as you want_.

In order to assist with manual requests, this method comes with a new set of factories by the name `CardIdentifierBuilder`.
These are:

- `CardIdentifierBuilder.byId(id: string): CardIdentifier;`
- `CardIdentifierBuilder.byMultiverseId(id: number): CardIdentifier;`
- `CardIdentifierBuilder.byMtgoId(id: number): CardIdentifier;`
- `CardIdentifierBuilder.byOracleId(id: string): CardIdentifier;`
- `CardIdentifierBuilder.byIllustrationId(id: string): CardIdentifier;`
- `CardIdentifierBuilder.byName(string: string, set?: string): CardIdentifier;`
- `CardIdentifierBuilder.bySet(set: string, collectorNumber: string | number): CardIdentifier;`

```ts
import { CardIdentifierBuilder, Cards } from 'scryfall-api';

const collection = [
  CardIdentifierBuilder.byId('94c70f23-0ca9-425e-a53a-6c09921c0075'),
  CardIdentifierBuilder.byMultiverseId(462_293),
  CardIdentifierBuilder.byMtgoId(71_692),
  CardIdentifierBuilder.byOracleId('394c6de5-7957-4a0b-a6b9-ee0c707cd022'),
  CardIdentifierBuilder.byIllustrationId('99f43949-049e-41e2-bf4c-e22e11790012'),
  CardIdentifierBuilder.byName('Blood Scrivener'),
  CardIdentifierBuilder.byName('Lightning Bolt', 'prm'),
  CardIdentifierBuilder.bySet('mrd', '150'),
];

const cards = await Cards.collection(...collection);
// every card identifier has been mapped to its real card object

for (const card of cards) {
  console.log(card.name);
}
// Crush Dissent
// Contentious Plan
// Bond of Insight
// Forgotten Cave
// GO TO JAIL
// Blood Scrivener
// Lightning Bolt
// Chalice of the Void
```

### `Cards.random(): Promise<Card>;`

Gets a random card.

```ts
import { Cards } from 'scryfall-api';

Cards.random().then(result => console.log(result?.name));
```

### `Cards.search(query: string, options?: CardSearch | number): MagicPageResult<Card>;`

Queries for a card using the [Scryfall Search API](https://scryfall.com/docs/reference).

```ts
import { Cards } from 'scryfall-api';

Cards.search('type:planeswalker')
  .all()
  .then(results => console.log(results.map(card => card.name)));
```

For information on how to provide extra options, see
the [`/get/cards/search`](https://scryfall.com/docs/api/cards/search) page on Scryfall. You can also reference
the [`CardSearch`](src/api/card/card-search.types.ts) interface

The page parameter is the page of results that the query will begin at. A page is 175 cards, and cannot be changed. To
get only the one page you requested, you can do the following:

```ts
import { Cards } from 'scryfall-api';

// Start in page 13
const result = Cards.search('type:planeswalker', 13);

// Get page 13
const cardsFromPage13 = await result.next(); // cardsFromPage13.length === 175

// Get page 14
const cardsFromPage14 = await result.next(); // cardsFromPage14.length === 175

// Or you can get any page directly by
const cardsFromPage15 = await result.page(15); // cardsFromPage15.length === 175
```

You can bypass the 175 card limit by using:

```ts
import { Cards } from 'scryfall-api';

// Get 300 cards starting on page 1
const result1 = await Cards.search('type:planeswalker').get(300); // result.length === 300

// Get 300 cards starting on page 13
const result2 = await Cards.search('type:planeswalker', 13).get(300); // result.length === 300
```

### `Cards.manifest(options?: { lang?: string; order?: 'released' | 'imageupdated'; page?: number }): Promise<ListResponse<ManifestEntry>>;`

Returns one page of the [card manifest](https://scryfall.com/docs/api/cards/manifest): a lightweight index of every
print Scryfall knows about, without the full card payload.

The entries of the manifest are **not** `Card` objects. Each one is a `ManifestEntry` and only carries the identity and
the timestamps of a print, so there are no card faces, prices or legalities:

| Field              | Type             | Notes                                                  |
| ------------------ | ---------------- | ------------------------------------------------------ |
| `id`               | `string`         | Scryfall ID of the print.                              |
| `oracle_id`        | `string`         | Scryfall ID of the card, shared by every print of it.  |
| `name`             | `string`         | Name of the card.                                      |
| `set_code`         | `string`         | Code of the set the print belongs to.                  |
| `collector_number` | `string`         | Collector number of the print inside its set.          |
| `lang`             | `CardLanguage`   | Language of the print.                                 |
| `created_at`       | `string \| null` | Date the print was added to Scryfall, or `null`.       |
| `data_updated_at`  | `string \| null` | Date the print data last changed, or `null`.           |
| `image_updated_at` | `string`         | ISO 8601 timestamp with time of the last image update. |

A page holds up to 15,000 entries, and the response tells you whether there are more pages through `has_more` and
`next_page`:

```ts
import { Cards } from 'scryfall-api';

const page = await Cards.manifest({ page: 1 });

console.log(page.total_cards); // 120283
console.log(page.data.length); // 15000
console.log(page.has_more); // true
console.log(page.data[0]?.set_code); // pf27
```

The options are:

- `lang?: string;` only returns prints of that language.
- `order?: 'released' | 'imageupdated';` sorts the entries by release date (the default) or by image update date.
- `page?: number;` the page to retrieve, starting at 1.

> [!WARNING]
> This endpoint allows **10 requests per minute**, so this method waits 6 seconds between requests. Walking the whole
> manifest takes several minutes by design; cache the pages you need instead of re-fetching them.

## Sets

### `Sets.all(): Promise<Set[]>;`

Gets all sets.

```ts
import { Sets } from 'scryfall-api';

Sets.all().then(result => console.log(result.length));
```

### `Sets.byCode(code: string): Promise<Set | undefined>;`

Gets a set by its code.

```ts
import { Sets } from 'scryfall-api';

Sets.byCode('hou').then(set => console.log(set?.name)); // Hour of Devastation
```

### `Sets.byId(id: string): Promise<Set | undefined>;`

Gets a set by its Scryfall ID.

```ts
import { Sets } from 'scryfall-api';

Sets.byId('65ff168b-bb94-47a5-a8f9-4ec6c213e768').then(set => console.log(set?.name)); // Hour of Devastation
```

### `Sets.byTcgPlayerId(id: number): Promise<Set | undefined>;`

Gets a set by its TCG Player ID, also known as the `groupId` on [TCGPlayer's API](https://docs.tcgplayer.com/docs).

```ts
import { Sets } from 'scryfall-api';

Sets.byTcgPlayerId(1934).then(set => console.log(set?.name)); // Hour of Devastation
```

## Rulings

### `Rulings.byArenaId(id: number): Promise<Ruling[]>;`

Gets the rulings for a card based on its Arena id.

```ts
import { Rulings } from 'scryfall-api';

Rulings.byArenaId(67_204).then(result => console.log(result.length)); // 3
```

### `Rulings.byId(id: string): Promise<Ruling[]>;`

Gets the rulings for a single card from its ID.

```ts
import { Rulings } from 'scryfall-api';

Rulings.byId('9ea8179a-d3c9-4cdc-a5b5-68cc73279050').then(result => console.log(result.length)); // 2
```

### `Rulings.byMtgoId(id: number): Promise<Ruling[]>;`

Gets the rulings for a card based on its MTGO(sometimes called "Cat") id.

```ts
import { Rulings } from 'scryfall-api';

Rulings.byMtgoId(48_338).then(result => console.log(result.length)); // 2
```

### `Rulings.byMultiverseId(id: number): Promise<Ruling[]>;`

Gets the rulings for a card based on its multiverse id.

```ts
import { Rulings } from 'scryfall-api';

Rulings.byMultiverseId(369_030).then(result => console.log(result.length)); // 2
```

### `Rulings.bySet(set: string, collectorNumber: string | number): Promise<Ruling[]>;`

Gets the rulings for a card based on its set and collector id.

```ts
import { Rulings } from 'scryfall-api';

Rulings.bySet('dgm', '22').then(result => console.log(result.length)); // 2
```

## Symbology

### `SymbologyApi.all(): Promise<Symbology[]>;`

Gets all [card symbols](https://scryfall.com/docs/api/card-symbols).

```ts
import { SymbologyApi } from 'scryfall-api';

SymbologyApi.all().then(result => console.log(result.length)); // 63
```

### `SymbologyApi.parseMana(shorthand: string): Promise<ManaCost>;`

From the [Scryfall documentation](https://scryfall.com/docs/api/card-symbols/parse-mana):

Parses the given mana cost parameter and returns Scryfall’s interpretation.

The server understands most community shorthand for mana costs(such as `2WW` for `{2}{W}{W}`). Symbols can also be out
of order, lowercase, or have multiple colorless costs(such as `2{g}2` for `{4}{G}`).

```ts
import { SymbologyApi } from 'scryfall-api';

SymbologyApi.parseMana('7wg').then(result => console.log(result.cost)); // {7}{W}{G}
```

## Catalogs

### `Catalogs.cardNames(): Promise<string[]>;`

```ts
import { Catalogs } from 'scryfall-api';

Catalogs.cardNames().then(result => console.log(result.length)); // 18059
```

### `Catalogs.artistNames(): Promise<string[]>;`

```ts
import { Catalogs } from 'scryfall-api';

Catalogs.artistNames().then(result => console.log(result.length)); // 676
```

### `Catalogs.wordBank(): Promise<string[]>;`

```ts
import { Catalogs } from 'scryfall-api';

Catalogs.wordBank().then(result => console.log(result.length)); // 12892
```

### `Catalogs.creatureTypes(): Promise<string[]>;`

```ts
import { Catalogs } from 'scryfall-api';

Catalogs.creatureTypes().then(result => console.log(result.length)); // 242
```

### `Catalogs.planeswalkerTypes(): Promise<string[]>;`

```ts
import { Catalogs } from 'scryfall-api';

Catalogs.planeswalkerTypes().then(result => console.log(result.length)); // 42
```

### `Catalogs.landTypes(): Promise<string[]>;`

```ts
import { Catalogs } from 'scryfall-api';

Catalogs.landTypes().then(result => console.log(result.length)); // 13
```

### `Catalogs.artifactTypes(): Promise<string[]>;`

```ts
import { Catalogs } from 'scryfall-api';

Catalogs.artifactTypes().then(result => console.log(result.length)); // 6
```

### `Catalogs.enchantmentTypes(): Promise<string[]>;`

```ts
import { Catalogs } from 'scryfall-api';

Catalogs.enchantmentTypes().then(result => console.log(result.length)); // 5
```

### `Catalogs.spellTypes(): Promise<string[]>;`

```ts
import { Catalogs } from 'scryfall-api';

Catalogs.spellTypes().then(result => console.log(result.length)); // 2
```

### `Catalogs.powers(): Promise<string[]>;`

```ts
import { Catalogs } from 'scryfall-api';

Catalogs.powers().then(result => console.log(result.length)); // 33
```

### `Catalogs.toughnesses(): Promise<string[]>;`

```ts
import { Catalogs } from 'scryfall-api';

Catalogs.toughnesses().then(result => console.log(result.length)); // 35
```

### `Catalogs.loyalties(): Promise<string[]>;`

```ts
import { Catalogs } from 'scryfall-api';

Catalogs.loyalties().then(result => console.log(result.length)); // 9
```

### `Catalogs.watermarks(): Promise<string[]>;`

```ts
import { Catalogs } from 'scryfall-api';

Catalogs.watermarks().then(result => console.log(result.length)); // 50
```

### `Catalogs.keywordAbilities(): Promise<string[]>;`

```ts
import { Catalogs } from 'scryfall-api';

Catalogs.keywordAbilities().then(result => console.log(result.length)); // 224
```

### `Catalogs.keywordActions(): Promise<string[]>;`

```ts
import { Catalogs } from 'scryfall-api';

Catalogs.keywordActions().then(result => console.log(result.length)); // 80
```

### `Catalogs.abilityWords(): Promise<string[]>;`

```ts
import { Catalogs } from 'scryfall-api';

Catalogs.abilityWords().then(result => console.log(result.length)); // 74
```

### `Catalogs.flavorWords(): Promise<string[]>;`

```ts
import { Catalogs } from 'scryfall-api';

Catalogs.flavorWords().then(result => console.log(result.length)); // 731
```

### `Catalogs.cardTypes(): Promise<string[]>;`

```ts
import { Catalogs } from 'scryfall-api';

Catalogs.cardTypes().then(result => console.log(result.length)); // 19
```

### `Catalogs.supertypes(): Promise<string[]>;`

```ts
import { Catalogs } from 'scryfall-api';

Catalogs.supertypes().then(result => console.log(result.length)); // 7
```

## Bulk Data

- Full documentation [here](https://scryfall.com/docs/api/bulk-data).

These endpoints only return metadata. The library never downloads or decompresses the `.jsonl.gz` files, so
`jsonl_download_uri` is yours to fetch with the HTTP client of your choice.

### `BulkDataApi.all(): Promise<BulkData[]>;`

Gets the metadata of every bulk data file Scryfall publishes.

```ts
import { BulkDataApi } from 'scryfall-api';

BulkDataApi.all().then(result => console.log(result.length)); // 7
```

### `BulkDataApi.byId(id: string): Promise<BulkData | undefined>;`

Gets the metadata of a bulk data file by its Scryfall ID.

```ts
import { BulkDataApi } from 'scryfall-api';

BulkDataApi.byId('27bf3214-1271-490b-bdfe-c0be6c23d02e').then(result => console.log(result?.name)); // Oracle Cards
```

### `BulkDataApi.byType(type: string): Promise<BulkData | undefined>;`

Gets the metadata of a bulk data file by its type, such as `oracle_cards`, `unique_artwork`, `default_cards`,
`all_cards`, `rulings`, `art_tags` or `oracle_tags`.

```ts
import { BulkDataApi } from 'scryfall-api';

BulkDataApi.byType('oracle_cards').then(result => console.log(result?.jsonl_download_uri));
```

## Migrations

- Full documentation [here](https://scryfall.com/docs/api/migrations).

### `Migrations.all(page?: number): Promise<ListResponse<Migration>>;`

Gets one page of migrations. Scryfall serves them 350 at a time, so the page is returned as is, together with its
`has_more` and `next_page` fields, instead of being flattened.

```ts
import { Migrations } from 'scryfall-api';

Migrations.all().then(result => console.log(result.data.length)); // 350
```

### `Migrations.byId(id: string): Promise<Migration | undefined>;`

Gets a migration by its Scryfall ID.

```ts
import { Migrations } from 'scryfall-api';

Migrations.byId('c0793a29-fc56-4af9-b334-ec9b012a9433').then(migration => console.log(migration?.migration_strategy)); // merge
```

## Entrypoints

The package ships two entrypoints with the same API and options:

- `scryfall-api` (default) has no runtime dependencies. It parses JSON with the
  date reviver and trusts the published TypeScript types; a payload that drifts
  from them is cast and reaches your code as-is.
- `scryfall-api/strict` parses every response against a zod schema. Install the
  optional `zod` peer and choose it when you want payload drift to fail loudly:

```bash
npm install --save scryfall-api zod
```

```ts
import StrictScryfallApi from 'scryfall-api/strict';

const api = new StrictScryfallApi();
const card = await api.cards.byId('9ea8179a-d3c9-4cdc-a5b5-68cc73279050');
```

The schemas are **strict objects**: an unknown field — including a field Scryfall
adds to a response later, which is a backwards-compatible server change — fails
the call with a `ZodError`, and a missing required field fails it too. If that is
not what you want, use the default entrypoint. Both entrypoints export the same
response types, `ScryfallApiOptions` and error classes. Only the default
entrypoint exports the legacy named clients (`Cards`, `Sets`, `Rulings`,
`SymbologyApi`, `Catalogs`, `BulkDataApi`, `Migrations`) and the fetcher helpers
(`ScryfallFetcher`, `UserAgent`, `MagicPageResult`) at runtime; the strict
entrypoint exports only the default `StrictScryfallApi` class besides those
types and errors.

On the default entrypoint, the default export is the `ScryfallApi` class, whose
namespaces are `cards`, `sets`, `rulings`, `symbology`, `catalogs`, `bulkData`
and `migrations`; on `scryfall-api/strict` the default export is
`StrictScryfallApi` with the same namespaces. The named exports `Cards`, `Sets`,
`Rulings`, `SymbologyApi`, `Catalogs`, `BulkDataApi` and `Migrations` keep
working on top of a shared default client for backwards compatibility.

## MCP server

The `scryfall-api-mcp` binary exposes every public API method over MCP stdio.
It is built on the optional `@modelcontextprotocol/server` and `zod` peers; see
the README for the `npx` configuration.

The card lookup, collection, random and search tools return a compact card
summary by default (`id`, `oracle_id`, `name`, `set`, `set_name`,
`collector_number`, `rarity`, `cmc`, `mana_cost`, `colors`, `color_identity`,
`type_line`, `oracle_text`, `power`, `toughness`, `loyalty`, `image_status` and
`released_at`) and accept `detail: "full"` or a top-level `fields` list for the
raw payload (`detail: "full"` takes precedence over `fields`).
`autocomplete_card_name` returns the name strings. `search_cards` returns one
page by default; `limit` (1–175) caps how many cards are returned from the
starting page. `get_card_manifest` returns the first 20 entries of a manifest
page unless `limit` is given (max 100). Catalog tools return at most 100 values
by default (raise it with `limit` up to 1000) and accept a case-insensitive
`filter`.

Card tools:

| Tool | Library method |
|---|---|
| `get_card_by_id` | `cards.byId` |
| `get_card_by_arena_id` | `cards.byArenaId` |
| `get_card_by_cardmarket_id` | `cards.byCardmarketId` |
| `get_card_by_mtgo_id` | `cards.byMtgoId` |
| `get_card_by_multiverse_id` | `cards.byMultiverseId` |
| `get_card_by_tcgplayer_id` | `cards.byTcgPlayerId` |
| `get_card_by_name` | `cards.byName` |
| `get_card_by_set` | `cards.bySet` |
| `get_cards_collection` | `cards.collection` |
| `get_card_manifest` | `cards.manifest` |
| `get_random_card` | `cards.random` |
| `search_cards` | `cards.search` |
| `autocomplete_card_name` | `cards.autoCompleteName` |

Set and ruling tools:

| Tool | Library method |
|---|---|
| `list_sets` | `sets.all` |
| `get_set_by_code` | `sets.byCode` |
| `get_set_by_id` | `sets.byId` |
| `get_set_by_tcgplayer_id` | `sets.byTcgPlayerId` |
| `get_rulings_by_card_id` | `rulings.byId` |
| `get_rulings_by_arena_id` | `rulings.byArenaId` |
| `get_rulings_by_mtgo_id` | `rulings.byMtgoId` |
| `get_rulings_by_multiverse_id` | `rulings.byMultiverseId` |
| `get_rulings_by_set` | `rulings.bySet` |

Symbology, bulk data and migration tools:

| Tool | Library method |
|---|---|
| `list_symbology` | `symbology.all` |
| `parse_mana_cost` | `symbology.parseMana` |
| `list_bulk_data` | `bulkData.all` |
| `get_bulk_data_by_id` | `bulkData.byId` |
| `get_bulk_data_by_type` | `bulkData.byType` |
| `list_migrations` | `migrations.all` |
| `get_migration_by_id` | `migrations.byId` |

Catalog tools:

| Tool | Library method |
|---|---|
| `list_ability_words` | `catalogs.abilityWords` |
| `list_artifact_types` | `catalogs.artifactTypes` |
| `list_artist_names` | `catalogs.artistNames` |
| `list_card_names` | `catalogs.cardNames` |
| `list_card_types` | `catalogs.cardTypes` |
| `list_creature_types` | `catalogs.creatureTypes` |
| `list_enchantment_types` | `catalogs.enchantmentTypes` |
| `list_flavor_words` | `catalogs.flavorWords` |
| `list_keyword_abilities` | `catalogs.keywordAbilities` |
| `list_keyword_actions` | `catalogs.keywordActions` |
| `list_land_types` | `catalogs.landTypes` |
| `list_loyalties` | `catalogs.loyalties` |
| `list_planeswalker_types` | `catalogs.planeswalkerTypes` |
| `list_powers` | `catalogs.powers` |
| `list_spell_types` | `catalogs.spellTypes` |
| `list_supertypes` | `catalogs.supertypes` |
| `list_toughnesses` | `catalogs.toughnesses` |
| `list_watermarks` | `catalogs.watermarks` |
| `list_word_bank` | `catalogs.wordBank` |

## Configuration

### Instance options

```ts
import ScryfallApi from 'scryfall-api';

const api = new ScryfallApi({
  fetcher: myFetch, // base transport, defaults to the global fetch
  maxRequestsPerSecond: 10, // global budget per instance (default 10)
  userAgent: 'MyApp/1.2.3 (+https://example.com)',
});
```

- `fetcher` — base transport used for every request; defaults to the global
  `fetch`. The `cards/named`, `cards/random`, `cards/search` and
  `cards/collection` endpoints keep their own 2/s bucket, and `cards/manifest`
  its 10/min bucket, on top of the global budget.
- `userAgent` — takes precedence over the process-wide `UserAgent.set()` value.
- `maxRequestsPerSecond` — global request budget per instance (default 10).
- `now` and `sleep` — clock hooks for the rate limiter, useful in tests.

Two `ScryfallApi` instances do not share budgets. The legacy named exports share
one default client, so they keep sharing one global budget. `ScryfallFetcher` and
`UserAgent` remain exported from the default entrypoint.

### User-Agent

Scryfall requires every request to identify the application that makes it. The library sends
`scryfall-api/<version>` by default, together with `Accept: application/json`, so requests are valid out of the box.
If you ship an application on top of this library, identify it with your own value:

```ts
import { UserAgent } from 'scryfall-api';

UserAgent.set('MyApp/1.2.3 (+https://example.com)');
```

`UserAgent.set` applies to every request made afterwards, including the named
singleton exports (`Cards`, `Sets`, `Rulings`, `SymbologyApi`, `Catalogs`,
`BulkDataApi` and `Migrations`) and any `ScryfallApi` instance created without an
explicit `userAgent` option.

When you build your own fetcher with `ScryfallFetcher.create`, you can also set the value per instance. The instance option
takes precedence over the global one:

```ts
import { ScryfallFetcher } from 'scryfall-api';

const fetcher = ScryfallFetcher.create({ userAgent: 'MyApp/1.2.3 (+https://example.com)' });

const card = await fetcher('cards/9ea8179a-d3c9-4cdc-a5b5-68cc73279050');
```
