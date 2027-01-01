import ArrowRight from '@lucide/solid/icons/arrow-right';
import Download from '@lucide/solid/icons/download';
import Trash from '@lucide/solid/icons/trash';
import { Button } from '@webf/sprinkles';

export default function Example() {
  return (
    <>
      <Button variant='secondary' icon={Download}>
        Download
      </Button>
      <Button iconEnd={ArrowRight}>Continue</Button>
      <Button
        variant='negative'
        fillStyle='outline'
        icon={Trash}
        aria-label='Delete page'
      />
    </>
  );
}
