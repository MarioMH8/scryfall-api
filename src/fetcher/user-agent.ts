import version from './version';

const defaultUserAgent = `scryfall-api/${version}`;

let userAgent = defaultUserAgent;

const getUserAgent = (): string => userAgent;

const setUserAgent = (value: string): void => {
	// The current User-Agent is process-wide state, shared by every fetcher
	// eslint-disable-next-line unicorn/no-top-level-assignment-in-function
	userAgent = value;
};

export { defaultUserAgent, getUserAgent, setUserAgent };
