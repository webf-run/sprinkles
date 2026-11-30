import { CtaSection } from '@webf/sprinkles';

export default function Example() {
  return (
    <CtaSection
      surface='accent'
      title='Your first class is free'
      description='Try any beginner class this month, with no sign-up fee.'
      primaryLabel='Book a class'
      primaryHref='#book'
    />
  );
}
