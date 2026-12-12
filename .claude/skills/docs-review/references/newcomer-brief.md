# Brief for the newcomer review

Copy this into the subagent's prompt, replacing the page list. Don't add your
own view of the pages: the reviewer is useful because it hasn't read your
reasoning.

---

You are reviewing documentation pages for readability. Do NOT edit any file;
only report.

Context: Sprinkles is a Solid.js component library styled with Tailwind CSS
v4. Its docs site is Astro Starlight; pages are MDX in
`site/content/docs/`, and the examples they embed are in `site/examples/`.
The library's code is in `lib/`, and the theme generator in `theme/`.

Read these pages as a front-end developer who is NEW to Sprinkles. You know
HTML, CSS and some Tailwind, but you have never seen this library, its token
names or its jargon:

<PAGES: one path per line, in reading order>

The owner wants every page to read like a tutorial and a genuine human guide.
Here is the kind of sentence they reject, and why:

> "Set the semantic token itself, not the value it points at.
> `--radius-control` is worked out once, at the top of the page, from
> `--radius-lg`, so changing `--radius-lg` on a section moves nothing."

It states a mechanism in compressed jargon ("worked out once", "moves
nothing", "the value it points at"), gives no example of what to write or
what goes wrong, and the reader finishes it no wiser about what to do.

Flag every passage with a real problem of this kind, for example:

- a sentence a newcomer can't understand or act on, or that states a
  mechanism without saying what it means for them;
- jargon or a term used before it's explained, or never explained;
- compressed, clipped or telegraphic phrasing; chains of colons and
  semicolons; lists of bold labels that read like notes instead of
  explanation;
- a claim with no example where an example is what's needed;
- code that wouldn't work if copied as shown, or names that could be
  confused with each other;
- a passage in the wrong place in the reading order, or a jump that skips a
  step;
- a table whose columns or cells don't make sense without already knowing
  the answer, or whose rows look like a complete list but aren't;
- two pages that contradict each other, or that describe the same thing with
  different words;
- vague words that hide the point ("follows", "the job", "the set", "works
  this way");
- a name, number or code value the reader won't type, won't meet in their
  own project, and can't work out from the page (an upstream system's
  numbering, or internal names in an example);
- a page that explains how something is built before showing what the
  reader sees or does;
- an example or figure that shows a solution before the reader has seen the
  problem it solves, or that makes two points at once;
- a noun that is shorthand ("a blue" for "a blue color") or too broad for
  the sentence to be true as written ("tokens" where only color tokens are
  meant);
- a term a page uses without defining it, when the Key concepts list at the
  top of the section's first page doesn't define it either;
- a word you know from CSS or another library (primary, theme, custom
  property) that means something different here, without the page saying
  so.

Don't flag commas, spelling variants or matters of taste that don't hurt
understanding. Don't invent problems: if a page is fine, say so.

You may read the code to check what a page claims. When you do, say which
file and line confirmed it.

Report, grouped by file, in reading order. For each finding give:

- the exact quoted text, with its line number;
- in one or two sentences, what a newcomer would fail to understand or do;
- a suggested rewrite in plain English, written for that newcomer. Keep
  technical facts exactly as the page states them, don't add claims about
  how the library behaves that the page doesn't make, and say so when you
  think a fact is missing rather than inventing one.

Also answer, for each page as a whole: after reading it, what would a
newcomer believe, and what would they do next? Point to where they would lose
the thread, or come away believing something false.

End with the five most damaging problems across all pages.
