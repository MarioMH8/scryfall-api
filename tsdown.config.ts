import { readFileSync } from 'node:fs';

import { defineConfig } from 'tsdown';

const packageJson = JSON.parse(readFileSync(new URL('package.json', import.meta.url), 'utf8')) as {
	version: string;
};

/*
 * Three independent builds on purpose: a shared chunk would drag the zod schema
 * declarations into the declaration file of the entrypoint that has no zod, and
 * the MCP binary must stay out of every library entrypoint.
 */
export default defineConfig([
	{
		define: { __VERSION__: JSON.stringify(packageJson.version) },
		dts: true,
		entry: ['./src/scryfall-api.ts'],
		format: ['esm'],
		minify: false,
		sourcemap: false,
	},
	{
		define: { __VERSION__: JSON.stringify(packageJson.version) },
		dts: true,
		entry: ['./src/scryfall-api.strict.ts'],
		format: ['esm'],
		minify: false,
		sourcemap: false,
	},
	{
		dts: false,
		entry: { mcp: './mcp/cli.ts' },
		format: ['esm'],
		minify: false,
		sourcemap: false,
	},
]);
