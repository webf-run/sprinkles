import { CtaCard } from '@webf/sprinkles';

export default function Example() {
  return (
    <div class='grid w-full gap-4 @3xl:grid-cols-2'>
      <CtaCard
        eyebrow='Site-wide'
        title='Book a campus tour'
        description='The site’s own titles, fill and corners.'
        primaryLabel='Book a tour'
        primaryHref='#tour'
      />
      {/* `[data-tokens='soft']` sets three tokens; see the CSS above. */}
      <section data-tokens='soft' class='flex'>
        <CtaCard
          eyebrow='This section'
          title='Book a campus tour'
          description='A regular title, a paler fill and smaller corners.'
          primaryLabel='Book a tour'
          primaryHref='#tour'
        />
      </section>
    </div>
  );
}
