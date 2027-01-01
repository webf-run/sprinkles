import type { JSX } from '@solidjs/web';
import { cva } from 'class-variance-authority';
import { omit } from 'solid-js';

import { FocusRing, type StaticColor, Transition } from '../core/control';
import { cn } from '../utils';

const link = cva(
  [
    'rounded-xs underline underline-offset-4 decoration-1 hover:decoration-2',
    FocusRing,
    Transition,
  ],
  {
    variants: {
      variant: {
        /** Stands out from the text around it. */
        accent: 'text-accent hover:text-accent-hover active:text-accent-down',
        /** Takes the color of the text around it. */
        secondary: 'text-inherit',
      },
      staticColor: {
        none: '',
        white: 'text-white hover:text-white',
        black: 'text-black hover:text-black',
      },
      quiet: {
        /** No underline until hovered: for links whose context already says "link" (navigation, lists). */
        true: 'no-underline hover:underline',
        false: '',
      },
    },
    defaultVariants: { variant: 'accent', staticColor: 'none', quiet: false },
  }
);

export interface LinkProps extends Omit<
  JSX.AnchorHTMLAttributes<HTMLAnchorElement>,
  'class'
> {
  variant?: 'accent' | 'secondary';
  staticColor?: StaticColor;
  quiet?: boolean;
  class?: string;
  children?: JSX.Element;
}

/**
 * An inline text link. For an action that looks like a button, use
 * `<Button href>` instead.
 */
export function Link(props: LinkProps) {
  const rest = omit(
    props,
    'variant',
    'staticColor',
    'quiet',
    'class',
    'children'
  );

  return (
    <a
      {...rest}
      class={cn(
        link({
          variant: props.variant,
          staticColor: props.staticColor ?? 'none',
          quiet: Boolean(props.quiet),
        }),
        props.class
      )}
    >
      {props.children}
    </a>
  );
}
