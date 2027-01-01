import type { JSX } from '@solidjs/web';
import { omit } from 'solid-js';

interface FacebookProps extends JSX.SvgSVGAttributes<SVGSVGElement> {
  size?: number | string;
  strokeWidth?: number | string;
  class?: string;
}

export function Facebook(props: FacebookProps): JSX.Element {
  const rest = omit(props, 'size', 'strokeWidth', 'class');

  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={props.size ?? 24}
      height={props.size ?? 24}
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      stroke-width={props.strokeWidth ?? 2}
      stroke-linecap='round'
      stroke-linejoin='round'
      class={props.class ?? ''}
      {...rest}
    >
      <path d='M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z' />
    </svg>
  );
}
