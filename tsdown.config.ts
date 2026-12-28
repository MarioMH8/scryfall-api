import { readFileSync } from 'node:fs';

import { defineConfig } from 'tsdown';

const packageJson = JSON.parse(readFileSync(new URL('package.json', import.meta.url), 'utf8')) as {
	version: string;
};

/*
 * Two independent builds on purpose: a shared chunk would drag the zod schema
 * declarations into the declaration file of the entrypoint that has no zod.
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
]);
