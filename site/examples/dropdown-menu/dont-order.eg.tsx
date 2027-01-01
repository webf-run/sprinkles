import Ellipsis from '@lucide/solid/icons/ellipsis';
import { Button, DropdownMenu } from '@webf/sprinkles';

export default function Example() {
  return (
    <DropdownMenu
      trigger={(props) => (
        <Button
          {...props}
          variant='secondary'
          fillStyle='outline'
          icon={Ellipsis}
          aria-label='Image actions'
        />
      )}
      items={[
        { value: 'delete', label: 'Delete' },
        { value: 'replace', label: 'Replace' },
        { value: 'download', label: 'Download' },
        { value: 'copy', label: 'Copy URL' },
      ]}
    />
  );
}
