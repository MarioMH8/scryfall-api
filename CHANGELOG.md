# scryfall-api

## 7.0.0

### Major Changes

- 2d5d0fb: Type `arena_id` as a number and make `preview` optional. `arena_id` was typed as a string, but Scryfall returns a number (`GET /cards/arena/67330` returns `67330`). `preview` was required in `CardPrint`, but real cards do not include the key, so the object is now optional and its members are nullable too. Both changes break compilation for consumers, but they match the API response and do not change runtime behaviour.

### Minor Changes

- a94577d: Add the bulk data and migration endpoints. `BulkDataApi.all()`, `BulkDataApi.byId()` and `BulkDataApi.byType()` return the metadata of the bulk data files, and `Migrations.all()` and `Migrations.byId()` return the migrations Scryfall publishes. Only metadata is returned: the `.jsonl.gz` files are never downloaded or decompressed, so `jsonl_download_uri` is left to the consumer.
- 9b02f5d: Add `Cards.byCardmarketId(id)`, which wraps `GET /cards/cardmarket/:id` and returns the card with the given Cardmarket ID (`idProduct`).
- 319ffe3: Add `Cards.manifest()` for the `/cards/manifest` endpoint. The endpoint returns a lightweight index of every print
  (15,000 entries per page) and allows 10 requests per minute, so the method uses its own rate-limited fetcher. Its
  entries are typed as the new `ManifestEntry` type, not as `Card`: they only carry `id`, `oracle_id`, `name`,
  `set_code`, `collector_number`, `lang`, `created_at`, `data_updated_at` and `image_updated_at`.
- 3f8a4e0: Accept non-numeric collector numbers in `Cards.bySet`. Scryfall uses collector numbers with letters, such as `ARB-1`, so the second argument now accepts `string | number` instead of only `number`.
- 0ec5759: Add the card fields and enum values the API already returns: `image_updated_at`, `resource_id`, `eur_etched`, the `dw`, `qya` and `tlh` languages, the `front_card` and `prepare` layouts, the `yellow` border color, the `dark`, `enchantment` and `spree` frame effects, the `astral` and `sega` games, the `eternal` set type, the `C` color and the `competitivebrawl` and `tlr` legalities. `explorer` is removed from `Legalities` because Scryfall no longer returns it.
- 64c39af: Send a configurable `User-Agent` with every request. The library now identifies itself as `scryfall-api/<version>` instead of the runtime default, and `setUserAgent` or the `userAgent` option of `createFetcher` let applications identify themselves as Scryfall requires.
- 08d8a28: Remove `csv` from `CardSearchFormat`. The fetcher always parses the response body as JSON, so `format: 'csv'` compiled but failed at runtime with a `SyntaxError`; the type now only accepts `json`, the only format the library supports. This corrects an unsupported value rather than adding a feature.
- 6cee8a0: Add the catalog endpoints the API already serves: `keywordAbilities`, `keywordActions`, `abilityWords`, `flavorWords`, `cardTypes` and `supertypes`.

### Patch Changes

- ce7988a: Retry each request with its own attempt budget. The retry counter was shared by the whole fetcher instance, so after three calls the fetcher stopped retrying and every later failure was raised immediately.

## 6.0.0

### Major Changes

- 2d5d0fb: Type `arena_id` as a number and make `preview` optional. `arena_id` was typed as a string, but Scryfall returns a number (`GET /cards/arena/67330` returns `67330`). `preview` was required in `CardPrint`, but real cards do not include the key, so the object is now optional and its members are nullable too. Both changes break compilation for consumers, but they match the API response and do not change runtime behaviour.

### Minor Changes

- a94577d: Add the bulk data and migration endpoints. `BulkDataApi.all()`, `BulkDataApi.byId()` and `BulkDataApi.byType()` return the metadata of the bulk data files, and `Migrations.all()` and `Migrations.byId()` return the migrations Scryfall publishes. Only metadata is returned: the `.jsonl.gz` files are never downloaded or decompressed, so `jsonl_download_uri` is left to the consumer.
- 9b02f5d: Add `Cards.byCardmarketId(id)`, which wraps `GET /cards/cardmarket/:id` and returns the card with the given Cardmarket ID (`idProduct`).
- 319ffe3: Add `Cards.manifest()` for the `/cards/manifest` endpoint. The endpoint returns a lightweight index of every print
  (15,000 entries per page) and allows 10 requests per minute, so the method uses its own rate-limited fetcher. Its
  entries are typed as the new `ManifestEntry` type, not as `Card`: they only carry `id`, `oracle_id`, `name`,
  `set_code`, `collector_number`, `lang`, `created_at`, `data_updated_at` and `image_updated_at`.
- 3f8a4e0: Accept non-numeric collector numbers in `Cards.bySet`. Scryfall uses collector numbers with letters, such as `ARB-1`, so the second argument now accepts `string | number` instead of only `number`.
- 0ec5759: Add the card fields and enum values the API already returns: `image_updated_at`, `resource_id`, `eur_etched`, the `dw`, `qya` and `tlh` languages, the `front_card` and `prepare` layouts, the `yellow` border color, the `dark`, `enchantment` and `spree` frame effects, the `astral` and `sega` games, the `eternal` set type, the `C` color and the `competitivebrawl` and `tlr` legalities. `explorer` is removed from `Legalities` because Scryfall no longer returns it.
- 64c39af: Send a configurable `User-Agent` with every request. The library now identifies itself as `scryfall-api/<version>` instead of the runtime default, and `setUserAgent` or the `userAgent` option of `createFetcher` let applications identify themselves as Scryfall requires.
- 08d8a28: Remove `csv` from `CardSearchFormat`. The fetcher always parses the response body as JSON, so `format: 'csv'` compiled but failed at runtime with a `SyntaxError`; the type now only accepts `json`, the only format the library supports. This corrects an unsupported value rather than adding a feature.
- 6cee8a0: Add the catalog endpoints the API already serves: `keywordAbilities`, `keywordActions`, `abilityWords`, `flavorWords`, `cardTypes` and `supertypes`.

### Patch Changes

- ce7988a: Retry each request with its own attempt budget. The retry counter was shared by the whole fetcher instance, so after three calls the fetcher stopped retrying and every later failure was raised immediately.

## 5.0.1

### Patch Changes

- 9205574: Fix the `exports` map so importers resolve the runtime entry point instead of the type declarations. `import { Cards } from 'scryfall-api'` works again with Bun, Rollup, Deno and any resolver that honours `exports`.

## 5.0.0

### Major Changes

- 5dab143: Migrate to tsdown and drop CJS compatibility
- 37112d1: Add WebP `image_uris` keys and deprecate the legacy JPEG ones

  Scryfall now serves `thumb`, `grid`, `display`, `crop`, `art` and `jpeg` image variants. The `small`, `normal`, `large`, `border_crop` and `art_crop` keys are deprecated: `small`, `large`, `border_crop` and `art_crop` will be removed on 2027-01-01, and `normal` is replaced by `grid` (WebP) or `jpeg` (JPEG).

  Since the new keys are required members of the public `ImageUris` interface, this is a breaking change.

### Minor Changes

- d5413de: Respect Scryfall's per-endpoint rate limits

  `Cards.byName`, `Cards.random`, `Cards.collection` and `Cards.search` (including pagination) are now limited to 2 requests per second each, as required by the Scryfall API. Every request still counts against the global 10 requests per second limit.

## 4.0.5

### Patch Changes

- 5d05667: Added `cmc` to `Symbology` type

## 4.0.4

### Patch Changes

- e07a453: Add game_changer to gameplay types

## 4.0.3

### Patch Changes

- 4d20732: Fix `canRetry` in `retryFetcher`

## 4.0.2

### Patch Changes

- Export Card types

## 4.0.1

### Patch Changes

- 5e10aad: Fix `package.json` `exports` field

## 4.0.0

### Major Changes

- 7fe3118: Remove `axios` dependency in favor of `fetch`

### Minor Changes

- e42e562: Update Card schema

### Patch Changes

- bcdcadd: Fix `Cards.random()` return type
- e049bb4: Fix build
- 55a1249: Include `main` field to the `package.json` so `scryfall-api` can be used without ESModules

## 4.0.0-beta.2

### Patch Changes

- 3d05a64: Fix `Cards.random()` return type

## 4.0.0-beta.1

### Patch Changes

- e049bb4: Fix build

## 4.0.0-beta.0

### Major Changes

- 7fe3118: Remove `axios` dependency in favor of `fetch`

### Minor Changes

- e42e562: Update Card schema

## 3.2.5

### Patch Changes

- 03b96ea: Fix cjs export file

## 3.2.4

### Patch Changes

- 6ef3fa9: Added `alchemy` and `arsenal` SetType

## 3.2.3

### Patch Changes

- 14f391a: Fix TypeScript definitions

## 3.2.1

### Patch Changes

- 78fd3d5: Add support for axios v1

## 3.2.0

### Minor Changes

- 2a4d89a: Update Layouts to match the latest Scryfall API version

## 3.1.0

### Minor Changes

- a8a8a42: Removed Misc

## 3.0.3

### Patch Changes

- df334fd: Updated dependencies

## 3.0.2

### Patch Changes

- 01f4705: Fixed typescript definitions

## 3.0.1

### Patch Changes

- 30beaf5: Fixed readme in npm.js

## 3.0.0

### Major Changes

- 91baaf8: Migrated repository to GitHub.
