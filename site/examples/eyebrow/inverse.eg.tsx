import { Eyebrow } from '@webf/sprinkles';

export default function Example() {
  return (
    <div class='flex flex-col items-start rounded-surface bg-surface-inverse p-8'>
      <Eyebrow inverse class='mb-4'>
        Open day
      </Eyebrow>
      <h2 class='m-0 font-heading text-title font-title text-foreground-inverse'>
        Meet the teachers on 14 March
      </h2>
    </div>
  );
}
