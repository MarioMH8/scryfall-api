---
'scryfall-api': major
---

Add an instantiable `ScryfallApi` that takes an injected transport (`fetcher`), per-instance rate-limit budgets and User-Agent options, and route every endpoint through a typed response reader. The existing named exports (`Cards`, `Sets`, `Rulings`, `SymbologyApi`, `Catalogs`, `BulkDataApi`, `Migrations`) keep working on the shared default instance. Prepare the contract map and reader seam used by the upcoming `scryfall-api/strict` entrypoint.