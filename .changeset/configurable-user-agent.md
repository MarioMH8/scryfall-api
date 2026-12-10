---
"scryfall-api": minor
---

Send a configurable `User-Agent` with every request. The library now identifies itself as `scryfall-api/<version>` instead of the runtime default, and `setUserAgent` or the `userAgent` option of `createFetcher` let applications identify themselves as Scryfall requires.
