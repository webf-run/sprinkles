#!/usr/bin/env node
/**
 * Reads the pinned `@adobe/spectrum-tokens` (see package.json) and writes
 * `theme/spectrum.json`: the data the theme generator builds every colour
 * token from.
 *
 *   - `gray`: Spectrum's neutral ramp, light and dark (gray-25 … gray-1000).
 *   - `hues`: every chromatic ramp (blue-100 … blue-1600), light and dark.
 *     The status roles and categorical colours come from these, and a theme
 *     colour that is a Spectrum swatch uses its own ramp.
 *   - `ratios`: the contrast of each step against the page (white in light,
 *     gray-25 in dark), averaged over the hues. Spectrum built every ramp
 *     to the same ratios, so the generator builds a ramp for any other
 *     colour to them too.
 *   - `fills`: the step of `<hue>-background-color-default`, light and dark.
 *
 * Then run `pnpm tokens` to rebuild `lib/tokens/` and the docs' themes.
 *
 * Usage: node scripts/sync-spectrum.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

import { contrast, hex } from '../theme/colour.js';

const require = createRequire(import.meta.url);
// The package's `exports` hide package.json, so find it from `src/`.
const root = join(
  dirname(require.resolve('@adobe/spectrum-tokens/src/color-palette.json')),
  '..'
);
const read = (file) => JSON.parse(readFileSync(join(root, file), 'utf8'));
const pkg = read('package.json');
const src = (file) => read(`src/${file}`);

const palette = src('color-palette.json');
const aliases = src('color-aliases.json');

const Steps = [
  100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1100, 1200, 1300, 1400,
  1500, 1600,
];
const GraySteps = [
  25, 50, 75, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000,
];

/** `rgb(1, 2, 3)` to `#010203`. */
function toHex(value) {
  return hex(value.match(/\d+/g).slice(0, 3).map(Number));
}

/** [light, dark] of a palette swatch. */
function swatch(name) {
  const { sets } = palette[name];
  return [toHex(sets.light.value), toHex(sets.dark.value)];
}

const gray = Object.fromEntries(
  GraySteps.map((step) => [step, swatch(`gray-${step}`)])
);
const [white, page] = [gray[25][0], gray[25][1]];

const hueNames = [
  ...new Set(
    Object.keys(palette)
      .map((name) => name.match(/^([a-z]+)-(\d+)$/)?.[1])
      .filter((name) => name && name !== 'gray')
  ),
].sort();

const hues = Object.fromEntries(
  hueNames.map((hue) => [
    hue,
    Object.fromEntries(Steps.map((step) => [step, swatch(`${hue}-${step}`)])),
  ])
);

/** Mean contrast of each step against the page, over every hue. */
function meanRatios(scheme) {
  const i = scheme === 'light' ? 0 : 1;
  const base = scheme === 'light' ? white : page;
  return Object.fromEntries(
    Steps.map((step) => {
      const all = hueNames.map((hue) => contrast(hues[hue][step][i], base));
      const mean = all.reduce((a, b) => a + b, 0) / all.length;
      return [step, Math.round(mean * 100) / 100];
    })
  );
}

/** Contrast of each gray against the page. */
function grayRatios(scheme) {
  const i = scheme === 'light' ? 0 : 1;
  const base = scheme === 'light' ? white : page;
  return Object.fromEntries(
    GraySteps.map((step) => [
      step,
      Math.round(contrast(gray[step][i], base) * 100) / 100,
    ])
  );
}

/** The step an alias points at, e.g. `{seafoam-900}` → 900. */
function aliasStep(name, scheme) {
  const token = aliases[name];
  const value = token.sets ? token.sets[scheme].value : token.value;
  return Number(value.match(/-(\d+)\}$/)[1]);
}

const fills = Object.fromEntries(
  hueNames
    .filter((hue) => aliases[`${hue}-background-color-default`])
    .map((hue) => {
      const name = `${hue}-background-color-default`;
      return [hue, [aliasStep(name, 'light'), aliasStep(name, 'dark')]];
    })
);

const data = {
  source: `${pkg.name} ${pkg.version}`,
  background: { light: white, dark: page },
  ratios: { light: meanRatios('light'), dark: meanRatios('dark') },
  grayRatios: { light: grayRatios('light'), dark: grayRatios('dark') },
  gray,
  hues,
  fills,
};

const out = new URL('../theme/spectrum.json', import.meta.url);
const previous = (() => {
  try {
    return readFileSync(out, 'utf8');
  } catch {
    return '';
  }
})();

const next = `${JSON.stringify(data, null, 2)}\n`;

writeFileSync(out, next);

console.log(
  previous === next
    ? `theme/spectrum.json is current (${data.source})`
    : `theme/spectrum.json updated from ${data.source}; run \`pnpm tokens\``
);
