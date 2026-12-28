import { ScryfallFetcherBuckets } from '../fetcher/fetcher.buckets';
import JsonReader from './json.reader';

/*
 * The default entrypoint's named singletons share this reader, so they keep
 * sharing one global rate-limit budget, exactly like the module-scoped fetchers
 * they replace. Instances created with `new ScryfallApi()` build their own.
 */
const defaultReader = new JsonReader(ScryfallFetcherBuckets.create());

export default defaultReader;
