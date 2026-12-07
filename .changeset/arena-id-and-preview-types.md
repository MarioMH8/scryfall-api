---
"scryfall-api": major
---

Type `arena_id` as a number and make `preview` optional. `arena_id` was typed as a string, but Scryfall returns a number (`GET /cards/arena/67330` returns `67330`). `preview` was required in `CardPrint`, but real cards do not include the key, so the object is now optional and its members are nullable too. Both changes break compilation for consumers, but they match the API response and do not change runtime behaviour.
