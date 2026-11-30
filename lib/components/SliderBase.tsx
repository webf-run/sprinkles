import { useLocaleContext } from '@ark-ui/solid/locale';
import { Slider as ArkSlider } from '@ark-ui/solid/slider';
import CircleExclamationPoint from 'lucide-solid/icons/circle-exclamation-point';
import { Show, children, createMemo, createUniqueId, untrack } from 'solid-js';

import {
  ControlHeight,
  ControlText,
  type Size,
  Transition,
} from '../core/control';
import { ErrorText, HelperText, LabelText } from '../core/field';
import { cn } from '../utils';
import type { FieldOptions } from './Field';

/*
 * The layout Slider and RangeSlider share. Sizes follow Spectrum 2 on the 4 px
 * grid: the track is 4 px (thin) or 16 px (thick) at every size, and only the
 * thumbs, text and gaps grow with the control.
 */

type ThumbStyle = 'default' | 'precise';

const Track = {
  thin: 'h-1 rounded-full',
  thick: 'h-4 rounded-sm',
};

/** The element people grab: the round thumb itself, or a square around the precise bar. */
const ThumbHitArea: Record<ThumbStyle, Record<Size, string>> = {
  default: { s: 'size-5', m: 'size-5', l: 'size-6', xl: 'size-6' },
  precise: { s: 'size-5', m: 'size-6', l: 'size-6', xl: 'size-7' },
};

/** What people see: a round thumb, or a narrow bar for picking a value exactly. */
const ThumbShape: Record<ThumbStyle, Record<Size, string>> = {
  default: { s: 'size-5', m: 'size-5', l: 'size-6', xl: 'size-6' },
  precise: { s: 'h-5 w-2', m: 'h-6 w-2', l: 'h-6 w-2', xl: 'h-7 w-2' },
};

/** The focus ring, drawn on the visible thumb while its hit area has focus. */
const ThumbFocusRing =
  'group-focus-visible/thumb:outline-2 group-focus-visible/thumb:outline-offset-2 group-focus-visible/thumb:outline-solid group-focus-visible/thumb:outline-focus-ring';

/** Gap between the side label, the track and the value. */
const SideGap: Record<Size, string> = {
  s: 'gap-3',
  m: 'gap-4',
  l: 'gap-5',
  xl: 'gap-6',
};

/** The track never gets too short to drag. */
const TrackMinWidth: Record<Size, string> = {
  s: 'min-w-12',
  m: 'min-w-14',
  l: 'min-w-17',
  xl: 'min-w-20',
};

interface SliderColours {
  /** The unfilled track. */
  track: string;
  /** The filled part of the track. */
  fill: string;
  /** The thumb's outline, darker on hover and while dragged. */
  thumb: string;
}

/** As in Spectrum, `emphasized` colours only the fill; the thumb stays neutral. */
function sliderTone(state: {
  disabled?: boolean;
  readOnly?: boolean;
  invalid?: boolean;
  emphasized?: boolean;
}): SliderColours {
  if (state.disabled) {
    return {
      track: 'bg-neutral-subtle',
      fill: 'bg-border',
      thumb: 'border-border',
    };
  }
  if (state.readOnly) {
    return {
      track: 'bg-border-strong',
      fill: 'bg-foreground-muted',
      thumb: 'border-foreground-muted',
    };
  }
  if (state.invalid) {
    return {
      track: 'bg-border-strong',
      fill: 'bg-negative',
      thumb:
        'border-negative group-hover/thumb:border-negative-hover group-data-dragging/thumb:border-negative-down',
    };
  }
  return {
    track: 'bg-border-strong',
    fill: state.emphasized ? 'bg-accent' : 'bg-neutral',
    thumb:
      'border-neutral group-hover/thumb:border-neutral-hover group-data-dragging/thumb:border-neutral-down',
  };
}

/** The options Slider and RangeSlider share. */
export interface SliderOptions extends Omit<FieldOptions, 'required'> {
  size?: Size;
  /** Put the label above the track (default) or beside it. */
  labelPosition?: 'top' | 'side';
  /** How the value is shown, e.g. `{ style: 'currency', currency: 'USD' }`. */
  formatOptions?: Intl.NumberFormatOptions;
  /** BCP 47 locale the value is written in. Defaults to Ark's locale (en-US). */
  locale?: string;
  /** Hide the value next to the label. */
  hideValue?: boolean;
  trackStyle?: 'thin' | 'thick';
  thumbStyle?: ThumbStyle;
  /** Fill with the accent colour instead of neutral. */
  emphasized?: boolean;
  /** Required when there is no visible `label`. */
  'aria-label'?: string;
  class?: string;
}

export interface SliderBaseProps extends SliderOptions {
  /** One value per thumb (controlled). */
  value?: number[];
  /** One value per thumb; also sets how many thumbs there are. */
  defaultValue: number[];
  onValueChange?: (value: number[]) => void;
  onValueChangeEnd?: (value: number[]) => void;
  min: number;
  max: number;
  step: number;
  minStepsBetweenThumbs: number;
  /** Where the fill starts, for one thumb. Two thumbs fill between them. */
  fillOffset?: number;
  /** Each thumb's own name, read after the label: "Price range Minimum". One thumb is named by the label alone. */
  thumbLabels?: readonly string[];
  /** The form field name of each thumb. */
  names?: readonly (string | undefined)[];
}

export function SliderBase(props: SliderBaseProps) {
  // JSX passed in these props is read once: reading it twice would create it
  // twice on the server and break hydration.
  const label = children(() => props.label);
  const description = children(() => props.description);
  const errorText = children(() => props.errorText);
  const helpId = createUniqueId();
  // Ark makes its own id only when `id` is missing, and an `undefined` id
  // counts as present: every slider would share `slider:undefined`.
  const sliderId = createUniqueId();
  const baseId = () => props.id ?? sliderId;
  const labelId = () => `${baseId()}-label`;
  const thumbId = (index: number) => `${baseId()}-thumb-${index}`;
  const showDescription = () => Boolean(description()) && !props.invalid;
  const showError = () => Boolean(errorText()) && Boolean(props.invalid);
  const describedBy = () =>
    showDescription() || showError() ? helpId : undefined;

  const size = () => props.size ?? 'm';
  const side = () => props.labelPosition === 'side';
  const showValue = () => !props.hideValue;
  const shape = () => props.thumbStyle ?? 'default';
  // A Slider always has one thumb and a RangeSlider two.
  const thumbs = untrack(() => props.defaultValue.map((_, index) => index));

  const arkLocale = useLocaleContext();
  const format = createMemo(() => {
    const formatter = new Intl.NumberFormat(
      props.locale ?? arkLocale().locale,
      props.formatOptions
    );
    return (n: number) => formatter.format(n);
  });
  const valueText = (values: number[]) =>
    values.map((value) => format()(value)).join('–');

  // As in Spectrum, the value keeps the width of its longest text, so the
  // track doesn't resize while dragging. One step in from each end counts
  // too: 0.1 is wider than 0.
  const valueWidth = createMemo(() => {
    const clamp = (n: number) => Math.min(props.max, Math.max(props.min, n));
    const low = clamp(props.min + props.step);
    const high = clamp(props.max - props.step);
    const samples =
      thumbs.length > 1
        ? [
            [props.min, low],
            [high, props.max],
          ]
        : [[props.min], [low], [high], [props.max]];
    const longest = Math.max(
      ...samples.map((values) => [...valueText(values)].length)
    );
    return `${longest}ch`;
  });

  const colours = () =>
    sliderTone({
      disabled: props.disabled,
      readOnly: props.readOnly,
      invalid: props.invalid,
      emphasized: props.emphasized,
    });

  /** A value as a percentage of the scale. */
  const percent = (n: number) => {
    const span = props.max - props.min;
    if (span <= 0) return 0;
    return Math.min(100, Math.max(0, ((n - props.min) / span) * 100));
  };
  /**
   * Where a thumb's centre sits: `percent` of the track, moved by `shift`
   * thumb widths. Ark keeps the thumb inside the track, so the centre runs
   * from half a thumb in at one end to half a thumb in at the other.
   */
  const thumbPoint = (p: number) => ({ percent: p, shift: 0.5 - p / 100 });
  /** The fill's two ends: between the thumbs, or from `fillOffset` (the minimum by default) to the thumb. */
  const fillEnds = (values: number[]) => {
    const at = values.map(percent);
    if (at.length > 1) {
      return {
        start: thumbPoint(at[0] ?? 0),
        end: thumbPoint(at[at.length - 1] ?? 100),
      };
    }
    const thumb = at[0] ?? 0;
    const from = percent(props.fillOffset ?? props.min);
    // From either end of the scale, the fill starts at the end of the track.
    const anchor =
      from <= 0 || from >= 100 ? { percent: from, shift: 0 } : thumbPoint(from);
    return thumb >= from
      ? { start: anchor, end: thumbPoint(thumb) }
      : { start: thumbPoint(thumb), end: anchor };
  };

  // Each thumb is named after the label, plus its own name when there are
  // two: "Price range Minimum". It points at the label and at itself; its own
  // part comes from its `aria-label`.
  const thumbAriaLabel = (index: number) => {
    const own = props.thumbLabels?.[index];
    if (label()) return own;
    return [props['aria-label'], own].filter(Boolean).join(' ') || undefined;
  };
  const thumbLabelledBy = (index: number) => {
    if (!label()) return thumbId(index);
    return props.thumbLabels?.[index]
      ? `${labelId()} ${thumbId(index)}`
      : labelId();
  };
  /** Only when some thumb has a name of its own; one thumb with a label has none. */
  const ariaLabels = () => {
    const labels = thumbs.map(thumbAriaLabel);
    return labels.some(Boolean) ? labels.map((l) => l ?? '') : undefined;
  };

  return (
    <ArkSlider.Root
      id={baseId()}
      ids={{ label: labelId(), thumb: thumbId }}
      min={props.min}
      max={props.max}
      step={props.step}
      minStepsBetweenThumbs={props.minStepsBetweenThumbs}
      value={props.value}
      defaultValue={props.defaultValue}
      disabled={props.disabled}
      readOnly={props.readOnly}
      invalid={props.invalid}
      aria-label={ariaLabels()}
      aria-labelledby={thumbs.map(thumbLabelledBy)}
      getAriaValueText={({ value }) => format()(value)}
      onValueChange={(details) => props.onValueChange?.(details.value)}
      onValueChangeEnd={(details) => props.onValueChangeEnd?.(details.value)}
      class={cn('flex w-full flex-col gap-1', props.class)}
    >
      <ArkSlider.Context>
        {(api) => {
          const fill = () => fillEnds(api().value);
          return (
            <>
              <div
                class={
                  side()
                    ? cn('flex items-center', SideGap[size()])
                    : 'flex flex-col gap-1'
                }
              >
                <Show when={label() || (showValue() && !side())}>
                  <div
                    class={cn(
                      'flex items-baseline justify-between gap-2',
                      side() && 'shrink-0 justify-start'
                    )}
                  >
                    <Show when={label()}>
                      <ArkSlider.Label
                        class={cn(LabelText, ControlText[size()])}
                      >
                        {label()}
                      </ArkSlider.Label>
                    </Show>
                    <Show when={showValue() && !side()}>
                      <ArkSlider.ValueText
                        class={cn(
                          'ml-auto text-end whitespace-nowrap tabular-nums text-foreground-muted data-disabled:text-foreground-subtle',
                          ControlText[size()]
                        )}
                        style={{
                          width: valueWidth(),
                          'min-width': valueWidth(),
                        }}
                      >
                        {valueText(api().value)}
                      </ArkSlider.ValueText>
                    </Show>
                  </div>
                </Show>

                <ArkSlider.Control
                  class={cn(
                    'relative flex w-full items-center',
                    ControlHeight[size()],
                    TrackMinWidth[size()],
                    side() && 'flex-1'
                  )}
                >
                  <ArkSlider.Track
                    class={cn(
                      'flex-1 overflow-hidden',
                      Track[props.trackStyle ?? 'thin'],
                      colours().track
                    )}
                  >
                    <div
                      aria-hidden='true'
                      class={cn('absolute inset-y-0', colours().fill)}
                      style={{
                        'inset-inline-start': `calc(${fill().start.percent}% + ${fill().start.shift} * var(--slider-thumb-width, 0px))`,
                        'inset-inline-end': `calc(${100 - fill().end.percent}% - ${fill().end.shift} * var(--slider-thumb-width, 0px))`,
                      }}
                    />
                  </ArkSlider.Track>
                  {thumbs.map((index) => (
                    <ArkSlider.Thumb
                      index={index}
                      aria-describedby={describedBy()}
                      class={cn(
                        'group/thumb flex items-center justify-center outline-none',
                        ThumbHitArea[shape()][size()],
                        // As in Spectrum, a lower thumb at the maximum comes to
                        // the front: only it can move from there.
                        index === 0 &&
                          thumbs.length > 1 &&
                          (api().value[0] ?? props.min) >= props.max
                          ? 'z-2'
                          : 'z-1',
                        props.disabled
                          ? 'cursor-not-allowed'
                          : props.readOnly
                            ? 'cursor-default'
                            : 'cursor-grab data-dragging:cursor-grabbing'
                      )}
                    >
                      <span
                        class={cn(
                          'box-border block rounded-full border-2 border-solid bg-surface',
                          ThumbShape[shape()][size()],
                          colours().thumb,
                          ThumbFocusRing,
                          Transition
                        )}
                      />
                      <ArkSlider.HiddenInput name={props.names?.[index]} />
                    </ArkSlider.Thumb>
                  ))}
                </ArkSlider.Control>

                <Show when={showValue() && side()}>
                  <ArkSlider.ValueText
                    class={cn(
                      'shrink-0 whitespace-nowrap tabular-nums text-foreground-muted data-disabled:text-foreground-subtle',
                      ControlText[size()]
                    )}
                    style={{ width: valueWidth(), 'min-width': valueWidth() }}
                  >
                    {valueText(api().value)}
                  </ArkSlider.ValueText>
                </Show>
              </div>
              <Show when={showDescription()}>
                <p id={helpId} class={cn('m-0', HelperText)}>
                  {description()}
                </p>
              </Show>
              <Show when={showError()}>
                <p id={helpId} aria-live='polite' class={cn('m-0', ErrorText)}>
                  {/* A line-high box, so the icon stays on the first line when the text wraps. */}
                  <span
                    aria-hidden='true'
                    class='flex h-4 shrink-0 items-center'
                  >
                    <CircleExclamationPoint class='size-3' />
                  </span>
                  <span>{errorText()}</span>
                </p>
              </Show>
            </>
          );
        }}
      </ArkSlider.Context>
    </ArkSlider.Root>
  );
}
