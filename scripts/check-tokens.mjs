#!/usr/bin/env node
/**
 * Guards the design-token rules (doc/design-tokens.md):
 *   1. no component / feature words in token names;
 *   2. no two tokens with the same literal value inside one category;
 *   3. no palette primitive that shadows one of Tailwind's own colours
 *      (`red-600` would silently restyle an app's `bg-red-600`);
 *   4. WCAG 2.2 AA contrast for every text/background pair the roles define
 *      (4.5:1), and 3:1 for control borders and the focus rings, in the light
 *      AND the dark scheme: a `light-dark(a, b)` value is checked as `a`,
 *      then as `b`. White text over a photo is checked on the scrim at 56%
 *      over a white photo, the least the blocks lay over one. Component
 *      colour tokens (theme/components.js) are checked against what sits on
 *      them, as a theme sets them or through their fallbacks;
 *   5. a theme file sets only Sprinkles' tokens, and its title roles,
 *      corners and component tokens name primitives and semantic tokens,
 *      never raw values.
 *
 * Usage:
 *   node scripts/check-tokens.mjs [lib/theme.css] [--theme site/style/themes/x.css …]
 *
 * A base file that imports others (`lib/theme.css`) is checked through the
 * token files it imports; its own declarations are not tokens.
 *
 * Each `--theme` file holds a site's overrides (any selector); its values are
 * laid over the base tokens and every contrast pair is checked again, so a
 * site's theme can't ship an unreadable pairing either. The generator meets
 * these by construction; this checks what it wrote, and any hand-made theme.
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

import { contrast, isHex, over } from '../theme/colour.js';
import { ComponentPairs, componentToken } from '../theme/components.js';

const args = process.argv.slice(2);
const themes = [];
const files = [];

for (let i = 0; i < args.length; i += 1) {
  if (args[i] === '--theme') {
    themes.push(args[(i += 1)]);
  } else {
    files.push(args[i]);
  }
}

if (files.length === 0) files.push('lib/theme.css');

// `notice` is a Spectrum role, so it isn't on this list any more.
const FORBIDDEN =
  /(?<![a-z])(card|badge|tile|banner|button|btn|doc|document|cta|hero|footer|header|navbar|nav|stat|institution|announcement|profile|tab|step|modal|dialog|brand|ink)(?![a-z])/;
const CATEGORY =
  /^--(color|text|leading|tracking|radius|shadow|container|font|background-image|ease|animate|spacing)-/;
const TAILWIND_HUES =
  /^--color-(red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate|gray|zinc|neutral|stone)-(50|100|200|300|400|500|600|700|800|900|950)$/;

/** Tailwind's own values for the names tokens may point at. */
const BUILTIN = { '--color-white': '#ffffff', '--color-black': '#000000' };

let failed = false;
const fail = (message) => {
  console.error(message);
  failed = true;
};

const uncommented = (file) =>
  readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

function declarations(file) {
  return [...uncommented(file).matchAll(/(--[\w-]+)\s*:\s*([^;{}]+);/g)].map(
    (m) => [m[1], m[2].replace(/\s+/g, ' ').trim().toLowerCase()]
  );
}

/** The files `file` imports by relative path, followed; `file` itself if none. */
function tokenFiles(file) {
  const imports = [
    ...uncommented(file).matchAll(/@import\s+['"](\.\.?\/[^'"]+)['"]/g),
  ].map((m) => join(dirname(file), m[1]));
  return imports.length > 0 ? imports.flatMap(tokenFiles) : [file];
}

// ---------------------------------------------------------------------------
// Naming rules (base files only)
// ---------------------------------------------------------------------------

const base = new Map();
// Across every base file: one value, one token.
const seen = new Map();

for (const file of files.flatMap(tokenFiles)) {
  const tokens = declarations(file);

  for (const [name] of tokens) {
    if (FORBIDDEN.test(name.slice(2)))
      fail(`${file}: "${name}" contains a component/feature word`);
    if (TAILWIND_HUES.test(name)) {
      fail(
        `${file}: "${name}" shadows Tailwind's own colour of that name; pick another shade number`
      );
    }
  }

  for (const [name, value] of tokens) {
    base.set(name, value);

    const m = name.match(CATEGORY);
    // `--text-fluid-xs--line-height` style sub-properties belong to their step.
    if (
      !m ||
      name.slice(2).includes('--') ||
      /^(var|light-dark)\(/.test(value) ||
      value === 'initial'
    )
      continue;

    const key = `${m[1]}|${value}`;

    if (seen.has(key))
      fail(
        `${file}: "${name}" repeats the value of "${seen.get(key)}" (${value})`
      );
    else seen.set(key, name);
  }
}

// ---------------------------------------------------------------------------
// Contrast
// ---------------------------------------------------------------------------

/** Splits `light-dark(a, b)` at its top-level comma. */
function lightDark(value) {
  if (!value.startsWith('light-dark(') || !value.endsWith(')')) return null;
  const inner = value.slice('light-dark('.length, -1);
  let depth = 0;
  for (let i = 0; i < inner.length; i += 1) {
    if (inner[i] === '(') depth += 1;
    else if (inner[i] === ')') depth -= 1;
    else if (inner[i] === ',' && depth === 0)
      return [inner.slice(0, i).trim(), inner.slice(i + 1).trim()];
  }
  return null;
}

/** A token's value in one scheme, following `var()` references. */
function resolve(tokens, name, scheme, trail = []) {
  if (trail.includes(name))
    throw new Error(`circular token: ${[...trail, name].join(' → ')}`);

  let value = tokens.get(name) ?? BUILTIN[name];

  if (value === undefined) return null;

  const both = lightDark(value);
  if (both) value = scheme === 'dark' ? both[1] : both[0];

  const ref = value.match(/^var\((--[\w-]+)\)$/);

  return ref ? resolve(tokens, ref[1], scheme, [...trail, name]) : value;
}

const ROLES = [
  'accent',
  'neutral',
  'informative',
  'positive',
  'notice',
  'negative',
];
const CATEGORICAL = ['seafoam', 'indigo', 'purple', 'fuchsia', 'yellow'];
/** Every surface text sits on in a page: the page, quiet fills, cards. */
const SURFACES = [
  'surface',
  'surface-muted',
  'surface-quiet',
  'surface-raised',
];
const TEXT = [
  'foreground-strongest',
  'foreground-strong',
  'foreground',
  'foreground-muted',
  'foreground-subtle',
];
/** The bands: the same in both schemes, and dark enough for white text. */
const BANDS = ['surface-inverse', 'surface-accent'];

/** [foreground, background, minimum ratio] */
function pairs() {
  const list = [];

  for (const role of ROLES) {
    for (const fill of [role, `${role}-hover`, `${role}-down`])
      list.push([`${role}-foreground`, fill, 4.5]);
    list.push([`${role}-subtle-foreground`, `${role}-subtle`, 4.5]);
    // A role's colour is also text on every surface, and so is its quiet
    // text colour (Timeline labels, outline badges).
    for (const surface of SURFACES) {
      list.push([role, surface, 4.5]);
      list.push([`${role}-subtle-foreground`, surface, 4.5]);
    }
  }

  // The highlight is a fill with its own text, and text on the inverse band.
  for (const fill of ['highlight', 'highlight-hover', 'highlight-down'])
    list.push(['highlight-foreground', fill, 4.5]);
  list.push(['highlight-subtle-foreground', 'highlight-subtle', 4.5]);
  list.push(['highlight', 'surface-inverse', 4.5]);

  for (const colour of CATEGORICAL) {
    list.push([`${colour}-foreground`, colour, 4.5]);
    list.push([`${colour}-subtle-foreground`, `${colour}-subtle`, 4.5]);
    for (const surface of SURFACES)
      list.push([`${colour}-subtle-foreground`, surface, 4.5]);
  }

  for (const text of TEXT) {
    for (const surface of SURFACES) list.push([text, surface, 4.5]);
    list.push([text, 'neutral-subtle', 4.5]);
  }

  for (const band of BANDS) {
    list.push(['foreground-inverse', band, 4.5]);
    list.push(['focus-ring-inverse', band, 3]);
  }

  for (const surface of SURFACES) {
    list.push(['border-strong', surface, 3]);
    list.push(['focus-ring', surface, 3]);
  }

  return list;
}

/** A component token's colour in one scheme, through its fallback; null when unset with none, or transparent. */
function resolveColour(tokens, name, scheme) {
  const component = componentToken(name);
  if (!component) return resolve(tokens, `--color-${name}`, scheme);
  const value = tokens.get(`--${name}`);
  if (value === 'transparent') return null;
  if (value !== undefined) return resolve(tokens, `--${name}`, scheme);
  return component.fallback
    ? resolve(tokens, `--color-${component.fallback}`, scheme)
    : null;
}

function checkComponentPairs(label, tokens, scheme) {
  let checked = 0;
  for (const [fg, bg, min] of ComponentPairs) {
    const a = resolveColour(tokens, fg, scheme);
    const b = resolveColour(tokens, bg, scheme);
    if (!a || !b) continue;
    if (!isHex(a) || !isHex(b)) {
      fail(
        `${label}: can't check ${fg} on ${bg} (${a} / ${b}); use hex colours`
      );
      continue;
    }
    const ratio = contrast(a, b);
    checked += 1;
    if (ratio < min)
      fail(
        `${label}: ${fg} on ${bg} is ${ratio.toFixed(2)}:1, needs ${min}:1 (${a} on ${b})`
      );
  }
  return checked;
}

function checkContrast(label, tokens) {
  let checked = 0;

  for (const scheme of ['light', 'dark'])
    checked += checkScheme(`${label} (${scheme})`, tokens, scheme);

  return checked;
}

function checkScheme(label, tokens, scheme) {
  let checked = 0;

  for (const [fg, bg, min] of pairs()) {
    const a = resolve(tokens, `--color-${fg}`, scheme);
    const b = resolve(tokens, `--color-${bg}`, scheme);

    if (!a || !b) {
      fail(`${label}: --color-${!a ? fg : bg} is missing`);
      continue;
    }

    if (!isHex(a) || !isHex(b)) {
      fail(
        `${label}: can't check ${fg} on ${bg} (${a} / ${b}); use hex colours`
      );
      continue;
    }

    const ratio = contrast(a, b);
    checked += 1;

    if (ratio < min)
      fail(
        `${label}: ${fg} on ${bg} is ${ratio.toFixed(2)}:1, needs ${min}:1 (${a} on ${b})`
      );
  }

  checked += checkComponentPairs(label, tokens, scheme);

  // White text over a photo: the scrim at 56% over a white photo.
  const scrim = resolve(tokens, '--color-scrim', scheme);
  const text = resolve(tokens, '--color-foreground-inverse', scheme);
  if (!scrim || !text) fail(`${label}: --color-scrim is missing`);
  else {
    const photo = over(scrim, '#ffffff', 0.56);
    const ratio = contrast(text, photo);
    checked += 1;
    if (ratio < 4.5)
      fail(
        `${label}: foreground-inverse on the scrim over a white photo is ${ratio.toFixed(2)}:1, needs 4.5:1 (${scrim} at 56%)`
      );
  }

  return checked;
}

// ---------------------------------------------------------------------------
// A theme file's values: Sprinkles' tokens only, on the scale
// ---------------------------------------------------------------------------

const FLUID = '(xs|sm|md|lg|xl|2xl|3xl|4xl|5xl)';
const RADIUS = '(xs|sm|md|lg|xl|2xl|3xl|4xl)';
/** Tailwind's radius scale, which a theme's `radius` rewrites. */
const RADIUS_SCALE = new RegExp(`^--radius-${RADIUS}$`);
const CORNER = new RegExp(`^(0|var\\(--radius-${RADIUS}\\))$`);

/** What a title role, a corner or a component token may be set to. */
function onScale(name, value) {
  const role = name.match(
    /^--text-(display|title)(--line-height|--letter-spacing)?$/
  );
  if (role)
    return new RegExp(`^var\\(--text-fluid-${FLUID}${role[2] ?? ''}\\)$`).test(
      value
    );
  if (name === '--font-weight-title') return /^[1-9]00$/.test(value);
  if (name === '--radius-control')
    return CORNER.test(value) || value === '9999px';
  if (name === '--radius-surface') return CORNER.test(value);

  const sub = name.match(/^--(.+?)(--line-height|--letter-spacing)?$/);
  const component = componentToken(sub[1]);
  if (!component || (sub[2] && component.kind !== 'text')) return null;
  switch (component.kind) {
    case 'color': {
      const ref = value.match(/^var\((--color-[\w-]+)\)$/);
      return value === 'transparent' || Boolean(ref && base.has(ref[1]));
    }
    case 'spacing':
      return /^(0|calc\(var\(--spacing\) \* \d+\))( (0|calc\(var\(--spacing\) \* \d+\)))?$/.test(
        value
      );
    case 'text':
      return new RegExp(
        `^var\\(--text-(fluid-${FLUID}|display|title)${sub[2] ?? ''}\\)$`
      ).test(value);
    case 'keyword':
      return component.values.includes(value);
  }
}

function checkThemeValues(theme) {
  for (const [name, value] of declarations(theme)) {
    const ok = onScale(name, value);
    if (ok === false)
      fail(
        `${theme}: "${name}: ${value}" is a raw value; use a primitive or a semantic token`
      );
    else if (ok === null && !base.has(name) && !RADIUS_SCALE.test(name))
      fail(`${theme}: "${name}" is not a Sprinkles token`);
  }
}

let checked = checkContrast('base theme', base);

for (const theme of themes) {
  checkThemeValues(theme);
  const layered = new Map(base);
  for (const [name, value] of declarations(theme)) layered.set(name, value);
  checked += checkContrast(theme, layered);
}

if (failed) process.exit(1);
console.log(
  `design tokens OK (${checked} contrast pairs across ${1 + themes.length} theme${themes.length === 0 ? '' : 's'}, light and dark)`
);
