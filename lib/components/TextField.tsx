import { Field as ArkField } from '@ark-ui/solid/field';
import { dynamic } from '@solidjs/web';
import { type Component, Show } from 'solid-js';

import type { Size } from '../core/control';
import {
  InputBase,
  InputIconPadding,
  InputIconPosition,
  InputSize,
} from '../core/field';
import { cn, pick, textValue } from '../utils';
import { Field, type FieldOptions } from './Field';

export interface TextFieldProps extends FieldOptions {
  size?: Size;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  name?: string;
  type?: 'text' | 'email' | 'url' | 'tel' | 'search' | 'password';
  placeholder?: string;
  autocomplete?: string;
  maxLength?: number;
  /** A leading icon (a Lucide icon), e.g. a search glass. */
  icon?: Component<{ class?: string; 'aria-hidden'?: 'true' | 'false' }>;
  'aria-label'?: string;
  class?: string;
}

/** A single-line text input with its label, help and error text. */
export function TextField(props: TextFieldProps) {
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
  const Icon = dynamic(() => props.icon);

  return (
    <Field {...field}>
      <div class='relative flex items-center'>
        <Show when={props.icon}>
          <Icon
            aria-hidden='true'
            class={cn(
              'pointer-events-none absolute text-foreground-muted',
              InputIconPosition[size()]
            )}
          />
        </Show>
        <ArkField.Input
          name={props.name}
          type={props.type ?? 'text'}
          {...textValue(props)}
          placeholder={props.placeholder}
          autocomplete={props.autocomplete}
          maxlength={props.maxLength}
          aria-label={props['aria-label']}
          onInput={(event) => props.onValueChange?.(event.currentTarget.value)}
          class={cn(
            InputBase,
            InputSize[size()],
            props.icon && InputIconPadding[size()]
          )}
        />
      </div>
    </Field>
  );
}
