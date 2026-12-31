![banner.png](.idea%2Fbanner.png)

<h1 align="center">
  scryfall-api
</h1>

<p align="center">
  A Javascript library for <a href='https://scryfall.com/docs/api' target='_blank'>scryfall.com</a> written in Typescript.
</p>

<p align="center">
    <a href="https://www.npmjs.com/package/scryfall-api" rel="nofollow">
        <img src="https://img.shields.io/npm/v/scryfall-api?style=flat-square" alt="npm" style="max-width: 100%;">
    </a>
    <a href="https://github.com/MarioMH8/scryfall-api">
        <img src="https://img.shields.io/github/issues/mariomh8/scryfall-api?style=flat-square" alt="GitHub issues" style="max-width: 100%;">
    </a>
</p>

## Table of Contents

- [Installation](#installation)
- [Documentation](#documentation)
- [MCP server](#mcp-server)
- [Contributing](#contributing)

## Installation

```bash
npm install --save scryfall-api
```

**Using bun**

```bash
bun add scryfall-api
```

The default entrypoint has no runtime dependencies. To validate every response against
the published types, install the optional `zod` peer and import
`scryfall-api/strict`:

```bash
npm install --save scryfall-api zod
```

```typescript
import StrictScryfallApi from 'scryfall-api/strict';

const api = new StrictScryfallApi();
```

Both entrypoints expose the same instance API and constructor options; the
strict entrypoint exports only the default `StrictScryfallApi` class (plus the
types and error classes), while the default entrypoint also exports the legacy
named clients and fetcher classes (`ScryfallFetcher`, `UserAgent`). See [Entrypoints](./DOCUMENTATION.md#entrypoints).
The strict entrypoint rejects unknown fields in a response, so a field Scryfall
adds later fails the call; use the default entrypoint if you do not want that.

## Documentation

The library is ESM-only. Every example below imports it as an ES module.

```ts
import ScryfallApi from 'scryfall-api';

const api = new ScryfallApi();

api.cards.byName('Black Lotus').then(console.log);
```

The constructor takes an optional options object with the base transport and
per-instance settings (`fetcher`, `userAgent`, `maxRequestsPerSecond`, `now`,
`sleep`); see [Configuration](./DOCUMENTATION.md#configuration).

**If you only need Cards**

The named exports still work on a shared default client:

```ts
import { Cards } from 'scryfall-api';

Cards.byName('Black Lotus').then(console.log);
```

Link to [full documentation.](./DOCUMENTATION.md)

## MCP server

The package also ships the `scryfall-api-mcp` binary, an MCP server over stdio
built on the optional `@modelcontextprotocol/server` and `zod` peers. Both
packages are optional peers so library consumers do not pay for the MCP SDK:

```json
{
  "command": "npx",
  "args": [
    "-y",
    "-p",
    "scryfall-api",
    "-p",
    "@modelcontextprotocol/server",
    "-p",
    "zod",
    "scryfall-api-mcp"
  ]
}
```

Every public API method has a tool. Card lookup, collection, random and search
tools return compact summaries by default and accept `detail: "full"` or a
top-level `fields` list for the raw payload; `autocomplete_card_name` returns
the name strings and `get_card_manifest` returns manifest entries. See the
[MCP server](./DOCUMENTATION.md#mcp-server) section for the tool table and
limits.

## Contributing

This project uses [Bun](https://bun.sh) as a runtime, test runner and bundler.

Thanks for wanting to help out! Here's the setup you'll have to do:

Clone the project

```bash
git clone https://github.com/MarioMH8/scryfall-api.git
```

Go to the project directory

```bash
cd scryfall-api
```

Install dependencies

```bash
bun install
```

Compile the project

```bash
bun run build
```

You can read the full [contribution](./CONTRIBUTING.md) guidelines.

## MIT License

[Copyright 2021-2026 MarioMH](./LICENSE)
