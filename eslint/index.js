// @ts-check
import { designScale } from './design-scale.js';

/** Sprinkles' ESLint plugin, published as `@webf/sprinkles/eslint`. */
export default {
  meta: { name: '@webf/sprinkles/eslint' },
  rules: { 'design-scale': designScale },
};
