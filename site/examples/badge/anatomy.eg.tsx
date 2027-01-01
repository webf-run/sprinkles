import CircleCheck from '@lucide/solid/icons/circle-check';
import { Badge } from '@webf/sprinkles';

export default function Example() {
  return (
    <Badge variant='positive' size='l' icon={CircleCheck}>
      Published
    </Badge>
  );
}
