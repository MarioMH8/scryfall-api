// eslint-disable-next-line no-underscore-dangle
declare const __VERSION__: string;

/*
 * __VERSION__ is injected by the build; it does not exist when running the sources or the tests,
 * so the typeof guard is required and cannot be replaced by a direct comparison
 */
/* eslint-disable unicorn/no-typeof-undefined */
const version = typeof __VERSION__ === 'undefined' ? 'dev' : __VERSION__;
/* eslint-enable unicorn/no-typeof-undefined */

export default version;
