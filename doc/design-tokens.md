# Design tokens

For maintainers: the rules a token must follow, and how to add one. Everything
else lives next to what it describes:

- How a site uses tokens, and what each semantic token does: the docs site's
  Styling guide, `site/content/docs/styling/`.
- Where each kind of token lives, the three levels and the three layers: the
  header of `lib/theme.css`, and `AGENTS.md`.
- How the generator picks each colour: `theme/generate.js`.
- What `pnpm check:tokens` checks: the header of `scripts/check-tokens.mjs`.

## Rules

1. **Components use semantic and categorical tokens only, never palette
   primitives.** A site changes token values through a generated theme, and
   never adds parallel names.
2. **No component or feature name in a primitive or semantic token** (card,
   badge, tile, banner, button, hero, footer, brand, …). `pnpm check:tokens`
   enforces it. Component tokens are the one exception: they start with their
   component's name, and live only in `lib/tokens/components.css`.
3. **One category prefix per kind of value:** `--color-*`, `--text-*`,
   `--leading-*`, `--tracking-*`, `--radius-*`, `--shadow-*`, `--spacing-*`,
   `--ease-*`, `--animate-*`, `--container-*`, `--font-*`,
   `--background-image-*`.
4. **Names describe a role, never an appearance or a place:** `accent`,
   `surface-quiet`, `foreground-subtle`. Website surfaces are named by their
   role on the page, not by depth.
5. **One value, one token.** Check `lib/tokens/` before adding anything;
   `pnpm check:tokens` fails on two tokens with the same value in one
   category.
6. **A palette primitive may not reuse one of Tailwind's own colour names:**
   `red-600` would silently restyle an app's `bg-red-600`. `check:tokens`
   enforces it.
7. **Stay on the scale.** No arbitrary values (`text-[15px]`), no variable
   shorthands (`w-(--x)`), no fractional spacing (`gap-2.5`: the grid is
   4 px), no palette primitives in components. `pnpm lint` enforces it in
   `lib/` with the `design-scale` rule, which sites use too through
   `@webf/sprinkles/eslint`.

The colour rules in the guide's Setting up a theme page (no tinted fills, one
accent, the highlight only on the dark band, no decorative chips, flat by
default) bind components as much as sites.

## Dark design

Every colour token that differs between the schemes is
`light-dark(<light>, <dark>)`, so components need no `dark:` variants. The
dark values aren't the light ones inverted:

- `surface-muted` is the darkest surface and cards are lighter, because
  shadows barely show on dark.
- Role colours are light tones that read as text on dark surfaces, so their
  fills take dark text, and their hover and pressed steps get lighter, as
  light mode's get darker.
- The bands, the scrim and the highlight are the same in both schemes.
- `staticColor` (`white` or `black`) ignores the scheme on purpose: it's for
  photos and fixed colours.

## Adding a token

A component token is added only when a site needs one component to differ
from its role:

1. Add a utility to `lib/tokens/components.css` that reads the token with
   its semantic fallback (`var(--cta-card-fill, var(--color-surface-quiet))`),
   and use it in the component in place of the semantic class.
2. Add the token to `theme/components.js` (its kind, and for a colour the
   fallback the checks use), and its contrast pairs to `ComponentPairs`.
3. Add it to the component's "Styling" table and to the list on the guide's
   Customization page. The table is public API: renaming a token is a
   breaking change.

Any other token:

1. Does an existing token already hold this value, or one within a few
   percent? Use it.
2. Is it used by more than one component? If not, the design should probably
   use the scale instead.
3. Name it by the role it plays (`--color-border-subtle`), never by a
   component.
4. A colour goes through `theme/generate.js`: pick it from a ramp by contrast
   against what it sits on, add its pairs to `scripts/check-tokens.mjs`, and
   run `pnpm tokens`. A semantic type or shape token is a theme input too
   (`type`, `corners`). Anything else is hand-written in
   `lib/tokens/scales.css` or `lib/tokens/motion.css`.
5. Add a semantic token to the guide's Semantic tokens page.
6. Run `pnpm check:tokens`, `pnpm lint` and `pnpm test`.
