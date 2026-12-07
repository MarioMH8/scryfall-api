import { readFileSync } from 'node:fs';

import { defineConfig } from 'tsdown';

const packageJson = JSON.parse(readFileSync(new URL('package.json', import.meta.url), 'utf8')) as {
	version: string;
};

export default defineConfig([
	{
		define: { __VERSION__: JSON.stringify(packageJson.version) },
		dts: true,
		entry: ['./src/scryfall-api.ts'],
		format: ['esm'],
		minify: false,
		sourcemap: false,
	},
]);
