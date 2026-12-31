---
'scryfall-api': major
---

Move the standalone fetcher helpers to static class methods: `ScryfallFetcher.create()` replaces `createFetcher()`, and `UserAgent.get()` / `UserAgent.set()` replace the user-agent functions. All non-test source helpers now live on their owning class.
