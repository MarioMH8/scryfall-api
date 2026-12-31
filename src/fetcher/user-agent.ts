import version from './version';

const defaultUserAgent = `scryfall-api/${version}`;

// The current User-Agent is process-wide state, shared by every fetcher
class UserAgent {
	private static current = defaultUserAgent;

	static get(): string {
		return this.current;
	}

	static set(value: string): void {
		this.current = value;
	}
}

export { defaultUserAgent, UserAgent };
export default UserAgent;
