import type { FetcherType } from './fetcher.type';

interface DebounceFetcherOptions {
	maxRequestsPerSecond: number;
	now?: (() => number) | undefined;
	sleep?: ((milliseconds: number) => Promise<void>) | undefined;
}

class DebounceFetcher {
	static create<TFetcher extends FetcherType>(
		fetcher: TFetcher,
		{ maxRequestsPerSecond, now, sleep }: DebounceFetcherOptions
	): TFetcher {
		const interval = 1000 / maxRequestsPerSecond;
		const clock = now ?? (() => Date.now());
		const wait = sleep ?? ((milliseconds: number) => this.wait(milliseconds));

		// The debounce state belongs to this fetcher instance, so each endpoint gets its own rate limit
		let lastRequestAt = -Infinity;

		return async function debounceFetcher(...arguments_): Promise<Response> {
			for (;;) {
				const currentTime = clock();
				const timeUntilNextRequest = lastRequestAt + interval - currentTime;
				if (timeUntilNextRequest <= 0) {
					lastRequestAt = currentTime;
					break;
				}

				// eslint-disable-next-line no-await-in-loop
				await wait(timeUntilNextRequest);
			}

			return fetcher(...arguments_);
		} as TFetcher;
	}

	private static async wait(milliseconds: number): Promise<void> {
		await new Promise(resolve => {
			setTimeout(resolve, milliseconds);
		});
	}
}

export default DebounceFetcher;
