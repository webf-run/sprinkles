import type { JSX } from '@solidjs/web';

import { cn } from '../utils';

/** `subtle`: a quiet chip. `outline`: an outlined chip, for a quiet fill where a subtle chip would vanish. */
export type EyebrowFillStyle = 'subtle' | 'outline';

export interface EyebrowProps {
  /** On a dark band or a photo: white text, or the theme's `--eyebrow-inverse-color`. */
  inverse?: boolean;
  /** Ignored when `inverse`. */
  fillStyle?: EyebrowFillStyle;
  /** Layout only, such as the space below it. */
  class?: string;
  children: JSX.Element;
}

/* Every look reads the `--eyebrow-*` tokens (tokens/components.css). */
const Looks = {
  subtle: 'bg-eyebrow text-eyebrow ring-eyebrow',
  outline: 'bg-eyebrow-outline text-eyebrow ring-eyebrow-outline',
  inverse: 'bg-eyebrow-inverse text-eyebrow-inverse ring-eyebrow',
};

/**
 * A short label above a title: one to three words. A chip by default; a
 * site restyles every eyebrow at once with the `--eyebrow-*` tokens, for
 * example as plain uppercase text.
 */
export function Eyebrow(props: EyebrowProps) {
  const look = () =>
    props.inverse ? Looks.inverse : Looks[props.fillStyle ?? 'subtle'];

  // A block, so it follows `text-align` and adds no line of its own around
  // the chip; the chip is the inline span inside it.
  return (
    <p class={cn('m-0 font-semibold type-eyebrow', props.class)}>
      <span
        class={cn(
          'box-border inline-block max-w-full rounded-full p-eyebrow',
          look()
        )}
      >
        {props.children}
      </span>
    </p>
  );
}
