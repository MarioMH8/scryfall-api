---
"scryfall-api": patch
---

Retry each request with its own attempt budget. The retry counter was shared by the whole fetcher instance, so after three calls the fetcher stopped retrying and every later failure was raised immediately.
