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

This passage has since moved from Design tokens to Customization's "Style
one part of a page", where the same pair uses `--radius-surface` and
`--radius-2xl` (see "A how-to section on a reference page" below).

## A matrix where one example would do

Before: a table headed "Primitive: raw values | Semantic: one role, every
component | Component: one component", with rows Color, Type and Shape. Readers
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
>    palette, a raw color value.
>
> Sizes and corners work the same way. …

## A table that loses its meaning

Before:

| Way             | Changes                                                             | Set in       | Checked                   |
| --------------- | ------------------------------------------------------------------- | ------------ | ------------------------- |
| 1. Theme inputs | a few brand decisions: accent, greys, fonts, radius, cards, density | `theme.json` | contrast, by construction |

After:

| Approach   | What it changes                                                                         | Where you set it |
| ---------- | --------------------------------------------------------------------------------------- | ---------------- |
| Your theme | Your brand: accent color, greys, fonts, how round corners are, card shadows and spacing | `theme.json`     |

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

> `highlight` | A bright second color, used only for the call-to-action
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

Before: one page said "Colors are always set this way" (through the theme);
a few paragraphs later, a CSS example set a color token on a section.

After, the same rule on every page: color values always come from the theme;
in CSS you may point a token at another color the theme made
(`var(--color-surface-muted)`), and nothing checks its contrast there.

## A second name for one thing

Before: the docs called the raw level of tokens "Scale" while the repo already
called it "primitive" (`primitives.css`, "palette primitive"), and "scale"
already meant the design scale. After: "primitive" everywhere.

## A concept explained from its internals

Before: a page titled "Color palette" that opened by defending the palette
("its rows have different lengths, and the numbers jump around"), then
showed:

> ```css
> --color-accent: light-dark(var(--color-blue-593), var(--color-blue-369));
> ```
>
> Spectrum gives each color two rows of 16 shades … The shades are numbered
> from 100 to 1600 in both rows. …
>
> An entry's number runs from 0 for white to 1000 for black: it's 1000 minus
> ten times the color's lightness, on a scale of 0 to 100.

Every fact was true. The owner's verdict: "How is someone going to know 593
and 369? Then you added 100 to 1600, which we don't even use." Three
rewordings of this order were rejected.

After: a page titled "How color works in Sprinkles", placed right after
Styling basics. It opens from what the reader sees:

> A Sprinkles component never names a color directly. A link doesn't say
> "blue". It uses `--color-accent`, a CSS variable named for what the color
> is for.

It then shows the light-mode blue failing on a dark page at 2.7:1, and then a
link in each mode, before any code. The code shows real values,
`light-dark(#274dea, #6995fe)`. Palette names appear only after that, in a
table of everything blue is used for, with each use's light-mode and
dark-mode color. That table accounts for all eleven blues, so the uneven
rows need no separate explanation. It ends with a works/doesn't-work pair:
`var(--color-accent)` changes with your theme, and `var(--color-blue-593)`
doesn't.

What changed: the order runs from what the reader sees to where it comes
from; every name is one they meet; the failure is shown, not described; and
one complete example replaced three abstract reasons.

## A page that doesn't talk to its reader

Before, opening "How color works in Sprinkles":

> Styling basics says that in dark mode, each color switches to a version
> made for a dark background. This page shows how that works, using the blue
> of a link as the example, and where Sprinkles' colors come from.

The owner's version, which every page now follows:

> On the Installation page, we learned that in dark mode, each color
> switches to a version made for a dark background. On this page, we'll explain how that
> works in more detail, using the blue for a link as an example, and see where
> Sprinkles' colors come from.

What changed: the page speaks to the reader as a guide ("we learned", "we'll
explain"), so it reads as the next step of a tutorial they're following, not
as a description of itself.

## A sentence the reader has to decode

Before, right after a table of everything blue is used for:

> Those eight uses take eleven different blues.

After:

> These eight usages in the table above use eleven different blue color
> values.

What changed: "those" became "the table above", so the reader knows where to
look; "uses", which reads like a verb, became "usages"; "take", a figure of
speech, became the literal "use"; and "blues", shorthand, became "blue color
values". The sentence is longer and nothing in it needs decoding.

## A solution shown before its problem

Before, in "How color works in Sprinkles":

> A blue that's easy to read on a white page is hard to read on a dark one. So
> most tokens hold two colors, one for light mode and one for dark mode.
> Here's `--color-accent` on a link in each mode, and what dark mode would
> look like without a color of its own:

followed by one figure with three panels: the link in light mode, the link in
dark mode, and the light-mode blue on a dark page at 2.7:1.

The owner's rewrite:

> A blue color that is easy to read on a white page is hard to read on a dark
> one. The following example illustrates the point where a color that works in
> light mode does not work in dark mode.

followed by a figure with one panel, the light-mode blue on a dark page at
2.7:1, and then:

> So most color tokens hold two colors, one for light mode and one for dark
> mode. Here's `--color-accent` on a link in each mode:

followed by a figure with two panels, the link in light mode and in dark mode.

What changed: the reader sees the failure on its own before being told the
fix, so "So most color tokens hold two colors" reads as the answer to what
they just saw. The old figure gave the answer first and the failure third, as
an afterthought ("and what dark mode would look like without …"). Each figure
now makes one point, and the sentence before it names that point. Two nouns
became literal as well: "a blue color" for "a blue", and "most color tokens"
for "most tokens", since tokens also hold font sizes and corners.

## A guide that starts the steps before the words

Before, opening Styling basics, the first page of the Styling guide:

> On the Installation page, we loaded Sprinkles' styles and saw how to turn
> on dark mode. On this page, we'll give your site its own look, first by
> setting a few design tokens to try it out, then by generating a theme.

The owner's version opens with the vocabulary instead:

> Before you start customizing Sprinkles, we have to cover a few basic
> concepts about Sprinkles' design tokens and theming.
>
> ### Key concepts
>
> - The library works with one key color, which represents your brand.
> - […]
> - A **theme** is a collection of design token values that gives your site
>   a consistent look and feel.
> - The default theme supports both light and dark color modes. […]
> - **Color mode** is different from the theme itself. Color mode only
>   affects the lightness or darkness of the colors, not the overall design
>   system.

and, after the list, says what's hard before the steps start:

> Setting your own design tokens is relatively straightforward, with the
> exception of color tokens: most of them need a color for each mode, and
> text on both colors needs enough contrast. We'll explore how to set a few
> key design tokens yourself here, and generate a full theme for your site
> later, on the Theme page.

What changed: the reader gets every word the Styling guide relies on before
the first step, each in one full sentence with the term in bold, so later
pages can use those words without stopping. Two ideas readers run together,
theme and color mode, are kept apart in so many words. The owner's draft
ended with "The band TBD"; the remaining terms (palette, the three levels of
token, band, highlight, contrast) were filled in the same form, each worded
like the page that explains it in full.

## A familiar word that means something else here

The owner's draft of Key concepts said:

> The **brand**, **accent** or **primary color** generally all mean the same
> thing: the key color that represents your brand.

That's true in many libraries, and wrong in Sprinkles and Spectrum, where
`<Button variant='primary'>` is a strong grey button. After:

> - Other libraries call this key color the **brand** color or the
>   **primary** color. Sprinkles calls it the **accent**, as Adobe Spectrum
>   does, and its design token is `--color-accent`.
> - In Sprinkles, as in Spectrum, **primary** means something else. A
>   primary button, `<Button variant='primary'>`, is a strong grey button for
>   an important action, and it doesn't use your brand color. For a button
>   in your brand color, use `<Button variant='accent'>`.

What changed: the reader's word is kept, so they can map what they know,
and the page says where that word stops applying, with the code that would
otherwise surprise them. The owner's draft set the principle; the code
settled the fact.

## A new term tied to one the reader knows

Added by the owner, above the first rule that sets tokens:

> The key thing to remember is that a design token is just a CSS variable,
> i.e. a **custom property**.

What changed: "design token" is our word; "custom property" is CSS's. With
both, the `:root { --radius-control: 9999px; }` that follows reads as plain
CSS the reader already knows how to write.

## A reference page that starts without its context

Before, opening the page then called Semantic tokens:

> A semantic token is named after what a value is used for, never after a
> component. `--text-title` is the font size of titles such as a CTA card's.
> […]
>
> Each semantic token takes its value from a primitive, a step of one of
> Sprinkles' scales […]

The owner renamed the page Design tokens and opened it with a recap and an
answer to the doubt it raises:

> As explained in Styling basics, Sprinkles has three levels of design
> tokens:
>
> - **Primitive** tokens are the raw values for type, corners, spacing and
>   color. They are the building blocks for semantic and component tokens.
> - […]
> - **Semantic tokens** are named after what a value is used for, never
>   after a component. […]
> - **Component tokens** are named after the component they style.
>
> **Do I really need primitive tokens?** (a card)
>
> _An important thing to understand is that while building your own theme,
> the primitive tokens are purely optional and you never need to define
> them yourself. […]_
>
> **In practice, you will mostly define custom themes and interact with
> semantic and component tokens, rather than primitives.**

What changed: a reader who lands on the page from search gets the three
levels before the tables, in the order they build on each other. The card
answers the question the recap raises, and ends on what to do. The old
opening definition, now a repeat, became what the page adds: "This page
lists the semantic tokens, the ones you'll set most often."

Three facts in the draft were then checked against the code and the other
pages:

- "Semantic tokens take their values from primitives" became "in the
  default theme, most of them take their values from primitives". A
  generated theme writes color values straight into the tokens, and five
  default tokens (both fonts, the title weight, the section spacing and the
  card shadow) hold raw values.
- "Most of the component tokens take their values from semantic tokens"
  became "Unless you set one, most component tokens take their value from a
  semantic token". No component token is declared; each component falls back
  to a semantic token until a site sets it (`lib/tokens/components.css`).
- "The primitive tokens that Sprinkles provides are for the internal use of
  the library" contradicted How color works, which shows palette colors
  used by name, and the same page, which sets `var(--text-fluid-2xl)` in a
  section. It became Customization's wording: "You rarely need a primitive
  yourself, because the tokens cover almost everything."

## A how-to section on a reference page

Before: after the page was renamed from Semantic tokens to Design tokens, it
still had "## Changing them", with "For the whole site", "For one part of a
page" and "In your own markup". The owner: "This whole Changing them section
makes no sense here now."

Two things had gone wrong. "Them" had meant semantic tokens, and the new
title and recap now cover all three levels. And the section taught again
what Customization, then the page right before it in the sidebar, had
just taught: the same `theme.json` example, the same CSS on a section, and the
same works/doesn't-work pair.

After: the section is gone, and Design tokens is a reference again. It goes
from the recap to a short paragraph on what the tables show (the input that
sets each token, and the Tailwind class each token gives you), then to the
tables. The parts only it had moved to where a reader looks for them:

- The reason a primitive changed on a section doesn't reach cards moved to
  Customization, next to its own works/doesn't-work pair. Customization had
  linked to Design tokens for it. (It then said the change "does nothing";
  see "Two pages that disagreed about one rule" below.)
- The type tokens' line height and letter spacing companions moved next to
  the Type table, beside the related advice about `leading-*` classes.
- "Set a role's tokens together, and check their contrast" moved under the
  table of a role's tokens, which shows the group.
- The link to giving a section a theme of its own moved to Customization's
  sentence that nothing checks colors set in CSS.

## Two pages that disagreed about one rule

Before, Customization:

> Changing a primitive itself on a section does nothing: […]
> `--radius-2xl: 0.5rem;` /* Does nothing: cards don't read --radius-2xl. */
>
> Why the second line does nothing: `--radius-surface` is defined once, for
> the whole page, as a copy of `--radius-2xl`. By the time your section
> changes `--radius-2xl`, the copy has already been made.

The Theme page, two pages later, said the same change leaves a section
"half changed", and showed the fix. The code sided with the Theme page:
cards read `--radius-surface`, but IconTile and the icons in FeatureCard and
BenefitCard use `rounded-2xl` directly, so they do change.

After, Customization calls the line "Half works", names a component it does
change (an IconTile of size `xl`), and explains the mechanism in the Theme
page's words: "A token whose value uses `var()` gets its final value on
the element where it's written." It then links to the Theme page for
writing the semantic tokens again.

What changed: the claim was checked against every class in `lib/` that uses
the primitive, not just the component in the example. "Does nothing" was
true of cards and false of the page. The "copy" metaphor also went, because
it explained the same thing in a second set of words.
