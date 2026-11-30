import { splitProps } from 'solid-js';

import { SliderBase, type SliderOptions } from './SliderBase';

export interface SliderProps extends SliderOptions {
  /** The current value (controlled). */
  value?: number;
  /** The starting value (uncontrolled). Defaults to `min`. */
  defaultValue?: number;
  /** Called continuously while the thumb is dragged or moved with the keyboard. */
  onValueChange?: (value: number) => void;
  /** Called once a drag ends, or after each keyboard step. */
  onValueChangeEnd?: (value: number) => void;
  /** The lowest allowed value. Defaults to 0. */
  min?: number;
  /** The highest allowed value. Defaults to 100. */
  max?: number;
  /** The gap between allowed values, counted from `min`. Defaults to 1. */
  step?: number;
  /** Where the fill starts. Defaults to `min`; set it to fill from the middle of a scale that runs both ways. */
  fillOffset?: number;
  /** Submitted with a plain form. */
  name?: string;
}

/**
 * Picks one number between two fixed bounds with a thumb: volume, brightness,
 * a quantity. For a range, use RangeSlider; when the bounds are open ended or
 * the number must be exact, use a NumberInput.
 */
export function Slider(props: SliderProps) {
  const [local, options] = splitProps(props, [
    'value',
    'defaultValue',
    'onValueChange',
    'onValueChangeEnd',
    'min',
    'max',
    'step',
    'name',
  ]);
  const min = () => local.min ?? 0;

  return (
    <SliderBase
      {...options}
      min={min()}
      max={local.max ?? 100}
      step={local.step ?? 1}
      minStepsBetweenThumbs={0}
      value={local.value === undefined ? undefined : [local.value]}
      defaultValue={[local.defaultValue ?? min()]}
      onValueChange={(value) => local.onValueChange?.(value[0] ?? min())}
      onValueChangeEnd={(value) => local.onValueChangeEnd?.(value[0] ?? min())}
      names={[local.name]}
    />
  );
}
