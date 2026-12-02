# Before and after

Real passages from Sprinkles' Styling guide, as first written and as
rewritten after review. Each "before" was technically correct; each failed a
reader new to the library.

## A mechanism instead of an instruction

Before:

> Set the semantic token itself, not the value it points at.
> `--radius-control` is worked out once, at the top of the page, from
> `--radius-lg`, so changing `--radius-lg` on a section moves nothing.

After:

> Set the tokens listed on this page, because those are the ones components
> read. Changing the primitive behind one, such as `--radius-lg`, does nothing
> inside a section:
>
> ```css
> .pricing {
>   /* Works: every button and field inside .pricing becomes a pill. */
>   --radius-control: 9999px;
>
>   /* Does nothing: buttons and fields don't read --radius-lg. */
>   --radius-lg: 9999px;
> }
> ```
>
> Why the second line does nothing: `--radius-control` is defined once, for
> the whole page, as a copy of `--radius-lg`. By the time your section changes
> `--radius-lg`, the copy has already been made.

What changed: the reader sees what to write and what fails, then gets the
reason in everyday words ("a copy", "already been made").

## A matrix where one example would do

Before: a table headed "Primitive: raw values | Semantic: one role, every
component | Component: one component", with rows Colour, Type and Shape. Readers
asked whether those three rows were the only kinds of token.

After:

> Tokens come in three levels, and each one takes its value from the level
> below it. Follow the background of a CtaCard, the call-to-action card, down
> through them:
>
> 1. The card's background is `--cta-card-fill`, a **component token**. It
>    belongs to CtaCard alone. Unless you set it, its value is
>    `var(--color-surface-quiet)`.
> 2. `--color-surface-quiet` is a **semantic token**, named for what it's used
>    for rather than for a component: the soft grey that sets a section apart
>    from the page. …
> 3. `--color-gray-42` is a **primitive**: one of the greys in Sprinkles'
>    palette, a raw colour value.
>
> Sizes and corners work the same way. …

## A table that loses its meaning

Before:

| Way             | Changes                                                             | Set in       | Checked                   |
| --------------- | ------------------------------------------------------------------- | ------------ | ------------------------- |
| 1. Theme inputs | a few brand decisions: accent, greys, fonts, radius, cards, density | `theme.json` | contrast, by construction |

After:

| Approach   | What it changes                                                                          | Where you set it |
| ---------- | ---------------------------------------------------------------------------------------- | ---------------- |
| Your theme | Your brand: accent colour, greys, fonts, how round corners are, card shadows and spacing | `theme.json`     |

followed by a paragraph saying the point of the table: start at the top, and
move down only when the approach above can't do what you need.

What changed: no numbers in cells, plain column headers, sentence case, and
the main meaning stated in prose instead of left to the reader.

## A concept the reader hasn't met

Before, in the introduction of the Customization page:

> Props aren't one of the four. They say what one component is (`variant`,
> `size`) and mean the same on every site.

After: removed. A newcomer reading the introduction doesn't yet know the four
ways or how our props work, and the page doesn't need the point.

## Notes instead of explanation

Before:

> - **You decide per overlay.** A dark hero with a light menu is a common
>   design: an overlay without `tokens` keeps the site's values.
> - **One overlay alone.** The name works without a section too:
>   `[data-tokens='pricing']` changes one tooltip.

After:

> Leaving the name off is a choice too. A dark hero with a light menu is a
> common design, and an overlay without a name keeps the site's look.
>
> The name doesn't need a section. Give a single tooltip a name, write a rule
> for it, and only that tooltip changes.

## Jargon never explained

Before:

> `highlight` | The spark: the call to action on the dark band
> (`variant='highlight'`).

After:

> `highlight` | A bright second colour, used only for the call-to-action
> button on the dark band (`<Button variant='highlight'>`).

Also: "band", "surface" and "inverse" got one plain definition each, where
they first appear.

## Code that breaks when copied

Before, after a script that defines `Key` and `applyScheme`:

> Run the last lines in a small inline script in `<head>`, before the page
> paints.

After:

> Put the whole snippet in an inline `<script>` in `<head>`, so a returning
> visitor's choice applies before the page appears, without a flash of the
> wrong scheme. Then call `setScheme` from your toggle.

## Two names that collide

Before: the generated theme was `src/styles/theme.css`, and the Tailwind setup
imported `@webf/sprinkles/theme.css` right next to it.

After: the generated file is `site-theme.css` in every example, and the page
says which file is whose.

## Pages that contradict each other

Before: one page said "Colours are always set this way" (through the theme);
a few paragraphs later, a CSS example set a colour token on a section.

After, the same rule on every page: colour values always come from the theme;
in CSS you may point a token at another colour the theme made
(`var(--color-surface-muted)`), and nothing checks its contrast there.

## A second name for one thing

Before: the docs called the raw level of tokens "Scale" while the repo already
called it "primitive" (`primitives.css`, "palette primitive"), and "scale"
already meant the design scale. After: "primitive" everywhere.
