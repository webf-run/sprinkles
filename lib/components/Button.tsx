import { type JSX, dynamic } from '@solidjs/web';
import { cva } from 'class-variance-authority';
import { type Component, Show, omit } from 'solid-js';

import {
  ControlGap,
  ControlHeight,
  ControlMinWidth,
  ControlPadding,
  ControlRadius,
  ControlReset,
  ControlText,
  Disabled,
  FocusRing,
  IconSize,
  type Size,
  type StaticColor,
  Transition,
} from '../core/control';
import { type AriaBoolean, ariaValue, cn } from '../utils';
import { Spinner } from './Spinner';

export type ButtonVariant =
  'accent' | 'primary' | 'secondary' | 'negative' | 'highlight';
export type ButtonFillStyle = 'bold' | 'outline';

const button = cva(
  [
    'relative inline-flex shrink-0 items-center justify-center border-2 font-semibold whitespace-nowrap no-underline select-none',
    'cursor-pointer',
    ControlReset,
    FocusRing,
    Transition,
    Disabled,
  ],
  {
    variants: {
      variant: {
        accent: '',
        primary: '',
        secondary: '',
        negative: '',
        highlight: '',
      },
      fillStyle: { bold: '', outline: 'bg-transparent' },
      staticColor: { none: '', white: '', black: '' },
      size: {
        s: [
          ControlHeight.s,
          ControlMinWidth.s,
          ControlPadding.s,
          ControlText.s,
          ControlGap.s,
          ControlRadius.s,
        ],
        m: [
          ControlHeight.m,
          ControlMinWidth.m,
          ControlPadding.m,
          ControlText.m,
          ControlGap.m,
          ControlRadius.m,
        ],
        l: [
          ControlHeight.l,
          ControlMinWidth.l,
          ControlPadding.l,
          ControlText.l,
          ControlGap.l,
          ControlRadius.l,
        ],
        xl: [
          ControlHeight.xl,
          ControlMinWidth.xl,
          ControlPadding.xl,
          ControlText.xl,
          ControlGap.xl,
          ControlRadius.xl,
        ],
      },
      inactive: {
        true: 'pointer-events-none',
        false: '',
      },
    },
    compoundVariants: [
      // Bold: a solid fill in the role's color.
      {
        staticColor: 'none',
        fillStyle: 'bold',
        variant: 'accent',
        class:
          'border-transparent bg-accent text-accent-foreground hover:bg-accent-hover active:bg-accent-down',
      },
      {
        staticColor: 'none',
        fillStyle: 'bold',
        variant: 'primary',
        class:
          'border-transparent bg-neutral text-neutral-foreground hover:bg-neutral-hover active:bg-neutral-down',
      },
      {
        staticColor: 'none',
        fillStyle: 'bold',
        variant: 'secondary',
        class:
          'border-transparent bg-neutral-subtle text-neutral-subtle-foreground hover:bg-neutral/12 active:bg-neutral/20',
      },
      {
        staticColor: 'none',
        fillStyle: 'bold',
        variant: 'negative',
        class:
          'border-transparent bg-negative text-negative-foreground hover:bg-negative-hover active:bg-negative-down',
      },
      {
        staticColor: 'none',
        fillStyle: 'bold',
        variant: 'highlight',
        class:
          'border-transparent bg-highlight text-highlight-foreground hover:bg-highlight-hover active:bg-highlight-down',
      },

      // Outline: the role's color as a border and label, tinted on hover.
      {
        staticColor: 'none',
        fillStyle: 'outline',
        variant: 'accent',
        class:
          'border-accent text-accent hover:bg-accent-subtle active:bg-accent/16',
      },
      {
        staticColor: 'none',
        fillStyle: 'outline',
        variant: 'primary',
        class:
          'border-neutral text-neutral hover:bg-neutral-subtle active:bg-neutral/16',
      },
      {
        staticColor: 'none',
        fillStyle: 'outline',
        variant: 'secondary',
        class:
          'border-border text-foreground-strong hover:bg-neutral-subtle active:bg-neutral/12',
      },
      {
        staticColor: 'none',
        fillStyle: 'outline',
        variant: 'negative',
        class:
          'border-negative text-negative hover:bg-negative-subtle active:bg-negative/16',
      },
      {
        staticColor: 'none',
        fillStyle: 'outline',
        variant: 'highlight',
        class:
          'border-highlight text-foreground-strong hover:bg-highlight-subtle active:bg-highlight/24',
      },

      // Static white or black, over photos and color: the theme is ignored.
      {
        staticColor: 'white',
        fillStyle: 'bold',
        class:
          'border-transparent bg-white text-black hover:bg-white/90 active:bg-white/80',
      },
      {
        staticColor: 'white',
        fillStyle: 'outline',
        class: 'border-white text-white hover:bg-white/16 active:bg-white/24',
      },
      {
        staticColor: 'black',
        fillStyle: 'bold',
        class:
          'border-transparent bg-black text-white hover:bg-black/85 active:bg-black/75',
      },
      {
        staticColor: 'black',
        fillStyle: 'outline',
        class: 'border-black text-black hover:bg-black/8 active:bg-black/16',
      },
    ],
    defaultVariants: {
      variant: 'accent',
      fillStyle: 'bold',
      staticColor: 'none',
      size: 'm',
      inactive: false,
    },
  }
);

/**
 * Disabled looks the same for every variant: quiet, and clearly unavailable.
 * It restates hover and pressed so the variant's own don't show through.
 */
const DisabledLook =
  'border-transparent bg-neutral-subtle text-foreground-subtle hover:bg-neutral-subtle hover:text-foreground-subtle active:bg-neutral-subtle';

type IconComponent = Component<{
  class?: string;
  'aria-hidden'?: 'true' | 'false';
}>;

export interface ButtonProps {
  /** `accent` for the call to action, `primary` for strong neutral actions,
      `secondary` for everything else, `negative` for destructive actions,
      `highlight` for a design's second emphasis color. */
  variant?: ButtonVariant;
  fillStyle?: ButtonFillStyle;
  size?: Size;
  /** Over photos or color: white or black regardless of the theme. */
  staticColor?: StaticColor;
  /** Shows a spinner and blocks presses while keeping the button's width. */
  pending?: boolean;
  disabled?: boolean;
  /** Renders a link that looks like a button. */
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  /** Icon before the label (a Lucide icon). */
  icon?: IconComponent;
  /** Icon after the label. */
  iconEnd?: IconComponent;
  /** Required when the button has no visible label. */
  'aria-label'?: string;
  /** For a button that opens a menu, popover or drawer. */
  'aria-expanded'?: AriaBoolean;
  'aria-controls'?: string;
  'aria-haspopup'?: AriaBoolean | 'menu' | 'dialog' | 'listbox';
  id?: string;
  ref?: (element: HTMLElement) => void;
  form?: string;
  onClick?: JSX.EventHandlerUnion<HTMLElement, MouseEvent>;
  class?: string;
  children?: JSX.Element;
}

/**
 * The button (plan §7, "Actions"). Renders a `<button>`, or an `<a>` with
 * `href`. Pending keeps the label in place (invisible) so the width doesn't
 * jump, announces itself as busy, and ignores presses.
 */
export function Button(props: ButtonProps) {
  const rest = omit(
    props,
    'variant',
    'fillStyle',
    'size',
    'staticColor',
    'pending',
    'disabled',
    'href',
    'icon',
    'iconEnd',
    'class',
    'children',
    'type',
    'aria-expanded',
    'aria-haspopup'
  );

  const size = () => props.size ?? 'm';
  const unavailable = () => Boolean(props.disabled);
  const classes = () =>
    cn(
      button({
        variant: props.variant,
        fillStyle: props.fillStyle,
        staticColor: props.staticColor ?? 'none',
        size: size(),
        inactive: Boolean(props.pending),
      }),
      unavailable() && DisabledLook,
      props.class
    );

  const content = () => (
    <>
      <span
        class={cn(
          'inline-flex items-center',
          ControlGap[size()],
          props.pending && 'invisible'
        )}
      >
        <Show when={props.icon}>
          <Icon class={IconSize[size()]} aria-hidden='true' />
        </Show>
        <Show when={props.children}>
          <span>{props.children}</span>
        </Show>
        <Show when={props.iconEnd}>
          <IconEnd class={IconSize[size()]} aria-hidden='true' />
        </Show>
      </span>
      <Show when={props.pending}>
        <span class='absolute inset-0 flex items-center justify-center'>
          <Spinner tone='current' size='s' label='Pending' />
        </span>
      </Show>
    </>
  );
  const Icon = dynamic(() => props.icon);
  const IconEnd = dynamic(() => props.iconEnd);

  return (
    <Show
      when={props.href !== undefined && !unavailable()}
      fallback={
        <button
          {...rest}
          type={props.type ?? 'button'}
          class={classes()}
          disabled={unavailable()}
          aria-expanded={ariaValue(props['aria-expanded'])}
          aria-haspopup={ariaValue(props['aria-haspopup'])}
          aria-busy={props.pending ? 'true' : undefined}
          aria-disabled={props.pending ? 'true' : undefined}
        >
          {content()}
        </button>
      }
    >
      <a
        {...rest}
        href={props.href}
        class={classes()}
        aria-expanded={ariaValue(props['aria-expanded'])}
        aria-haspopup={ariaValue(props['aria-haspopup'])}
        aria-busy={props.pending ? 'true' : undefined}
      >
        {content()}
      </a>
    </Show>
  );
}
