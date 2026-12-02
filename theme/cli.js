#!/usr/bin/env node
// @ts-check
/**
 * `sprinkles theme <inputs.json>`: writes a site's theme as CSS.
 *
 *   npx sprinkles theme theme.json > src/styles/theme.css
 *   npx sprinkles theme theme.json --selector '.ocean' --out ocean.css
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { basename } from 'node:path';

import { renderSite } from './generate.js';

const Usage = `Usage: sprinkles theme <inputs.json> [--selector <css selector>] [--out <file>]

Writes the tokens for a site's brand decisions (accent, highlight, neutral,
inverse, scrim, fonts, radius, cards, density, type, corners) and component
tokens (components) as CSS, to stdout or --out.
Import the file after @webf/sprinkles' CSS.
Guide: https://sprinkles.webf.run/styling/setting-up-theme`;

const [command, ...args] = process.argv.slice(2);

if (command !== 'theme' || args.includes('--help') || args.includes('-h')) {
  console.log(Usage);
  process.exit(command === 'theme' || command === undefined ? 0 : 1);
}

/** @type {string | undefined} */
let input;
/** @type {string | undefined} */
let selector;
/** @type {string | undefined} */
let out;

for (let i = 0; i < args.length; i += 1) {
  if (args[i] === '--selector') selector = args[(i += 1)];
  else if (args[i] === '--out') out = args[(i += 1)];
  else input = args[i];
}

if (!input) {
  console.error(Usage);
  process.exit(1);
}

try {
  const inputs = JSON.parse(readFileSync(input, 'utf8'));
  const css = renderSite(inputs, { selector, name: basename(input) });
  if (out) writeFileSync(out, css);
  else process.stdout.write(css);
} catch (error) {
  console.error(`sprinkles theme: ${/** @type {Error} */ (error).message}`);
  process.exit(1);
}
