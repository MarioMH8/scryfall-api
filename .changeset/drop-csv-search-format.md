---
"scryfall-api": minor
---

Remove `csv` from `CardSearchFormat`. The fetcher always parses the response body as JSON, so `format: 'csv'` compiled but failed at runtime with a `SyntaxError`; the type now only accepts `json`, the only format the library supports. This corrects an unsupported value rather than adding a feature.
