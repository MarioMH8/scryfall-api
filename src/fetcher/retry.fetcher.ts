import { ScryfallError } from '../error';
import UnknownScryfallError from '../error/unknown.error';
import type { FetcherType } from './fetcher.type';

interface RetryOptions {
	canRetry?: (object: object) => boolean | Promise<boolean>;
	maxAttempts?: number;
}

class RetryFetcher {
	static create<TFetcher extends FetcherType>(
		fetcher: TFetcher = fetch as TFetcher,
		options: RetryOptions = {}
	): TFetcher {
		const maxAttempts = options.maxAttempts ?? 3;
		const retryPredicate = options.canRetry ?? ((object: object) => this.defaultCanRetry(object));

		return async function retryFetcher(...arguments_): Promise<Response> {
			// The attempt budget belongs to a single request, not to the fetcher instance
			for (let attempt = 1; ; attempt++) {
				// eslint-disable-next-line no-await-in-loop
				const response = await fetcher(...arguments_);

				if (response.ok) {
					return response;
				}

				// eslint-disable-next-line no-await-in-loop
				const object = (await response.json()) as object;

				if (attempt >= maxAttempts || !retryPredicate(object)) {
					throw RetryFetcher.toScryfallError(object, response);
				}
			}
		} as TFetcher;
	}

	private static defaultCanRetry(object: object): boolean {
		const status = 'status' in object ? Number(object.status) : undefined;
		if (status && status >= 500) {
			return true;
		}
		const code = 'code' in object && typeof object.code === 'string' ? object.code : undefined;

		return code !== 'not_found' && code !== 'bad_request';
	}

	private static toScryfallError(object: object, response: Response): Error {
		const code = 'code' in object && typeof object.code === 'string' ? object.code : undefined;
		const status = 'status' in object ? Number(object.status) : undefined;
		const details = 'details' in object && typeof object.details === 'string' ? object.details : undefined;
		const type = 'type' in object && typeof object.type === 'string' ? object.type : undefined;
		const warnings =
			'warnings' in object && Array.isArray(object.warnings) ? (object.warnings as string[]) : undefined;

		if (code && details && status) {
			return new ScryfallError(code, details, status, type, warnings);
		}

		return new UnknownScryfallError(`Request failed with status ${response.status.toFixed(0)}`);
	}
}

export default RetryFetcher;
