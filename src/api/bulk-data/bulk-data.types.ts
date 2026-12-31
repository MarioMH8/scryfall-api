export interface BulkData {
	compressed_size: number;
	description: string;
	id: string;
	jsonl_download_uri: string;
	name: string;
	object: 'bulk_data';
	type: string;
	/*
	 * ISO 8601 timestamp with date, time and timezone, for example `2026-12-07T22:02:02.846+00:00`.
	 * The fetcher only turns `YYYY-MM-DD` strings into `Date`, so this value stays a string.
	 */
	updated_at: string;
	uri: string;
}
