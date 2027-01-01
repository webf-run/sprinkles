# Sprinkles

Solid.js component library styled with Tailwind CSS v4, plus an Astro Starlight site that documents it. The design system is inspired by Adobe Spectrum 2; the token rules are in `doc/design-tokens.md`.

## Repository Structure & Organization

- `lib/`: the library. Everything in here ships in the package.
  - `core/`: shared conventions: the size scale, focus ring and motion
    (`control.ts`), input styles (`field.ts`), tones (`tone.ts`), the
    marketing cards' look (`card.ts`), popovers and lists (`popover.ts`).
  - `components/`: app controls; interactive ones are built on Ark UI.
  - `blocks/`: marketing sections and cards for websites.
  - `icons/`: brand marks only. Every other icon comes from `@lucide/solid`,
    imported one by one (`@lucide/solid/icons/arrow-right`).
- `eslint/`: the `design-scale` lint rule, shipped as
  `@webf/sprinkles/eslint` so sites stay on the scale too. It lives outside
  `lib/` because Tailwind scans `lib/`, and the rule's example class names
  would become utilities. `pnpm test` runs its fixtures.
- `theme/`: the theme generator (`generate.js`), the `sprinkles theme` CLI
  (`cli.js`), Spectrum 2's palette data (`spectrum.json`) and the default
  theme's inputs (`default.json`). Ships; outside `lib/` for the same reason
  as `eslint/`. `generate.js` explains how each color is picked.
- `scripts/`: `sync-spectrum.mjs`, `build-tokens.mjs` and
  `check-tokens.mjs`. Nothing in here ships.
- `site/`: the docs site. Nothing in here ships. Everything a site's
  developer needs is here: the Styling guides (`site/content/docs/styling/`)
  and a page per component.
- `doc/`: for maintainers only: the token rules (`design-tokens.md`) and
  plans. Write here only what can't go in the docs site or in a comment next
  to the code it explains, and link instead of repeating it.
- `.claude/skills/docs-review/`: how to review and rewrite docs pages so they
  read like a tutorial for someone new to Sprinkles. Use it for any new or
  changed page under `site/content/docs/`.

The site imports from `lib/`; nothing in `lib/` refers to `site/`.

## How the library is built

`pnpm build:lib` runs `tsdown` and writes `dist/`:

| Output            | What it is                                                   |
| ----------------- | ------------------------------------------------------------ |
| `dist/index.jsx`  | All components, TypeScript stripped, **JSX left uncompiled** |
| `dist/index.d.ts` | Bundled type declarations                                    |
| `dist/theme.css`  | Copy of `lib/theme.css`, with `lib/tokens/` in `dist/tokens` |
| `dist/style.css`  | `lib/style.css` compiled by the Tailwind CLI                 |

The JSX is left uncompiled on purpose. Solid compiles differently for the browser and the server, so the app using Sprinkles compiles it with its own Solid setup (vite-plugin-solid, `@astrojs/solid-js`, SolidStart). One build works for client rendering, SSR and hydration. Don't add a second build or a Solid compiler plugin to tsdown.

## Stylesheets

```
lib/
  theme.css    design tokens: imports tokens/, plus the Tailwind setup
  tokens/      the tokens, one file per tier or scale
  style.css    entry for the precompiled dist/style.css
site/style/
  custom.css   the docs site's stylesheet (Starlight + Tailwind)
```

### `lib/theme.css` and `lib/tokens/`: design tokens

`lib/theme.css` is what apps import. It imports the token files, then sets up
Tailwind: `@source`, the Ark state variants and the hand-written utilities.

| File              | Holds                                                                        |
| ----------------- | ---------------------------------------------------------------------------- |
| `primitives.css`  | generated: the Spectrum 2 swatches; only tokens refer to them                |
| `semantic.css`    | generated: color with meaning (roles, surfaces, text, borders, focus, bands) |
| `categorical.css` | generated: color as a label (seafoam, indigo, purple, fuchsia, yellow)       |
| `options.css`     | generated: fonts, title roles, section spacing, corners, card shadow         |
| `scales.css`      | overlay shadow, containers, fluid type, leading, tracking, the band's glow   |
| `motion.css`      | easing and overlay animations                                                |
| `components.css`  | component tokens: one utility per token, each with its semantic fallback     |

- `@theme static` emits every token as a CSS variable on `:root` inside
  `@layer theme`, so an app's own unlayered `:root { --color-accent: … }`
  always overrides it.
- Each `--color-*` token becomes Tailwind utilities (`--color-accent` →
  `bg-accent`, `text-accent`, …).
- `@source '.'` points Tailwind at the components. It resolves to `lib/` in
  this repo and to `dist/` once published, so an app that imports
  `@webf/sprinkles/theme.css` needs no extra `@source` line.

Tokens live in `lib/tokens/` and nowhere else. Components use semantic and
categorical tokens only, never palette primitives, and stay on the scale:
`pnpm lint` and `pnpm check:tokens` enforce both.

Tokens come in three levels (`lib/theme.css`): primitives, semantic
tokens (one role, every component) and component tokens (one component).

- A component names a role, not a primitive: block titles in the heading
  font are `text-display` or `text-title` with `font-title`; controls are
  `rounded-control` (`ControlRadius`, `InputSize`); surfaces are
  `rounded-surface`, or `rounded-surface-xl` for heroes and CTA panels.
- A component token is added only when a site needs one component to differ
  from its role: a utility in `lib/tokens/components.css` that reads it with
  its fallback, an entry in `theme/components.js` (kind, contrast pairs),
  and a row in the component's "Styling" docs table. Never declare it.
- Every overlay takes `tokens` and writes it as `data-tokens` on what it
  portals (positioner, backdrop); a component that renders an overlay
  passes `tokens` on.
- `class` is for layout. A look that needs `class` twice is a missing token.

The generated files come from `theme/default.json` through
`theme/generate.js`. Never edit them; change the inputs or the generator and
run the scripts:

| Script               | Does                                                                                              |
| -------------------- | ------------------------------------------------------------------------------------------------- |
| `pnpm tokens`        | Writes the generated files in `lib/tokens/` and `site/style/themes/<name>.css` from `<name>.json` |
| `pnpm sync:spectrum` | Reads the pinned `@adobe/spectrum-tokens` into `theme/spectrum.json`; run `pnpm tokens` after     |
| `pnpm check:tokens`  | Fails on stale generated files, then checks names and contrast for every theme                    |
| `pnpm test`          | The generator's and the lint rule's tests                                                         |

### `lib/style.css`: precompiled stylesheet

For apps that don't run Tailwind. It contains Tailwind's theme and utilities
with **no Preflight**, so it doesn't reset the app's global styles. Its
utilities import uses `source(none)`, which means only the library is scanned
and classes from the docs site never leak into the published CSS.

### `site/style/custom.css`: docs site

This follows Starlight's Tailwind recipe (`@astrojs/starlight-tailwind`):

- Layer order is `base < starlight < theme < components < utilities`, so
  Tailwind classes win over Starlight's styles.
- No Preflight globally, because it would strip Starlight's content styles
  such as list bullets and link styling.
- Imports `lib/theme.css`, and sets the site fonts through `--font-sans` /
  `--font-mono`, which Starlight reads.
- Starlight's styles are layered, so plain unlayered rules override them. You
  don't need `!important` or Astro's hashed class names (`.astro-xxxx`).
- Starlight and its Tailwind preset reset every element (border-box sizing,
  no margins or borders, inherited form fonts). A rule in `@layer components`
  undoes that wherever components render, overlays included, so the docs show
  components as an app without Preflight would see them.

### Components don't rely on Preflight

Apps may use `style.css` without any CSS reset, so each component resets
what it uses instead of relying on Preflight:

- Native buttons and inputs: `ControlReset` (`box-border m-0 font-inherit`).
  It inherits the font family only, so set a text size too.
- Padding or a border with a set width or height: `box-border`.
- Headings, paragraphs, lists and figures: `m-0`; lists also `list-none p-0`.
- Links: `no-underline`, plus `text-inherit` when the link sets no color.
- A dashed or dotted border on one side: `border-0 border-b border-dashed`.
  `border-dashed` styles all four sides, and only a reset zeroes the other
  three.

## Watch mode

`pnpm dev:lib` runs `tsdown --watch` and rebuilds on component,
`lib/theme.css` and `lib/tokens/` changes. Restart it after editing
`lib/style.css` itself.

## Component rules

- Solid 2 and Ark UI v6. SSR-safe: no `window`, `document` or
  `localStorage` during render or at module top level; no module-level state.
- **Read JSX props once.** Every read of a prop holding JSX creates it again,
  so reading it in `Show`'s `when` and in its body creates it twice and breaks
  hydration. Resolve it first: `const label = children(() =>
props.label)`.
- **ARIA values are words.** Solid removes an attribute that is `false` and
  leaves one that is `true` empty: write `aria-expanded={ariaValue(open())}`.
- **Text inputs take `textValue(props)`**, never a `value` the app didn't
  give: Solid writes `value` again whenever the input updates, over what
  people typed.
- **A set signal still reads as its old value** until Solid applies the
  change. Code that needs the new value at once keeps it in a variable
  (`TimeField`).
- Ark sets no `z-index`: every positioner is `z-50`, and the toaster `z-60`.
- **Light and dark:** color tokens are `light-dark(<light>, <dark>)` and
  follow `color-scheme` (light unless the app opts in). Components never use
  `dark:` variants; a new color token needs both values, and
  `pnpm check:tokens` checks contrast in both schemes.
- Overlays animate with the `animate-*-in/-out` keyframe tokens under
  `motion-safe:`; Ark waits for an animation, not a transition, before it
  unmounts closing content.
- `pnpm lint`, `pnpm test`, `pnpm check:tokens`, `pnpm exec astro check` and Prettier must
  pass; every component has a docs page (anatomy, options, states,
  accessibility, do and don't, props), and a "Styling" table when it reads
  component tokens.
