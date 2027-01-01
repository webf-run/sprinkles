import ArrowRight from '@lucide/solid/icons/arrow-right';
import { Button } from '@webf/sprinkles';

export default function Example() {
  return (
    <Button href='#programs' variant='highlight' size='xl' iconEnd={ArrowRight}>
      Explore programs
    </Button>
  );
}
