# `@webf/sprinkles`

Solid.js components for websites and admin apps, styled with Tailwind CSS v4.
The design system is inspired by Adobe Spectrum 2: semantic tokens, one size
scale, every state designed, and accessibility built in. Interactive
components are built on [Ark UI](https://ark-ui.com).

```sh
npm install --save @webf/sprinkles
```

Documentation, with every component and block: <https://sprinkles.webf.run>.

## Requirements

Components are published as uncompiled Solid JSX (`dist/index.jsx`, under the
`solid` export condition), so the same build works for client rendering, SSR
and hydration. It needs Solid 2 (`solid-js` and `@solidjs/web`), and your bundler must compile Solid JSX
from dependencies: the Solid plugins for Astro, SolidStart, Vite and Rsbuild
do this out of the box.

Colors use CSS `light-dark()`, so build for Chrome and Edge 123, Firefox 128
and Safari 17.5 or later. Vite 8 and Rsbuild target older browsers by
default and rewrite `light-dark()`, which breaks every color; see
[Installation](https://sprinkles.webf.run/getting-started/installation#build-for-current-browsers).

## Styles

With Tailwind v4 in your app, import the tokens after Tailwind; Sprinkles'
classes are found automatically:

```css
@import 'tailwindcss';
@import '@webf/sprinkles/theme.css';
```

Without Tailwind, import the precompiled `@webf/sprinkles/style.css`.

Give a site its own look with a theme generated from a few brand decisions;
see [Generate a theme](https://sprinkles.webf.run/styling/generate-theme).

## Light and dark

Every component supports both. Light is the default; opt in to dark with
`color-scheme` on `<html>` (or any element, for a dark subtree):

```css
/* Follow the system setting (Tailwind: class="scheme-light-dark" on <html>) */
html {
  color-scheme: light dark;
}

/* Or always dark (Tailwind: class="scheme-dark") */
html {
  color-scheme: dark;
}
```
