---
'scryfall-api': minor
---

Add `scryfall-api/strict`, an entrypoint that parses every response with a zod schema and rejects unknown fields. `zod` is an optional peer dependency; the default entrypoint keeps zero runtime dependencies.
