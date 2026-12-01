// @ts-check
import { describe, it } from 'node:test';

import tsParser from '@typescript-eslint/parser';
import { RuleTester } from 'eslint';

import { designScale } from './design-scale.js';

RuleTester.describe = describe;
RuleTester.it = it;
RuleTester.itOnly = it.only;

const tester = new RuleTester({
  languageOptions: {
    parser: tsParser,
    parserOptions: { ecmaFeatures: { jsx: true } },
  },
});

const Arbitrary = 'arbitrary value or variable shorthand; use a token utility';
const Fractional = 'fractional spacing; use the 4 px grid';
const Palette = 'palette primitive; use a semantic or categorical token';
const Radius = 'deprecated px radius step; use Tailwind’s radius scale';

/**
 * A fixture that reports `token` once, with `message`.
 * @param {string} name @param {string} code @param {string} token @param {string} message
 */
function invalid(name, code, token, message) {
  return {
    name,
    code,
    filename: 'fixture.tsx',
    errors: [{ message: `'${token}': ${message}` }],
  };
}

/** @param {string} name @param {string} code */
function valid(name, code) {
  return { name, code, filename: 'fixture.tsx' };
}

tester.run('design-scale', designScale, {
  valid: [
    valid(
      'tokens on the scale',
      `const c = 'p-2 gap-x-4 rounded-2xl text-accent bg-surface';`
    ),
    valid(
      'variants and the important modifier on the scale',
      `<div class='2xl:px-5 hover:p-4! !m-2 data-highlighted:bg-accent' />`
    ),
    valid(
      'opacity on a semantic token',
      `<div class='bg-accent/50 text-foreground' />`
    ),
    valid(
      'attributes that hold no class names',
      `<Hero imageAlt='gap-2.5' data-note='text-[15px]' />`
    ),
    valid('prose', `const s = 'Step 2.5 of 3 (about a minute)';`),
  ],
  invalid: [
    // Cases the copy inlined in eslint.config.mjs missed.
    invalid(
      'a variant starting with a digit',
      `<div class='2xl:px-19.5' />`,
      '2xl:px-19.5',
      Fractional
    ),
    invalid(
      'the v4 trailing important modifier',
      `<div class='p-2.5!' />`,
      'p-2.5!',
      Fractional
    ),
    invalid(
      "Astro's class:list",
      `<div class:list={['gap-2.5', on && 'p-4']} />`,
      'gap-2.5',
      Fractional
    ),
    invalid(
      'a class-name prop',
      `<Hero imageClass='rounded-15' />`,
      'rounded-15',
      Radius
    ),
    invalid(
      'fractional leading',
      `const c = 'leading-6.5';`,
      'leading-6.5',
      Fractional
    ),

    // Cases the rule already caught.
    invalid(
      'an arbitrary value in a cva table',
      `const button = cva('px-4', { variants: { size: { s: 'text-[15px]' } } });`,
      'text-[15px]',
      Arbitrary
    ),
    invalid(
      'a variable shorthand',
      `<div class='w-(--x)' />`,
      'w-(--x)',
      Arbitrary
    ),
    invalid(
      'fractional spacing in a constant map',
      `const Sizes = { s: 'gap-2.5', m: 'gap-3' };`,
      'gap-2.5',
      Fractional
    ),
    invalid(
      'negative spacing behind stacked variants in a template',
      'const c = `md:hover:-mt-2.5 ${extra}`;',
      'md:hover:-mt-2.5',
      Fractional
    ),
    invalid(
      'the v3 leading important modifier',
      `<div class='!p-2.5' />`,
      '!p-2.5',
      Fractional
    ),
    invalid(
      'a palette primitive in classList',
      `<div classList={{ 'text-purple-705': on }} />`,
      'text-purple-705',
      Palette
    ),
    invalid(
      'a palette primitive with opacity',
      `<div class='bg-purple-705/50' />`,
      'bg-purple-705/50',
      Palette
    ),
    invalid(
      'a class built by a call inside another attribute',
      `<Hero title={cn('p-2.5')} />`,
      'p-2.5',
      Fractional
    ),
  ],
});
