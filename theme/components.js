// @ts-check
/**
 * Component tokens: one value for exactly one component. They aren't
 * declared anywhere; `lib/tokens/components.css` reads each one with its
 * fallback, so a site sets one in its theme's `components` section or in
 * CSS, for the whole site or for one section. A test keeps this list and
 * `components.css` in step.
 *
 * Kinds, and the values a theme file may give them:
 *  - `color`: a semantic or categorical colour (`surface-muted`), or
 *    `transparent`;
 *  - `spacing`: one or two grid steps (`0`, `1 3`);
 *  - `text`: a fluid type step or a title role (`fluid-xs`, `title`), with
 *    its line height and letter spacing;
 *  - `keyword`: one of `values`.
 */

/**
 * @typedef {object} ComponentToken
 * @property {string} name The token, without `--`.
 * @property {string} component
 * @property {'color' | 'spacing' | 'text' | 'keyword'} kind
 * @property {string | null} fallback The colour token a check uses when a theme leaves the token unset; null when the fallback depends on where the component sits.
 * @property {string[]} [values] A keyword's values.
 */

/** @type {ComponentToken[]} */
export const ComponentTokens = [
  {
    name: 'card-border-color',
    component: 'Card',
    kind: 'color',
    fallback: 'border-muted',
  },
  {
    name: 'cta-card-fill',
    component: 'CtaCard',
    kind: 'color',
    fallback: 'surface-quiet',
  },
  {
    name: 'eyebrow-color',
    component: 'Eyebrow',
    kind: 'color',
    fallback: 'accent-subtle-foreground',
  },
  {
    name: 'eyebrow-inverse-color',
    component: 'Eyebrow',
    kind: 'color',
    fallback: 'foreground-inverse',
  },
  { name: 'eyebrow-fill', component: 'Eyebrow', kind: 'color', fallback: null },
  {
    name: 'eyebrow-border-color',
    component: 'Eyebrow',
    kind: 'color',
    fallback: null,
  },
  {
    name: 'eyebrow-padding',
    component: 'Eyebrow',
    kind: 'spacing',
    fallback: null,
  },
  { name: 'eyebrow-text', component: 'Eyebrow', kind: 'text', fallback: null },
  {
    name: 'eyebrow-text-transform',
    component: 'Eyebrow',
    kind: 'keyword',
    fallback: null,
    values: ['none', 'uppercase', 'lowercase', 'capitalize'],
  },
];

const Surfaces = [
  'surface',
  'surface-muted',
  'surface-quiet',
  'surface-raised',
];

/**
 * Contrast pairs for colour component tokens: [text, background, minimum].
 * A name is a component token when it is on the list above, otherwise a
 * semantic colour. A pair is skipped when either side is unset with no
 * fallback, or `transparent`: then the text sits on what is behind it, which
 * the other pairs cover.
 * @type {[string, string, number][]}
 */
export const ComponentPairs = [
  // CtaCard: its title, description and focus ring on its fill.
  ['foreground-strongest', 'cta-card-fill', 4.5],
  ['foreground-muted', 'cta-card-fill', 4.5],
  ['focus-ring', 'cta-card-fill', 3],
  // Eyebrow: on the page, on a CTA card and on its own fill.
  ...Surfaces.map(
    (surface) =>
      /** @type {[string, string, number]} */ (['eyebrow-color', surface, 4.5])
  ),
  ['eyebrow-color', 'cta-card-fill', 4.5],
  ['eyebrow-color', 'eyebrow-fill', 4.5],
  // On the dark band, the accent band, and its own fill there.
  ['eyebrow-inverse-color', 'surface-inverse', 4.5],
  ['eyebrow-inverse-color', 'surface-accent', 4.5],
  ['eyebrow-inverse-color', 'eyebrow-fill', 4.5],
];

/** @param {string} name */
export const componentToken = (name) =>
  ComponentTokens.find((token) => token.name === name);
