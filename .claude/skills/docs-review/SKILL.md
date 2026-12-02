---
name: docs-review
description: Review and rewrite Sprinkles' documentation so it reads like a tutorial and a genuine human guide for someone new to the library. Use this skill whenever the user asks to review, proofread, edit, rewrite, tidy, restructure or "make readable" any page under site/content/docs, writes or adds a docs page or a component's docs, or says the docs read AI-written, robotic, clipped, awkward, confusing or hard to follow, even if they never say "review". Also use it before publishing any new guide or component page, and when deciding whether content belongs in the docs site or in doc/.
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

### 5. Check

Run, from the repo root:

```sh
pnpm run format:check        # Prettier also aligns MDX tables
pnpm exec astro check
pnpm run build:site
python3 .claude/skills/docs-review/scripts/check_site.py --pages /styling/basic /styling/customization
```

`check_site.py` reads the built site in `dist-site/`. It reports every
internal link or anchor that doesn't resolve, and lists each page's h2 and h3
headings, so you can see whether a page has turned into a stack of sections.
Renaming a heading changes its anchor, so run it after every rewrite.

When a change affects layout (titles, heading sizes, tables, examples), look
at the rendered page. Serve `dist-site` and screenshot it with headless
Chrome rather than reasoning about CSS.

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

**Show, then explain.** A rule needs an example of what to write and what goes
wrong, followed by one plain sentence on why. A mechanism stated in compressed
jargon ("worked out once, at the top of the page, so it moves nothing")
explains nothing to someone who doesn't already know it. Prefer a
works/doesn't-work code pair.

**Explain with one worked example, not a matrix.** A table whose rows are a
sample (Colour, Type, Shape) makes readers wonder whether those rows are the
whole list. Walk one real case through the idea instead, then say that the
rest works the same way.

**Write full sentences.** Avoid what makes text read machine-written:
chains of colons and semicolons; lists of bold labels followed by fragments;
telegraphic phrases ("one role, every component"); slogans of the form "X, not
Y"; and vague words that hide the point, such as "follows", "the job", "the
set", "works this way" or "moves nothing". If a bullet list is really an
argument, write it as a paragraph.

**Keep headings calm.** Every page shows its title from the frontmatter
`title`, so don't add a `# H1` in the content. A guide page has few h2
sections, usually three to five, grouped with h3 where needed. Headings say
what the reader does or learns ("Load the styles", "Style one part of a
page"), not a category label.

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

## Before you finish

- Read each page top to bottom as the newcomer. Is there a sentence you'd
  have to read twice, or a term you'd have to search for?
- Does every rule come with an example of what to write?
- Do the pages agree with each other and with the code?
- Do all links and anchors resolve, and does each page still show its title?
- Did Prettier, `astro check` and the site build pass?
