---
"scryfall-api": minor
---

Add `Cards.manifest()` for the `/cards/manifest` endpoint. The endpoint returns a lightweight index of every print
(15,000 entries per page) and allows 10 requests per minute, so the method uses its own rate-limited fetcher. Its
entries are typed as the new `ManifestEntry` type, not as `Card`: they only carry `id`, `oracle_id`, `name`,
`set_code`, `collector_number`, `lang`, `created_at`, `data_updated_at` and `image_updated_at`.
