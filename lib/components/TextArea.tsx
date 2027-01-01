import { Field as ArkField } from '@ark-ui/solid/field';
import { Show, createSignal, untrack } from 'solid-js';

import type { Size } from '../core/control';
import { InputBase } from '../core/field';
import { cn, pick, textValue } from '../utils';
import { Field, type FieldOptions } from './Field';

/** InputSize without the fixed height: padding, text and radius at each size. */
const TextAreaSize: Record<Size, string> = {
  s: 'rounded-area-s px-2 py-1 text-xs',
  m: 'rounded-area px-3 py-2 text-sm',
  l: 'rounded-area px-3 py-2 text-base',
  xl: 'rounded-area-xl px-4 py-3 text-lg',
};

export interface TextAreaProps extends FieldOptions {
  size?: Size;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  name?: string;
  placeholder?: string;
  /** Visible lines before it scrolls (or, with `autoResize`, before it grows). Defaults to 3. */
  rows?: number;
  /** Grows with its content instead of scrolling. */
  autoResize?: boolean;
  maxLength?: number;
  /** Shows "count / maxLength" under the field. Needs `maxLength`. */
  showCount?: boolean;
  /** Required when there is no visible `label`. */
  'aria-label'?: string;
  class?: string;
}

/** Multi-line plain text: an excerpt, a meta description, alt text. */
export function TextArea(props: TextAreaProps) {
  const field = pick(
    props,
    'label',
    'description',
    'errorText',
    'required',
    'invalid',
    'disabled',
    'readOnly',
    'id',
    'class'
  );
  const size = () => props.size ?? 'm';

  // Typed text, for the counter when uncontrolled.
  const [typed, setTyped] = createSignal(
    untrack(() => props.defaultValue ?? '')
  );
  const text = () => props.value ?? typed();

  return (
    <Field {...field}>
      <ArkField.Textarea
        name={props.name}
        {...textValue(props)}
        placeholder={props.placeholder}
        rows={props.rows ?? 3}
        maxlength={props.maxLength}
        autoresize={props.autoResize}
        aria-label={props['aria-label']}
        onInput={(event) => {
          setTyped(event.currentTarget.value);
          props.onValueChange?.(event.currentTarget.value);
        }}
        class={cn(
          InputBase,
          TextAreaSize[size()],
          'block',
          props.autoResize ? 'resize-none' : 'resize-y'
        )}
      />
      <Show when={props.showCount && props.maxLength !== undefined}>
        <span
          class='self-end text-xs text-foreground-muted tabular-nums'
          aria-hidden='true'
        >
          {text().length} / {props.maxLength}
        </span>
      </Show>
    </Field>
  );
}
