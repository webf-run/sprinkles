import ChevronDown from '@lucide/solid/icons/chevron-down';
import { Button, DropdownMenu } from '@webf/sprinkles';

const items = [
  { value: 'tour', label: 'Book a tour' },
  { value: 'prospectus', label: 'Download the prospectus' },
  { value: 'call', label: 'Ask for a call' },
];

export default function Example() {
  return (
    <div class='grid w-full gap-4 @2xl:grid-cols-2'>
      {/* `[data-tokens='night']`: dark, with pill controls; see the CSS above. */}
      <section
        data-tokens='night'
        class='flex flex-col items-start gap-4 rounded-surface bg-surface p-6 text-foreground'
      >
        <p class='m-0 text-sm'>The menu follows its section.</p>
        <DropdownMenu
          tokens='night'
          trigger={(props) => (
            <Button {...props} variant='secondary' iconEnd={ChevronDown}>
              Visit us
            </Button>
          )}
          items={items}
        />
      </section>
      <section
        data-tokens='night'
        class='flex flex-col items-start gap-4 rounded-surface bg-surface p-6 text-foreground'
      >
        <p class='m-0 text-sm'>
          Without a name, the menu keeps the site’s look.
        </p>
        <DropdownMenu
          trigger={(props) => (
            <Button {...props} variant='secondary' iconEnd={ChevronDown}>
              Visit us
            </Button>
          )}
          items={items}
        />
      </section>
    </div>
  );
}
