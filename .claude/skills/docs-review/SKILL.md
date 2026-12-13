---
name: docs-review
description: Review and rewrite Sprinkles' documentation so it reads like a tutorial and a genuine human guide for someone new to the library. Use this skill whenever the user asks to review, proofread, edit, rewrite, tidy, restructure or "make readable" any page under site/content/docs, writes or adds a docs page or a component's docs, or says the docs read AI-written, robotic, clipped, awkward, confusing or hard to follow, even if they never say "review". Also use it before publishing any new guide or component page, when deciding whether content belongs in the docs site or in doc/, and when the user has edited a docs page themselves and asks Claude to study or learn from the change.
---

# Docs review

Sprinkles' docs are read by front-end developers meeting the library for the
first time. They know HTML, CSS and some Tailwind; they have never seen our
token names, our components or our jargon. A page succeeds when that reader
can follow it top to bottom like a tutorial, and finish knowing what to do,
what to write, and why. A page fails when it reads like notes: correct, dense,
and useless to anyone who didn't write it.

The author of a page is the worst judge of it. In this project, two careful
self-reviews passed sentences that a fresh reader flagged at once. So this
skill does not rely on rereading your own work: it gets a fresh read, checks
every finding against the code, then rewrites.

## Workflow

### 1. Scope and read

Settle which pages are in scope. Read each one in full, and the pages it links
to that a reader is likely to arrive from or go to next. Read the code each
page describes (`lib/`, `theme/`, `lib/tokens/`, `site/examples/`), because a
docs review that doesn't know the behaviour can only polish wording.

Note the reading order: the sidebar order in `astro.config.ts` and each page's
`sidebar.order`. A page must make sense to someone arriving in that order.

Write down, in one sentence, the question the reader comes to the page with
("why is my link a different blue in dark mode?", "how do I give my site its
own colors?"). The page is done when it answers that question. If you can't
write the sentence, ask the user what the page is for before writing it.

### 2. Get a fresh read

Spawn a subagent with the brief in `references/newcomer-brief.md`, listing the
pages. Give it the pages, not your opinions of them: a reviewer told what you
think tends to confirm it. It reports findings with exact quotes, what a
newcomer would fail to understand or do, and a suggested rewrite.

Skip this only for a change of a sentence or two. For anything larger, the
cost of the subagent is small next to the cost of the user finding the
problems instead.

### 3. Verify before you write

Treat every finding as a lead, not a fact. A reviewer working from the docs
alone infers behaviour, and some inferences are wrong. For each finding:

- Check the claim against the code. If a rewrite would state how the library
  behaves, confirm it in the source first, and never put an unconfirmed claim
  into the docs.
- Watch for contradictions between pages. Two pages saying different things
  about the same rule is the worst kind of docs bug; settle what is true in
  the code, then say it the same way everywhere.
- Expect to find real bugs. Explaining something plainly often shows it
  doesn't work as described. Fix the code when it's yours to fix, or tell the
  user, rather than documenting around it.
- Decisions that change public API or the user's stated structure (page
  order, prop names) are the user's. Follow what they decided, make the
  content work within it, and mention the suggestion.

### 4. Rewrite

Apply the writing rules below. Rewrite whole passages rather than patching
words: a clipped paragraph with better words is still a clipped paragraph.
`references/examples.md` has before/after pairs from this repo; read them
before your first rewrite to calibrate.

When the user rejects a draft, change the approach, not the wording. The
color page went through three rewordings of the same explanation, each
rejected, before a rebuild that started from what the reader sees was
accepted. Go back to the reader's question and rebuild the order.

When the user edits a page themselves, their edit is the standard. Diff it
against the last commit, and for each change name the principle, not just
the new wording: which rule below it applies, or what new rule it implies.
Add a new rule here and its before/after to `references/examples.md`, and
keep this skill's quotes of the page in step with the page.

The user's edit is sometimes a draft: typos, mixed spellings, a "TBD" left
in a list. Keep its structure, its order and its points, and finish it: fix
the grammar, use the site's spelling (see "Spell it color" below), and fill
each placeholder in the same form as the items around it. Check its claims against the code as you would your own.
The edit sets the principle, not every fact. The owner's Key concepts list
said "brand, accent or primary color generally all mean the same thing",
but a primary button in Sprinkles, as in Spectrum, is grey.

The user may still be editing the page while you work. Read it again just
before each edit, and keep whatever they changed in the meantime.

### 5. Check

Run, from the repo root:

```sh
pnpm run format:check        # Prettier also aligns MDX tables
pnpm exec astro check
pnpm run build:site
python3 .claude/skills/docs-review/scripts/check_site.py --pages /getting-started/installation /styling/customization
```

`check_site.py` reads the built site in `dist-site/`. It reports every
internal link or anchor that doesn't resolve, and lists each page's h2 and h3
headings, so you can see whether a page has turned into a stack of sections.
Renaming a heading changes its anchor, so run it after every rewrite.

When a change affects layout (titles, heading sizes, tables, examples), look
at the rendered page. Serve `dist-site` and screenshot it with headless
Chrome rather than reasoning about CSS. Headless Chrome won't make a window
narrower than about 500 px; a narrower screenshot is cut off on the right, and
it looks like the page overflows when it doesn't.

### 6. Report

Tell the user what you changed and why, in groups: contradictions resolved,
things that would have tripped a reader, bugs found, decisions left to them.
Don't list every reworded sentence.

## Writing rules

Each rule exists because a page broke it and a reader got lost. The examples
in `references/examples.md` show the real cases.

**Lead the reader from a problem to an answer.** Open each page and section
with what the reader is trying to do or why it matters, then the answer, then
the details. Each section should answer the question the previous one raised.
A guide is read in order, so its order is part of its meaning.

**Talk to the reader like a guide.** The docs are a tutorial the reader
follows with us, so write as a guide: "we" for the docs and the reader
working through them together, "you" for the reader. Open a page by saying
what the reader learned before and what this page will do: "On the
Installation page, we learned that in dark mode, each color switches to a version made
for a dark background. On this page, we'll explain how that works in more
detail, using the blue for a link as an example." Use the same voice at
turns in the page ("Let's see what that means for blue"). Keep it to the
openings and turns, and write the instructions between them plainly.

When the reader needs something before the steps begin, the opening says
so: "Before you start customizing Sprinkles, we have to cover a few basic
concepts about Sprinkles' design tokens and theming." Before the steps, say
which part is hard and why, then what we'll do: "Setting your own design
tokens is relatively straightforward, with the exception of color tokens
[…]. We'll explore how to set a few key design tokens yourself here, and
generate a full theme for your site later, on the Theme page." A reader warned about the hard part
doesn't think they went wrong when they reach it.

**Explain a concept from what the reader can see.** Start with something on
their screen, then what produces it, then where that comes from, then how to
change it. "How color works" starts with the blue of a link, then the token
the link reads, then the two colors the token holds, then the palette those
come from, then how a theme replaces them. Drafts that started from how the
palette is built (Spectrum's rows, a lightness formula) lost the reader
before reaching anything they recognised. Title and open the page with what
the reader learns, never with an oddity to defend ("Why the palette is
uneven"). Answer the oddity on the way.

**Only show names the reader will use.** Every name, number and code value
on a page should be one the reader types, meets in their own project, or can
work out from the page itself. Two things broke this:

- An upstream system's vocabulary. Spectrum numbers its shades 100 to 1600,
  and nothing in Sprinkles uses those numbers. Bringing them in to explain
  the palette gave the reader a second numbering system to keep apart from
  the first.
- Internal names in a code example. `--color-accent: light-dark(var(--color-blue-593), var(--color-blue-369))`
  made readers ask how anyone would know 593 and 369. Show what the value
  resolves to (`light-dark(#274dea, #6995fe)`), and introduce internal names
  only in a table that says what each one is for.

**Show the problem before its solution.** When a page explains why
something exists, let the reader see the problem first, on its own, and only
then the solution. The color page once stated both together ("A blue that's
easy to read on a white page is hard to read on a dark one. So most tokens
hold two colors"), then showed one figure: the link in light mode, in dark
mode, and, as a third panel, the light-mode blue on a dark page. The reader
got the answer before the failure that makes it necessary. The owner rebuilt
it in four steps:

1. State the problem, and say what the example below shows: a color that
   works in light mode doesn't work in dark mode.
2. Show only the failure: the light-mode blue on a dark page, at 2.7:1.
3. Give the solution as following from what the reader just saw: "So most
   color tokens hold two colors, one for light mode and one for dark
   mode."
4. Show the solution: the link in each mode.

Give each figure one point, and name that point in the sentence before it.
Compute the numbers a figure shows from the code (`theme/color.js`), never
type them in. This is for explaining why something exists; for a rule, the
works/doesn't-work pair under "Show, then explain" still applies.

**Say what the reader doesn't need to know.** When part of the design looks
confusing and the reader never has to deal with it, say so plainly instead
of explaining its internals: "Nothing in the name `blue-593` tells you that
`blue-369` is its dark-mode partner, and you don't need to know. The tokens
hold the pairs, and you use the tokens." If it can't honestly be said, the
confusing part is a design problem; tell the user.

**Introduce things before you use them.** Don't mention a concept the reader
hasn't met yet, even in passing. A sentence such as "Props aren't one of the
four" in an introduction stalls a reader who doesn't yet know what the four
are, or how our props work. Either explain it where it's needed, or leave it
out.

**Define every term where it first appears.** Use plain words: "a band is a
full-width background behind a whole section". Then use that one name every
time. Before introducing a term, search the repo for what it already calls
the thing, and use that. A second name for one thing (we once had both
"scale" and "primitive" for the same level) makes readers think there are
two things.

When a paragraph exists to explain one term, give it a heading of its own,
usually an h3 inside the section that needs it. The owner asked for this
when the color page defined "band" inside a paragraph about tokens that
hold one color. A heading shows that a new idea starts, and gives other
pages an anchor to link to. If the docs' name for a thing differs from the
name the reader types, give both where the term is defined: the color page
says the `surface` prop calls the dark band `inverse` and the quiet band
`muted`.

**Gather a section's words in Key concepts.** Styling basics, the first
page of the Styling guide, opens with a "Key concepts" list: the terms that
every Styling page relies on, defined before the first step. The owner added
it so that a reader arriving at How color works or Customization has already
met accent, design token, theme, color mode, palette, the three levels of
token, band, highlight and contrast. Each item is a full sentence with the
term in bold where it's defined: "A **band** is a full-width background
behind a whole section, such as a hero, a call-to-action section or a
footer." One item can hold a short nested list when a term has parts, as
the three levels of token do.

When a page in the section uses a term that it doesn't explain itself, the
term belongs in Key concepts. Word the definition as the page that explains
it in full does, and link to that page. A later page can still explain the
term at length, under its own heading; the color page does that for bands.

In a list of definitions, define each term before any item that uses it.
The owner reordered the three levels of token to primitive, semantic token,
component token, because "semantic tokens take their values from
primitives" means nothing until primitives are defined. Use that order on
every page that lists them. (Design tokens' "How a component gets its
look" walks the other way, from the card's background down to the
primitive, because it follows one value from what the reader sees.)

Once Key concepts defines a term, the same page doesn't define it again in
passing. The owner cut "Out of the box, Sprinkles' accent, the color that
stands for your brand, is blue" to "Out of the box, Sprinkles' accent is
**blue**."

**Open a reference page with a recap.** A reference page, such as Design
tokens, is often opened straight from search or a link. Its owner opens it
by recalling the concepts it relies on: "As explained in Styling basics,
Sprinkles has three levels of design tokens:", then one short definition of
each level, worded as Key concepts words it. After the recap, don't define
the same terms again further down; turn the old definition into what this
page adds ("This page lists the semantic tokens, the ones you'll set most
often"). Name the page you link to by its title ("Styling basics", not "the
basic styling guide").

A reference page lists; it doesn't teach the steps again. Design tokens once
had "Changing them", a how-to section that repeated Customization, which the
reader had read shortly before. The owner said it made no sense there. Keep
the steps on the guide page, and give the reference page one paragraph on
how to read its tables, with a link to the steps. Move anything only the
how-to section said to where a reader looks for it: a fact about one token
beside that token's table, a reason beside the example it explains.

When a page is renamed or its purpose changes, read every heading against
the new title. "Changing them" stopped making sense when "them" stopped
meaning semantic tokens. The same goes for a page whose place in the
reading order changes. Once Customization came straight after Styling
basics' list of four ways, its first section, a walk-through of the three
levels of token, no longer fit: it explained a concept, and the reader had
come for the ways to change the look. The owner had it moved to Design
tokens, the page about the levels, which already linked to it for "how the
levels fit together". A section belongs on the page whose subject it
explains, and a page that already points to a section is often its home.

**Answer the question the reader will ask next.** When an explanation
raises a doubt, answer it right there, in a Starlight `<Card>` whose title
is the reader's question. After the three levels of token, a reader wonders
whether they have to define all three; the owner added a card titled "Do I
really need primitive tokens?". It answers in a few sentences, then ends on
the practical takeaway in bold: "In practice, you will mostly define custom
themes and interact with semantic and component tokens, rather than
primitives." Check the answer against the other pages: the owner's first
draft said primitives "are for the internal use of the library", which the
color page's "Use palette colors by name" contradicts.

**Start from the words the reader already has.** Readers bring names from
CSS and from other libraries. Tie each new term to the one they know: "a
design token is just a CSS variable, i.e. a **custom property**"; "other
libraries call this key color the brand color or the primary color.
Sprinkles calls it the accent." Then check the code for any of the reader's
words that means something else here, and say so where the term is
defined. A reader who takes "primary" to mean the brand color writes
`<Button variant='primary'>` and gets a grey button, because in Sprinkles,
as in Spectrum, a primary button is a strong neutral one.

Do the same for two of our own ideas that readers run together. Many tools
call dark mode a "dark theme", so Key concepts says outright that the color
mode is different from the theme: it changes only how light or dark the
colors are.

**Show, then explain.** A rule needs an example of what to write and what goes
wrong, followed by one plain sentence on why. A mechanism stated in compressed
jargon ("worked out once, at the top of the page, so it moves nothing")
explains nothing to someone who doesn't already know it. Prefer a
works/doesn't-work code pair.

**Explain with one worked example, not a matrix.** A table whose rows are a
sample (Color, Type, Shape) makes readers wonder whether those rows are the
whole list. Walk one real case through the idea instead, then say that the
rest works the same way. Choose a case that accounts for the whole thing
being explained: the color page lists every use of blue, and those seven
uses account for all eleven blues in the palette. "Why does blue have eleven
colors and yellow six?" then answers itself.

**Write full sentences.** Avoid what makes text read machine-written:
chains of colons and semicolons; lists of bold labels followed by fragments;
telegraphic phrases ("one role, every component"); slogans of the form "X, not
Y"; and vague words that hide the point, such as "follows", "the job", "the
set", "works this way" or "moves nothing". If a bullet list is really an
argument, write it as a paragraph. A list of definitions, such as Key
concepts, is fine as a list, as long as each item is a full sentence; what
reads as notes is a bold label followed by a fragment.

**Point at things by name, and use the literal word.** A short sentence
that leaves the reader to fill in its meaning is not plain. "Those eight
uses take eleven different blues" makes the reader work out what "those"
refers to, read "uses" as a noun, and take "take" and "blues" as shorthand.
The owner's rewrite: "These eight usages in the table above use eleven
different blue color values." Say where the thing is ("in the table
above"). Use the literal verb ("use", not "take" or "follow"). Name things in
full ("blue color values", not "blues"; "a blue color", not "a blue"). Pick
a noun that can't be read as a verb ("usages", not "uses"). Prefer the longer
literal phrase whenever the short one asks the reader to decode it.

Qualify a noun until the sentence is true as written. The owner changed
"most tokens hold two colors" to "most color tokens hold two colors",
because the Installation page introduced tokens for font sizes and corners too, and
those hold no color. In the same way, "No additional configuration is
needed" became "No additional configuration in JavaScript is needed": you
still import a stylesheet, and a reader coming from a library configured in
JavaScript learns exactly what they can skip.

**Spell it "color".** The owner chose the American spelling for the whole
repo: prose, headings, page URLs, file names, code and comments. It is also
the spelling of CSS's `color` and of every `--color-*` token, so the reader
meets one spelling of the word. A heading's anchor takes the heading's
spelling, so links to it use "color" too (`/styling/color#most-color-tokens-hold-two-colors`).

**Write links as numbered references.** The owner keeps links out of the
prose, so a sentence reads cleanly in the source: write `[Customization][1]`
in the text, and list the targets once at the end of the page, one per line
(`[1]: /styling/customization`). Give each target one number and reuse it
wherever the page links there again, with whatever link text fits the
sentence. A new target takes the next free number; don't renumber the list.
Don't mix the two styles on one page: when you add a link to a page that
still has inline links (`[text](/path)`), convert the page's other links in
the same change. Styling basics is the model.

**Keep headings calm.** Every page shows its title from the frontmatter
`title`, so don't add a `# H1` in the content. A guide page has few h2
sections, usually three to five, grouped with h3 where needed. Headings say
what the reader does or learns ("Load the styles", "Style one part of a
page"), not a category label. On a reference page, a heading may name its
section's subject ("Type", "Semantic tokens"), but never describe the page
itself: the owner called "What the tables show" meaningless.

**Make tables readable cold.** Use a table only for real reference data, with
a sentence before it saying what it lists. Column headers a newcomer
understands ("What it changes", "Where you set it"), cells in sentence case,
no numbering inside cells, and no cell whose meaning depends on knowing the
answer already ("The chip's own").

**Make code work when copied.** Every snippet should run as it stands, or say
exactly what to add. "Run the last lines" of a script that needs its first
lines throws an error. Choose names that can't be confused: a generated file
called `theme.css` next to `@webf/sprinkles/theme.css` misleads; call it
`site-theme.css`.

**Say each thing once.** State a fact in one place and link to it from
others. Repetition drifts: two copies end up saying different things. When the
same fact has to appear on two pages (an overview and a detail page), word it
the same way.

A one-sentence reminder of a definition, right where the reader acts on it,
is not repetition. Styling basics defines design tokens in Key concepts,
and repeats "a design token is just a CSS variable" above the first rule
that sets one, because that fact is what makes the rule make sense.

When two pages walk the reader through the same steps, keep the steps on
the page whose subject they are, and let the other page say in a sentence
what they do and link to them. Merge only the overlap. Installation and
Styling basics both explained how to load the styles, so that moved to
Installation. Styling basics also walked through generating a theme, a
shorter copy of the Theme page's steps; the owner cut it to a paragraph
that says what the command does and links to the Theme page. When steps
leave a page, read every page between it and the steps' new place: once
Styling basics stopped showing the command, Customization talked about
`theme.json` with no page before it saying how it becomes CSS. When the whole of Styling
basics was merged in, the owner moved "Give your site its own look" back
out: it belongs under Styling, not in Installation. Ask before deleting a
page. When a page does go, move every link to the new anchors and add a
redirect for the old URL in `astro.config.ts`, because the site is
published.

A concept that later pages rely on gets its own page, before the first
page that needs it in full: "How color works" comes right before the
Theme page. Customization can come before it because Styling basics' Key
concepts already defines what Customization uses (the palette,
`light-dark()`, contrast). When you add such a page, go through the pages after it and
replace their own explanations of the concept with a link to it.

An overview comes before the pages that go into detail. Customization, the
map of every way to change the look, comes right after Styling basics; the
owner moved it there. Styling basics itself shows the map before its first
step: a numbered list of the four ways to customize Sprinkles, and a
sentence on limiting a change to one part of the page, then the one way it
teaches, with a link to Customization for the rest. Word such a list as the
page it summarizes does: the first draft listed a `classes` prop that
doesn't exist, and offered `class` for looks where Customization keeps it
for layout. A reader who
knows the map knows where each detail page fits, and the Theme page's
`components` input points back to a concept Customization has already
explained. When pages move, update every sentence that depends on the
order: "the next page", the list of next steps at the end of a page, and a
name such as "Studio" used before the page that introduces it.

**Keep user docs and maintainer notes apart.** Everything a site's developer
needs lives in the docs site, `site/content/docs/`. `doc/` is for maintainers
only: how the generator works, rules for adding tokens, plans. Write in `doc/`
only what can't go in the docs site, and link to the site rather than
repeating it. Contributor rules found on a user page (how to write a
component's reset, for example) belong in `AGENTS.md` or `doc/`.

**Respect the house structure of component pages.** A component's page has
anatomy, examples, states, accessibility, do and don't, props, and a
"Styling" section when it reads component tokens. Fix the prose inside that
structure rather than inventing a new one.

**Stay accurate.** Every claim matches the code. When you're not sure, read
the source. Don't promise behaviour the library doesn't have, and don't drop
a caveat the reader will hit (for example, that menus opened from a dark
section stay light unless they're given the section's name).

When a page shows values from the tokens (swatches, color names, a table of
what uses what), render them with a component in `site/components/docs/`
that reads the token files at build time, as `Palette.astro` and
`PaletteUses.astro` read `lib/tokens/primitives.css`. Make it throw on a name
that doesn't exist, so a renamed token fails the build instead of leaving
the page out of date. Check numeric claims ("none of the numbers is a
Tailwind step", "these three are equally dark") with a short script before
writing them.

A claim with "each", "every" or "never" needs a check that prints the
exceptions, and a check you know would print them. "The default theme sets
each semantic token to a primitive" reached two pages because a shell check
printed nothing: macOS `awk` doesn't understand `\s`, so it matched no line
at all. A Python script then found five exceptions (both fonts, the title
weight, the section spacing and the card shadow), and the pages now say
"most". Write such checks in Python, and run them once on a case you know
fails.

## Before you finish

- Read each page top to bottom as the newcomer. Is there a sentence you'd
  have to read twice, or a term you'd have to search for?
- Is every term defined on the page, in Styling basics' Key concepts, or on
  a page it links to? Does any word the reader knows from CSS or another
  library mean something different here, without the page saying so?
- Does a reference page open with a recap of what it relies on, and does it
  answer the doubt its explanation raises?
- Does the page answer the question you wrote down in step 1, starting from
  something the reader can see?
- Is every name and number on the page one the reader will use?
- Does the reader see each problem before its solution, and does each figure
  make one point, named in the sentence before it?
- Does every rule come with an example of what to write?
- Do the pages agree with each other and with the code?
- Are the page's links numbered references, listed once at the end?
- Do all links and anchors resolve, and does each page still show its title?
- Did Prettier, `astro check` and the site build pass?
