import {
  ControlReset,
  Disabled,
  FocusRing,
  FocusWithinRing,
  type Size,
  Transition,
} from './control';

/**
 * The look every text-like input shares: TextField, TextArea, NumberInput,
 * Combobox, DatePicker and Select's trigger. Borders are `border-strong` so
 * the control's outline reaches 3:1 against the page.
 */
export const InputBase = [
  'box-border m-0 w-full min-w-0 border border-border-strong bg-surface font-inherit text-foreground-strong',
  'placeholder:text-foreground-subtle',
  'hover:border-foreground-muted',
  'data-invalid:border-negative aria-invalid:border-negative',
  'disabled:cursor-not-allowed disabled:border-border disabled:bg-neutral-subtle disabled:text-foreground-subtle',
  'read-only:border-border read-only:bg-surface-muted',
  FocusRing,
  Transition,
].join(' ');

/** InputBase for a control made of several elements (TimeField): states come from `data-*` attributes. */
export const InputGroupBase = [
  'box-border m-0 w-full min-w-0 border border-border-strong bg-surface font-inherit text-foreground-strong',
  'hover:border-foreground-muted',
  'data-invalid:border-negative',
  'data-disabled:cursor-not-allowed data-disabled:border-border data-disabled:bg-neutral-subtle data-disabled:text-foreground-subtle',
  'data-readonly:border-border data-readonly:bg-surface-muted',
  FocusWithinRing,
  Transition,
].join(' ');

/** Height, padding, text and radius of an input at each size. */
export const InputSize: Record<Size, string> = {
  s: 'h-6 rounded-control-s px-2 text-xs',
  m: 'h-8 rounded-control px-3 text-sm',
  l: 'h-10 rounded-control px-3 text-base',
  xl: 'h-12 rounded-control-xl px-4 text-lg',
};

/** Room for a leading icon, at each size. */
export const InputIconPadding: Record<Size, string> = {
  s: 'pl-6',
  m: 'pl-8',
  l: 'pl-10',
  xl: 'pl-12',
};

/** Where the leading icon sits, at each size. */
export const InputIconPosition: Record<Size, string> = {
  s: 'left-2 size-3',
  m: 'left-3 size-4',
  l: 'left-3 size-5',
  xl: 'left-4 size-6',
};

/** Room at the end of an input for one trailing button (chevron, calendar, clear). */
export const InputTrailingPadding: Record<Size, string> = {
  s: 'pr-6',
  m: 'pr-8',
  l: 'pr-10',
  xl: 'pr-12',
};

/** A square, borderless icon button inside the end of an input. */
export const TrailingButton = [
  'absolute inset-y-0 right-0 flex items-center justify-center border-0 bg-transparent p-0',
  ControlReset,
  'cursor-pointer text-foreground-muted hover:text-foreground-strong',
  'disabled:text-foreground-subtle data-readonly:cursor-default',
  Disabled,
  Transition,
].join(' ');

/** A trailing button is as wide as the input is tall. */
export const TrailingButtonSize: Record<Size, string> = {
  s: 'w-6',
  m: 'w-8',
  l: 'w-10',
  xl: 'w-12',
};

/** Rounds the last trailing button to follow the input's end. */
export const TrailingButtonEnd: Record<Size, string> = {
  s: 'rounded-r-control-s',
  m: 'rounded-r-control',
  l: 'rounded-r-control',
  xl: 'rounded-r-control-xl',
};

export const LabelText =
  'text-sm font-medium text-foreground-strong data-disabled:text-foreground-subtle';
export const HelperText = 'text-xs text-foreground-muted';
export const ErrorText =
  'flex items-start gap-1 text-xs leading-4 font-medium text-negative';
