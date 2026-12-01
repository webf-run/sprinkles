#!/usr/bin/env node
/**
 * Writes every generated token file:
 *
 *   - the generated region of `lib/theme.css`, from `theme/default.json`;
 *   - `site/style/themes/<name>.css` from each `<name>.json` beside it, on
 *     `:root[data-sprinkles-theme='<name>']` (the docs' theme switcher).
 *
 * Usage:
 *   node scripts/build-tokens.mjs           write the files
 *   node scripts/build-tokens.mjs --check   fail if any file is out of date
 */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

import prettier from 'prettier';

import { renderBase, renderSite } from '../theme/generate.js';

/** The generated regions of lib/theme.css, by the part of renderBase() each holds. */
const Regions = {
  theme: [
    "/* generated:start: `pnpm tokens` writes this from theme/default.json; don't edit it */",
    '/* generated:end */',
  ],
  root: [
    "/* generated-root:start: `pnpm tokens` writes this from theme/default.json; don't edit it */",
    '/* generated-root:end */',
  ],
};

const root = new URL('../', import.meta.url);
const themes = new URL('site/style/themes/', root);

/** @param {string} file @param {string} css */
async function format(file, css) {
  const options = await prettier.resolveConfig(file);
  return prettier.format(css, { ...options, filepath: file });
}

/** Every generated file and its content. */
async function build() {
  /** @type {Map<string, string>} */
  const files = new Map();

  const themeFile = new URL('lib/theme.css', root);
  const base = renderBase();
  let css = readFileSync(themeFile, 'utf8');
  for (const [part, [start, end]] of Object.entries(Regions)) {
    const from = css.indexOf(start);
    const to = css.indexOf(end);
    if (from < 0 || to < from)
      throw new Error(
        `lib/theme.css: the ${start} … ${end} markers are missing`
      );
    // Indented to sit inside its block; prettier settles the exact depth.
    const body = base[/** @type {'theme' | 'root'} */ (part)]
      .split('\n')
      .map((line) => (line ? `  ${line}` : line))
      .join('\n');
    css = `${css.slice(0, from)}${start}\n${body}\n  ${css.slice(to)}`;
  }
  files.set(themeFile.pathname, await format(themeFile.pathname, css));

  for (const entry of readdirSync(themes).filter((f) => f.endsWith('.json'))) {
    const name = entry.replace(/\.json$/, '');
    const inputs = JSON.parse(readFileSync(new URL(entry, themes), 'utf8'));
    const css = renderSite(inputs, {
      name: entry,
      selector: `:root[data-sprinkles-theme='${name}']`,
    });
    const out = new URL(`${name}.css`, themes).pathname;
    files.set(out, await format(out, css));
  }

  return files;
}

const check = process.argv.includes('--check');
const stale = [];

for (const [file, content] of await build()) {
  let previous = '';
  try {
    previous = readFileSync(file, 'utf8');
  } catch {
    // A new file.
  }
  if (previous === content) continue;
  const relative = file.replace(root.pathname, '');
  if (check) stale.push(relative);
  else {
    writeFileSync(file, content);
    console.log(`wrote ${relative}`);
  }
}

if (stale.length > 0) {
  console.error(
    `out of date: ${stale.join(', ')}. Run \`pnpm tokens\` and commit the result.`
  );
  process.exit(1);
}
if (check) console.log('generated tokens are up to date');
