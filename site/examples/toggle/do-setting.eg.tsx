import Pin from '@lucide/solid/icons/pin';
import { Toggle } from '@webf/sprinkles';

export default function Example() {
  return (
    <Toggle icon={Pin} defaultPressed>
      Pin to top
    </Toggle>
  );
}
