import { splitProps } from 'solid-js';

import { SliderBase, type SliderOptions } from './SliderBase';

export interface RangeSliderValue {
  start: number;
  end: number;
}

export interface RangeSliderProps extends SliderOptions {
  /** The current range (controlled). */
  value?: RangeSliderValue;
  /** The starting range (uncontrolled). Defaults to the whole scale. */
  defaultValue?: RangeSliderValue;
  /** Called continuously while a thumb is dragged or moved with the keyboard. */
  onValueChange?: (value: RangeSliderValue) => void;
  /** Called once a drag ends, or after each keyboard step. */
  onValueChangeEnd?: (value: RangeSliderValue) => void;
  /** The lowest allowed value. Defaults to 0. */
  min?: number;
  /** The highest allowed value. Defaults to 100. */
  max?: number;
  /** The gap between allowed values, counted from `min`. Defaults to 1. */
  step?: number;
  /** The least the two thumbs must stay apart, in steps. Defaults to 0. */
  minStepsBetweenThumbs?: number;
  /** Submitted with a plain form: the lower value. */
  startName?: string;
  /** Submitted with a plain form: the upper value. */
  endName?: string;
  /** Names the two thumbs for screen readers. Defaults to Minimum and Maximum. */
  thumbLabels?: [string, string];
}

/**
 * Picks a range between two fixed bounds with two thumbs: a price range, a
 * time window. For one number, use Slider; when the bounds are open ended or
 * the numbers must be exact, use two NumberInputs.
 */
export function RangeSlider(props: RangeSliderProps) {
  const [local, options] = splitProps(props, [
    'value',
    'defaultValue',
    'onValueChange',
    'onValueChangeEnd',
    'min',
    'max',
    'step',
    'minStepsBetweenThumbs',
    'startName',
    'endName',
    'thumbLabels',
  ]);
  const min = () => local.min ?? 0;
  const max = () => local.max ?? 100;
  const toValue = (value: number[]): RangeSliderValue => ({
    start: value[0] ?? min(),
    end: value[1] ?? max(),
  });

  return (
    <SliderBase
      {...options}
      min={min()}
      max={max()}
      step={local.step ?? 1}
      minStepsBetweenThumbs={local.minStepsBetweenThumbs ?? 0}
      value={local.value ? [local.value.start, local.value.end] : undefined}
      defaultValue={
        local.defaultValue
          ? [local.defaultValue.start, local.defaultValue.end]
          : [min(), max()]
      }
      onValueChange={(value) => local.onValueChange?.(toValue(value))}
      onValueChangeEnd={(value) => local.onValueChangeEnd?.(toValue(value))}
      thumbLabels={local.thumbLabels ?? ['Minimum', 'Maximum']}
      names={[local.startName, local.endName]}
    />
  );
}
