/**
 * @filename: lint-staged.config.js
 * @type {import('lint-staged').Configuration}
 */
/*
 * Tests are not run from the commit path: every test in this repository talks to
 * api.scryfall.com, so one commit spends a large part of the API budget and ends
 * in a 429. Run them with `bun run test`.
 */
const config = {
	'*': 'bun run lint:fix',
};

export default config;
