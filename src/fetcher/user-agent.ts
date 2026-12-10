import version from './version';

const defaultUserAgent = `scryfall-api/${version}`;

// The current User-Agent is process-wide state, shared by every fetcher
const state = { userAgent: defaultUserAgent };

const getUserAgent = (): string => state.userAgent;

const setUserAgent = (value: string): void => {
	state.userAgent = value;
};

export { defaultUserAgent, getUserAgent, setUserAgent };
