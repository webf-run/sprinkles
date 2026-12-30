import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * Registers the custom design-scale classes so tailwind-merge understands them.
 * Without this, `text-(length:--text-fluid-md)` would be mistaken for a text *color* and
 * silently removed when it sits next to `text-white`.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        'fluid-xs',
        'fluid-sm',
        'fluid-md',
        'fluid-lg',
        'fluid-xl',
        'fluid-2xl',
        'fluid-3xl',
        'fluid-4xl',
        'fluid-5xl',
        'display',
        'title',
      ],
      'font-weight': ['title'],
      radius: [
        'control',
        'control-s',
        'control-xl',
        'area',
        'area-s',
        'area-xl',
        'surface',
        'surface-xl',
      ],
      leading: ['110', '115', '120', '126', '143', '145', '150', '160', '165'],
      tracking: ['tight-20', 'tight-30', 'tight-8', 'wide-130', 'wide-140'],
      spacing: ['section'],
      shadow: ['raised', 'overlay'],
      ease: ['standard', 'emphasized'],
      animate: ['shimmer'],
      container: ['8xl', '9xl'],
      font: ['body', 'heading'],
    },
    classGroups: {
      'bg-image': [{ bg: ['glow'] }],
    },
  },
});

/** Joins class names and resolves Tailwind conflicts; the last utility wins. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/** Only the named props, each still read when it's used, so they stay reactive. */
export function pick<T extends object, K extends keyof T>(
  props: T,
  ...keys: K[]
): Pick<T, K> {
  const picked = {} as Pick<T, K>;
  for (const key of keys) {
    Object.defineProperty(picked, key, {
      enumerable: true,
      get: () => props[key],
    });
  }
  return picked;
}

/** A yes/no ARIA attribute, as a boolean or as the word it's written as. */
export type AriaBoolean = boolean | 'true' | 'false';

/**
 * The word an ARIA attribute needs: Solid removes an attribute that is
 * `false` and leaves one that is `true` empty.
 */
export function ariaValue(
  value: AriaBoolean | undefined
): 'true' | 'false' | undefined;
export function ariaValue<T extends string>(
  value: boolean | T | undefined
): 'true' | 'false' | T | undefined;
export function ariaValue(value: boolean | string | undefined) {
  return typeof value === 'boolean' ? (value ? 'true' : 'false') : value;
}

/**
 * The text of an input, as the app controls it (`value`) or as it starts
 * (`defaultValue`). Never both, and never a `value` the app didn't give: Solid
 * writes `value` again whenever the input updates, over what people typed.
 */
export function textValue(props: { value?: string; defaultValue?: string }) {
  return props.value === undefined
    ? { defaultValue: props.defaultValue ?? '' }
    : { value: props.value };
}
