// @ts-check
import tsParser from '@typescript-eslint/parser';
import tailwindcss from 'eslint-plugin-tailwindcss';
import { defineConfig } from 'eslint/config';

import sprinkles from './eslint/index.js';

export default defineConfig([
  { ignores: ['dist/**', 'dist-site/**', 'node_modules/**', 'site/**'] },
  {
    files: ['lib/**/*.{ts,tsx}'],
    languageOptions: {
      parser: tsParser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { tailwindcss, sprinkles },
    settings: {
      tailwindcss:
        /** @type {import('eslint-plugin-tailwindcss').PluginSettings} */
        ({ cssConfigPath: './lib/style.css' }),
    },
    rules: {
      'tailwindcss/no-arbitrary-value': 'error',
      'tailwindcss/no-contradicting-classname': 'error',
      // Class names stay on the design scale (eslint/design-scale.js).
      'sprinkles/design-scale': 'error',
    },
  },
]);
