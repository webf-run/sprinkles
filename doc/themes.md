# Themes

A site's theme is a few brand decisions in a JSON file. `sprinkles theme`
(`theme/cli.js`) turns them into every themed token, light and dark, checked
for WCAG 2.2 AA. The default theme in `lib/tokens/` comes from the same code
(`theme/generate.js`), fed `theme/default.json`. The docs page "Make a theme"
is the user's guide; this file is the reference.

## Inputs

All optional; a missing input keeps the default.

| Input       | Values                                       | Default        | Sets                                                                                                                      |
| ----------- | -------------------------------------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `accent`    | hex                                          | `#3b63fb`      | the `accent` role, `focus-ring`, `focus-ring-inverse`, `surface-accent`, and `surface-inverse` when `inverse` is `accent` |
| `highlight` | hex                                          | `#ffa213`      | the `highlight` role (the spark)                                                                                          |
| `neutral`   | `pure`, `warm`, `cool`                       | `pure`         | the greys: `neutral` role, surfaces, text, borders, `accent-subtle`, `highlight-subtle`                                   |
| `inverse`   | `neutral`, `accent`                          | `neutral`      | `surface-inverse`: gray-900, or step 1500 of the accent ramp                                                              |
| `scrim`     | hex                                          | `#000000`      | `scrim`                                                                                                                   |
| `fonts`     | `{ heading, body }` font stacks              | Georgia, Inter | `--font-heading`, `--font-body`                                                                                           |
| `radius`    | `none`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl` | `2xl`          | a card's corner; `--radius-xs` … `--radius-4xl` scale with it (nothing is written for `2xl`)                              |
| `cards`     | `flat`, `raised`                             | `flat`         | `--shadow-raised`: none, or Spectrum's ambient and key drop shadow                                                        |
| `density`   | `compact`, `default`, `roomy`                | `default`      | `--spacing-section`: 48–64, 64–96 or 80–128 px, fluid from 375 to 1440 px wide                                            |

The status roles and categorical colours are foundation: no input changes
them.

## How colours are picked

**Ramps.** Every colour comes from a ramp of 16 steps (100–1600), with a
light and a dark value per step. Spectrum 2 built every hue's ramp to the
same contrast against the page (white in light, gray-25 `#111111` in dark),
so `theme/spectrum.json` records those ratios per step.

- A colour that is a Spectrum swatch (its light value, exactly) uses
  Spectrum's own ramp for that hue. `#5d00b1` is purple-1200, so its hover
  is purple-1300.
- Any other colour gets a ramp from Leonardo
  (`@adobe/leonardo-contrast-colors`) at Spectrum's ratios, in OKLCH, keyed
  on the colour plus its hue and chroma at other lightnesses so the ramp
  stays vivid. The colour sits exactly on the step nearest its contrast.
- `neutral: pure` is Spectrum's gray ramp; `warm` and `cool` are Leonardo
  greys at OKLCH chroma 0.01 (hue 70 or 250) at Spectrum's gray ratios.
  gray-25 stays white and `#111111`.

**Steps.** Each token takes the first step, counting from a start step, that
passes its test. The surfaces tested are the page, `surface-muted` and
`surface-quiet` in light, and those plus `surface-raised` in dark.

| Token                       | Light                                                                                                                                                            | Dark                                                                |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| a role (`accent`, statuses) | from the colour's step (statuses: 900), darker, until 4.5:1 on every surface with white text                                                                     | from 900, lighter, until 4.5:1 on every surface with `#111111` text |
| `-hover`, `-down`           | one and two steps darker                                                                                                                                         | one and two steps lighter                                           |
| `-subtle-foreground`        | from the role's step until 4.5:1 on `-subtle` and every surface                                                                                                  | the same, in dark                                                   |
| `focus-ring`                | from max(800, accent − 200) until 3:1 on every surface                                                                                                           | from 800 until 3:1 on every surface                                 |
| `focus-ring-inverse`        | from 600, lighter, until 3:1 on both bands                                                                                                                       | (one value)                                                         |
| `highlight`                 | from the colour's step, lighter, until 4.5:1 on `surface-inverse`; hover one step lighter, down one darker; text gray-900 or white, whichever reads on all three | (one value)                                                         |

Greys map to fixed Spectrum steps, the same in every theme:

| Token                                     | Light          | Dark           |
| ----------------------------------------- | -------------- | -------------- |
| `surface`                                 | gray-25        | gray-50        |
| `surface-muted`                           | gray-50        | gray-25        |
| `surface-quiet`                           | gray-75        | gray-75        |
| `surface-raised`                          | gray-25        | gray-100       |
| `foreground-strongest`                    | gray-900       | gray-900       |
| `foreground-strong`, `foreground`         | gray-800       | gray-800       |
| `foreground-muted`, `foreground-subtle`   | gray-700       | gray-700       |
| `border-strong`                           | gray-600       | gray-600       |
| `border`, `border-muted`, `border-subtle` | 300, 200, 100  | 400, 300, 200  |
| `neutral`, `-hover`, `-down`              | 800, 900, 1000 | 800, 900, 1000 |
| `neutral-subtle`                          | gray-100       | gray-300       |
| `accent-subtle`, `highlight-subtle`       | gray-75        | gray-100       |

gray-600 is under 4.5:1 on gray-75, so the quietest text is gray-700.
Quiet fills are grey, never tinted: the rule "no tinted fills" is built in.

Status roles use Spectrum's blue, green, orange and red ramps, with subtle
fills at 200 (light) and 300 (dark). Categorical colours use each hue's
`<hue>-background-color-default` step, with white text where it reads and
dark text where it doesn't (yellow).

**Bands.** `surface-inverse`, `surface-accent` (the accent's light value),
`scrim` and the highlight are one value for both schemes. A scrim must keep
white text at 4.5:1 when laid at 56% over a white photo, the least a block
lays over one; a lighter scrim is an error.

## Output

- **Base** (`renderBase`, for `lib/tokens/`): one file per tier.
  - `primitives.css`: the Spectrum swatches used, as palette primitives
    `--color-<hue>-<shade>` where the shade is 1000 − 10 × L\* (moved up one
    if taken or if it's one of Tailwind's steps), with the Spectrum name in a
    comment.
  - `semantic.css` and `categorical.css`: the colour tokens referring to
    them.
  - `options.css`: fonts, section spacing and the radius scale, plus
    `--shadow-raised` in plain `:root`, outside `@theme`, because Tailwind
    writes a shadow token's value into its class.
- **Site** (`renderSite`, the CLI): only the tokens whose values differ from
  the default theme, as hex, on `:root` or `--selector`.

## Commands

| Command                                           | Does                                                                                                                                     |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `sprinkles theme x.json [--selector s] [--out f]` | Writes a site's theme to stdout or `f`.                                                                                                  |
| `pnpm sync:spectrum`                              | Reads the pinned `@adobe/spectrum-tokens` and writes `theme/spectrum.json`. Then run `pnpm tokens`.                                      |
| `pnpm tokens`                                     | Writes the generated files in `lib/tokens/` and `site/style/themes/<name>.css` from `<name>.json`.                                       |
| `pnpm check:tokens`                               | Fails if a generated file is stale, then checks naming, duplicates and every contrast pair, light and dark, for the base and each theme. |
| `pnpm test`                                       | Runs the generator's and the lint rule's tests.                                                                                          |

To update Spectrum: bump `@adobe/spectrum-tokens` (an exact version), run
`pnpm sync:spectrum && pnpm tokens`, and review the diff of `lib/tokens/`.
