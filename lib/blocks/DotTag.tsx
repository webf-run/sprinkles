import { type Tone, ToneDot } from '../core/tone';
import { cn } from '../utils';

export interface DotTagProps {
  label: string;
  /**
   * The dot's colour. Leave it out for a dot in the text's colour; pick a
   * tone only when the colour means something (`positive` for open).
   */
  variant?: Tone;
  class?: string;
}

/** Outlined tag with a bullet. */
export function DotTag(props: DotTagProps) {
  return (
    <span
      class={cn(
        'inline-flex items-center gap-2 rounded-xl border border-border-strong bg-surface px-3 py-2',
        'text-fluid-sm leading-120 tracking-tight-30 text-foreground',
        props.class
      )}
    >
      <span
        aria-hidden='true'
        class={cn(
          'size-2 shrink-0 rounded-full',
          props.variant ? ToneDot[props.variant] : 'bg-current'
        )}
      />
      {props.label}
    </span>
  );
}
