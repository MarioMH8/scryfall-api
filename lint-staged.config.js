/**
 * @filename: lint-staged.config.js
 * @type {import('lint-staged').Configuration}
 */
/*
 * Tests are not run from the commit path. `bun run test` is offline; the live
 * suite under e2e/ is opt-in with `bun run test:e2e` because it spends the
 * Scryfall API budget and can end in a 429.
 */
const config = {
	'*': 'bun run lint:fix',
};

export default config;
