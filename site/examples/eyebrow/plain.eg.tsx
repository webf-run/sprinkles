import { Eyebrow } from '@webf/sprinkles';

// In a site, these go in the theme's `components` section (or a CSS rule),
// once for every eyebrow. Inline here to show them.
const Plain = {
  '--eyebrow-color': 'var(--color-accent)',
  '--eyebrow-fill': 'transparent',
  '--eyebrow-border-color': 'transparent',
  '--eyebrow-padding': '0',
  '--eyebrow-text': 'var(--text-fluid-xs)',
  '--eyebrow-text--line-height': 'var(--text-fluid-xs--line-height)',
  '--eyebrow-text--letter-spacing': 'var(--text-fluid-xs--letter-spacing)',
  '--eyebrow-text-transform': 'uppercase',
};

export default function Example() {
  return (
    <div style={Plain} class='flex flex-col items-start'>
      <Eyebrow class='mb-3'>Admissions 2027</Eyebrow>
      <h2 class='m-0 font-heading text-title font-title text-foreground-strongest'>
        Study pharmacy in the heart of the city
      </h2>
    </div>
  );
}
