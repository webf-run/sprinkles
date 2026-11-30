import { Badge } from '@webf/sprinkles';

export default function Example() {
  return (
    <ul class='m-0 flex list-none flex-wrap gap-2 p-0'>
      <li>
        <Badge fillStyle='quiet' size='l'>
          Ballet
        </Badge>
      </li>
      <li>
        <Badge fillStyle='quiet' size='l'>
          Contemporary
        </Badge>
      </li>
      <li>
        <Badge fillStyle='quiet' size='l'>
          Evening classes
        </Badge>
      </li>
    </ul>
  );
}
