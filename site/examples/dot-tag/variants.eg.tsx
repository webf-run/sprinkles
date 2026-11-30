import { DotTag } from '@webf/sprinkles';

export default function Example() {
  return (
    <div class='flex flex-wrap gap-3'>
      <DotTag label='Admissions open' variant='positive' />
      <DotTag label='Closing soon' variant='notice' />
      <DotTag label='Closed' variant='negative' />
    </div>
  );
}
