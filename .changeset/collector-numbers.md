---
"scryfall-api": minor
---

Accept non-numeric collector numbers in `Cards.bySet`. Scryfall uses collector numbers with letters, such as `ARB-1`, so the second argument now accepts `string | number` instead of only `number`.
