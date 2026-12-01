import type { ESLint } from 'eslint';

/**
 * Sprinkles' ESLint plugin. Its `design-scale` rule keeps class names on the
 * design scale:
 *
 * ```js
 * import sprinkles from '@webf/sprinkles/eslint';
 *
 * export default [
 *   {
 *     files: ['src/**\/*.{ts,tsx,astro}'],
 *     plugins: { sprinkles },
 *     rules: { 'sprinkles/design-scale': 'error' },
 *   },
 * ];
 * ```
 */
declare const sprinkles: ESLint.Plugin;
export default sprinkles;
