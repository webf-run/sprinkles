import type { JSX } from '@solidjs/web';
import type { Component } from 'solid-js';

/** Common props accepted by Lucide icons and custom icon components. */
export type IconComponent = Component<{
  size?: number | string;
  class?: string;
  color?: string;
  strokeWidth?: number | string;
  style?: string | JSX.CSSProperties;
  'aria-hidden'?: 'true' | 'false';
}>;
