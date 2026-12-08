---
"scryfall-api": minor
---

Add the bulk data and migration endpoints. `BulkDataApi.all()`, `BulkDataApi.byId()` and `BulkDataApi.byType()` return the metadata of the bulk data files, and `Migrations.all()` and `Migrations.byId()` return the migrations Scryfall publishes. Only metadata is returned: the `.jsonl.gz` files are never downloaded or decompressed, so `jsonl_download_uri` is left to the consumer.
