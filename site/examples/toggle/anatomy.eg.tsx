import Pin from '@lucide/solid/icons/pin';
import { Toggle } from '@webf/sprinkles';

export default function Example() {
  return (
    <Toggle size='l' icon={Pin} defaultPressed>
      Pin to top
    </Toggle>
  );
}
