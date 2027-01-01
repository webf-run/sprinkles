import Eye from '@lucide/solid/icons/eye';
import { Button, Tooltip } from '@webf/sprinkles';

export default function Example() {
  return (
    <Tooltip
      content='Preview'
      trigger={(props) => (
        <Button
          {...props}
          variant='secondary'
          fillStyle='outline'
          icon={Eye}
          aria-label='Preview'
        />
      )}
    />
  );
}
