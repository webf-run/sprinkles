import { NumberInput as ArkNumberInput } from '@ark-ui/solid/number-input';
import Minus from '@lucide/solid/icons/minus';
import Plus from '@lucide/solid/icons/plus';
import { Show } from 'solid-js';

import {
  ControlReset,
  Disabled,
  IconSize,
  type Size,
  Transition,
} from '../core/control';
import {
  InputBase,
  InputSize,
  TrailingButtonEnd,
  TrailingButtonSize,
} from '../core/field';
import { cn, pick } from '../utils';
import { Field, type FieldOptions } from './Field';

/** Room for the two stepper buttons, plus the input's own padding. */
const StepperPadding: Record<Size, string> = {
  s: 'pr-14',
  m: 'pr-19',
  l: 'pr-23',
  xl: 'pr-28',
};

const Stepper = [
  'flex items-center justify-center border-0 border-l border-solid border-border bg-transparent p-0',
  ControlReset,
  'cursor-pointer text-foreground-muted hover:bg-neutral-subtle hover:text-foreground-strong active:bg-neutral/12',
  'disabled:bg-transparent disabled:text-foreground-subtle',
  Disabled,
  Transition,
].join(' ');

export interface NumberInputProps extends FieldOptions {
  size?: Size;
  /** `null` is an empty field. */
  value?: number | null;
  defaultValue?: number | null;
  onValueChange?: (value: number | null) => void;
  min?: number;
  max?: number;
  /** How much the steppers and arrow keys change the value. Defaults to 1. */
  step?: number;
  /** How the value is shown when the field isn't being edited: currency, percent, decimals. */
  formatOptions?: Intl.NumberFormatOptions;
  placeholder?: string;
  /** Submits the plain number (not the formatted text) with a plain form. */
  name?: string;
  /** Required when there is no visible `label`. */
  'aria-label'?: string;
  class?: string;
}

/**
 * A number with stepper buttons: a sort order, a price, a word limit. Arrow
 * keys step by `step`, Page Up and Down by ten steps.
 */
export function NumberInput(props: NumberInputProps) {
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

  return (
    <Field {...field}>
      <ArkNumberInput.Root
        value={props.value}
        defaultValue={props.defaultValue}
        onValueChange={(details) => props.onValueChange?.(details.value)}
        min={props.min}
        max={props.max}
        step={props.step}
        formatOptions={props.formatOptions}
        class='w-full'
      >
        <ArkNumberInput.Control class='relative flex items-center'>
          <ArkNumberInput.Input
            placeholder={props.placeholder}
            aria-label={props['aria-label']}
            class={cn(
              InputBase,
              InputSize[size()],
              !props.readOnly && StepperPadding[size()]
            )}
          />
          <Show when={!props.readOnly}>
            <div class='absolute inset-y-px right-px flex'>
              <ArkNumberInput.DecrementTrigger
                class={cn(Stepper, TrailingButtonSize[size()])}
              >
                <Minus class={IconSize[size()]} aria-hidden='true' />
              </ArkNumberInput.DecrementTrigger>
              <ArkNumberInput.IncrementTrigger
                class={cn(
                  Stepper,
                  TrailingButtonSize[size()],
                  TrailingButtonEnd[size()]
                )}
              >
                <Plus class={IconSize[size()]} aria-hidden='true' />
              </ArkNumberInput.IncrementTrigger>
            </div>
          </Show>
        </ArkNumberInput.Control>
        <ArkNumberInput.Context>
          {(api) => (
            <input
              type='hidden'
              name={props.name}
              value={String(api().value ?? '')}
              disabled={props.disabled}
            />
          )}
        </ArkNumberInput.Context>
      </ArkNumberInput.Root>
    </Field>
  );
}
