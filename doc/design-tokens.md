# Design tokens

`lib/tokens/`, imported by `lib/theme.css`, is the only source of design
tokens for Sprinkles and for every app that uses it. The design follows **Adobe Spectrum 2**: its palette,
its roles and states, one size scale, and accessibility built in. A site
doesn't pick colour values; it gives a few brand decisions and the generator
writes the rest ([themes.md](themes.md)).

## Three layers

| Layer                                      | Tokens                                                                                                                                                                                                                                                                                    |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Foundation**: the same on every site     | status roles (`informative`, `positive`, `notice`, `negative`), categorical colours, `backdrop`, the type scale, `--leading-*`, `--tracking-*`, motion, `--shadow-overlay`, containers                                                                                                    |
| **App** (Spectrum 2), for `lib/components` | the `accent` and `neutral` roles, `surface`, `surface-muted`, `foreground-*`, `border-*`, `focus-ring`                                                                                                                                                                                    |
| **Website**, for `lib/blocks`              | `surface-quiet`, `surface-raised`, `surface-inverse`, `surface-accent`, `foreground-inverse`, `border-inverse`, `focus-ring-inverse`, `scrim`, the `highlight` role, `--font-heading`, `--font-body`, `--text-fluid-*`, `--spacing-section`, `--shadow-raised`, `--background-image-glow` |

Blocks also use the app layer's text, borders and roles. Spectrum's layered
app backgrounds (`layer-1`, `layer-2`, `pasteboard`) aren't adopted; its
`elevated` is `--shadow-overlay`.

## Rules

1. **Components use semantic and categorical tokens only, never palette
   primitives.** A site changes token _values_ through a generated theme,
   and never adds parallel names.
2. Never use a component or feature name in a token (card, badge, tile,
   banner, button, hero, footer, brand, …). `pnpm check:tokens` enforces it.
3. One category prefix per kind of value: `--color-*`, `--text-*`,
   `--leading-*`, `--tracking-*`, `--radius-*`, `--shadow-*`, `--spacing-*`,
   `--ease-*`, `--animate-*`, `--container-*`, `--font-*`,
   `--background-image-*`.
4. Names describe a role, never an appearance or a place: `accent`,
   `surface-quiet`, `foreground-subtle`. Website surfaces are named by their
   role on the page, not by depth.
5. One value, one token. Check `lib/tokens/` before adding anything.
6. A palette primitive may not reuse one of Tailwind's own colour names
   (`red-600` would silently restyle an app's `bg-red-600`); `check:tokens`
   enforces it.
7. **Stay on the scale.** No arbitrary values (`text-[15px]`), no variable
   shorthands (`w-(--x)`), no fractional spacing (`gap-2.5`: the grid is
   4 px), no palette primitives in components. `pnpm lint` enforces all of
   it in `lib/` with the `design-scale` rule (`eslint/design-scale.js`),
   which sites use too through `@webf/sprinkles/eslint`.

## Colour rules

- **No tinted fills.** No visibly coloured backgrounds (lilac, peach, cream)
  as decoration. Quiet fills, `accent-subtle` included, are grey. A theme's
  `neutral` only warms or cools the greys a touch.
- **One accent.** Links, primary buttons and small marks, plus the accent
  band where a site wants one.
- **The spark only on the inverse band.** `highlight` never sits on the page
  ground.
- **No decorative chips.** Categorical colours only for real categories, a
  coloured Badge only for a real status, `fillStyle='quiet'` for
  descriptors.
- **Flat by default.** Shadows only on layers that float (menus, dialogs),
  unless the theme turns on raised cards.

## Colour

| Tier        | Pattern                   | Example            | Use                                              |
| ----------- | ------------------------- | ------------------ | ------------------------------------------------ |
| Primitive   | `--color-<hue>-<shade>`   | `--color-blue-593` | Spectrum swatches. Only tokens reference them.   |
| Semantic    | `--color-<role>[-<step>]` | `--color-accent`   | Components and blocks. A theme sets the values.  |
| Categorical | `--color-<name>[-<step>]` | `--color-seafoam`  | Labels that carry no meaning (categories, tags). |

A primitive's shade is `1000 − 10 × L*` (CIELAB lightness): 0 is white, 1000
is black. Each has its Spectrum name in a comment (`/* blue-1000 */`,
`/* blue-1000 dark */`).

### Roles

Each role has the same steps:

| Step                       | Use                                    |
| -------------------------- | -------------------------------------- |
| `<role>`                   | Bold fill; text and icons on a surface |
| `<role>-hover`, `-down`    | The bold fill, hovered and pressed     |
| `<role>-foreground`        | Text and icons on the bold fill        |
| `<role>-subtle`            | Quiet fill                             |
| `<role>-subtle-foreground` | Text and icons on the quiet fill       |

| Role          | Meaning                                                                      |
| ------------- | ---------------------------------------------------------------------------- |
| `accent`      | The call to action and the site's identity                                   |
| `neutral`     | Emphasis without colour (primary buttons, quiet controls)                    |
| `informative` | Help and neutral status                                                      |
| `positive`    | Success and approval                                                         |
| `notice`      | Caution: things that need attention soon                                     |
| `negative`    | Errors and destructive actions                                               |
| `highlight`   | The spark: a call to action on `surface-inverse`; one value for both schemes |

### Surfaces, text, borders

| Group      | Tokens                                                                                                                                                                                   |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Surface    | `surface` (the page; controls and overlays), `surface-muted` (an app's ground, read-only fields), `surface-quiet` (the quiet band), `surface-raised` (a card)                            |
| Band       | `surface-inverse` (the dark band), `surface-accent` (the accent band), `scrim` (over photos, at 56% or more); each takes `foreground-inverse`, `border-inverse` and `focus-ring-inverse` |
| Foreground | `foreground-strongest`, `foreground-strong`, `foreground`, `foreground-muted`, `foreground-subtle`, `foreground-inverse`                                                                 |
| Border     | `border-strong` (form-control outlines, 3:1), `border`, `border-muted`, `border-subtle`, `border-inverse`                                                                                |
| Focus      | `focus-ring`: one ring for every control, on `:focus-visible` only; `focus-ring-inverse` on the bands                                                                                    |
| Backdrop   | `backdrop`: dims the page behind a modal dialog or drawer                                                                                                                                |

On `bg-surface-inverse` and `bg-surface-accent` the focus ring turns pale by
itself; add `on-inverse` to anything else dark, such as a photo.

### Categorical colours

`seafoam`, `indigo`, `purple`, `fuchsia`, `yellow`, each with `-foreground`,
`-subtle` and `-subtle-foreground`. Use them when colour only tells things
apart; use a role when colour means something.

`lib/core/tone.ts` maps every role, `highlight` and categorical colour (a
**tone**) to its classes, so Badge, the marketing cards and alerts share one
vocabulary: `variant` picks the tone, `fillStyle` (`bold | subtle | outline`)
how strongly it shows.

### Light and dark

Every colour token that differs between the schemes is
`light-dark(<light>, <dark>)`. A token follows the CSS `color-scheme` of the
element it is used on:

- **Light is the default.** A site that sets no `color-scheme` stays light.
- **An app opts in** on `<html>`: `color-scheme: light dark` (Tailwind
  `scheme-light-dark`) follows the system, `color-scheme: dark`
  (`scheme-dark`) forces dark. On any element it makes a dark (or light)
  subtree.
- **Components need nothing:** no `dark:` variants.
- **Dark design:** `surface-muted` is darkest and cards are lighter, since
  shadows barely show on dark. Role colours are light tones that read as text
  on dark surfaces, so their fills take dark text, and their hover and
  pressed steps get lighter, as light mode's get darker.
- **Bands and the highlight are the same in both schemes.**
- `staticColor` (`white`/`black`) ignores the scheme by design: it is for
  photos and fixed colours.

### Contrast

The generator picks each colour for WCAG 2.2 AA against the surfaces it sits
on. `pnpm check:tokens` checks what it wrote: every text and background pair
(4.5:1), control borders and focus rings (3:1), and white text on the scrim
over a white photo, in both schemes, for the default theme and the docs'
themes (`site/style/themes/*.css`).

## Generated tokens

The colours, fonts, section spacing and card shadow are generated into
`lib/tokens/`: `primitives.css`, `semantic.css`, `categorical.css` and
`options.css`. Don't edit them; edit `theme/default.json` or
`theme/generate.js` and run `pnpm tokens`. `scales.css` and `motion.css` are
hand-written.

- `pnpm sync:spectrum` reads the pinned `@adobe/spectrum-tokens` and writes
  `theme/spectrum.json`.
- `pnpm tokens` writes the base tokens and the docs' themes.
- `pnpm check:tokens` fails on stale generated files, then checks the rules.

## Controls

One size scale for every control (`lib/core/control.ts`):

| Size | Height | Text        | Icon  | Radius       |
| ---- | ------ | ----------- | ----- | ------------ |
| `s`  | 24 px  | `text-xs`   | 12 px | `rounded-md` |
| `m`  | 32 px  | `text-sm`   | 16 px | `rounded-lg` |
| `l`  | 40 px  | `text-base` | 20 px | `rounded-lg` |
| `xl` | 48 px  | `text-lg`   | 24 px | `rounded-xl` |

Labels (Badge) sit half a step below: 20, 24, 28 and 32 px. The same props
everywhere: `variant` (semantic names), `size`, `fillStyle`, and
`staticColor` (`white | black`) over photos.

## Type, shape, space, motion, layout

| Category            | Scale                                                                                                                                                                               |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--text-fluid-*`    | `xs sm md lg xl 2xl 3xl 4xl 5xl`, fluid between 375 px and 1440 px viewports. Each step carries its line-height and letter-spacing. Tailwind's fixed `text-xs … text-9xl` are kept. |
| `--leading-*`       | `110 115 120 126 143 145 150 160 165` (unitless ratio × 100)                                                                                                                        |
| `--tracking-*`      | `tight-8 tight-20 tight-30 wide-130 wide-140`                                                                                                                                       |
| `--radius-*`        | Tailwind's scale; a theme's `radius` scales it. Controls use `md`, `lg`, `xl`; surfaces `2xl`.                                                                                      |
| `--shadow-*`        | `overlay` (popovers, menus, dialogs). `--shadow-raised` (cards: none when flat) is a plain variable read by the `shadow-raised` utility, so a theme switches it at run time.        |
| `--spacing-section` | A section's top and bottom padding (`py-section`), fluid; a theme's `density` sets it.                                                                                              |
| `--ease-*`          | `standard`, `emphasized`; durations are Tailwind's `duration-100/200/300`. Animate through `motion-safe:` so reduced motion turns it off.                                           |
| `--container-*`     | Tailwind's scale plus `8xl` (100 rem) and `9xl` (120 rem)                                                                                                                           |
| `--font-*`          | `heading` (block headings), `body` (for the site to apply)                                                                                                                          |

Utilities: `max-h-dvh-<n>` (the viewport less n grid steps, for a menu under
a bar) and `min-h-svh-<n>` (n% of the small viewport, for a hero).

Removed in 0.5: `surface-tint`, `surface-soft`, `surface-emphasis`,
`border-accent`, `--shadow-elevated` (now `--shadow-raised`), `--font-ui`
(now `--font-body`), the px radius steps `10 15 20 30 5xl`, and the old
hand-picked palette.

## Adding a token

1. Does an existing token already hold this value (or one within a few
   percent)? Use it.
2. Is it used by more than one component? If not, it is a sign the design
   should use the scale.
3. Name it by the role it plays (`--color-border-subtle`), never by a
   component.
4. A colour goes through `theme/generate.js`: pick it from a ramp by
   contrast against what it sits on, add its pairs to
   `scripts/check-tokens.mjs`, and run `pnpm tokens`. Anything else is
   hand-written in `lib/tokens/scales.css` or `lib/tokens/motion.css`.
5. Run `pnpm check:tokens`, `pnpm lint` and `pnpm test`.
