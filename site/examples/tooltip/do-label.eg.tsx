import Copy from '@lucide/solid/icons/copy';
import { Button, Tooltip } from '@webf/sprinkles';

export default function Example() {
  return (
    <Tooltip
      content='Duplicate page'
      trigger={(props) => (
        <Button
          {...props}
          variant='secondary'
          fillStyle='outline'
          icon={Copy}
          aria-label='Duplicate page'
        />
      )}
    />
  );
}
