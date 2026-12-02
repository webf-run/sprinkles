import { Eyebrow } from '@webf/sprinkles';

export default function Example() {
  return (
    <div class='grid gap-4 sm:grid-cols-2'>
      <div class='flex flex-col items-start gap-3 rounded-surface bg-surface p-6'>
        <Eyebrow>Subtle</Eyebrow>
        <p class='m-0 text-sm text-foreground-muted'>On the page</p>
      </div>
      <div class='flex flex-col items-start gap-3 rounded-surface bg-surface-quiet p-6'>
        <Eyebrow fillStyle='outline'>Outline</Eyebrow>
        <p class='m-0 text-sm text-foreground-muted'>On a quiet card</p>
      </div>
    </div>
  );
}
