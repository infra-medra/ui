import { ButtonSeverity } from '../button/button.styles';

export type ProgressBarSize = 'sm' | 'default' | 'lg';
export type ProgressBarMode = 'determinate' | 'indeterminate';

/** Track (background) height per size — the fill is always `h-full` of it. */
export const PROGRESS_BAR_TRACK_SIZE_CLASS: Record<ProgressBarSize, string> = {
  sm: 'h-1.5',
  default: 'h-2.5',
  lg: 'h-4',
};

/** Where `showValue` puts the value label: under the bar (default) or inside the fill. */
export type ProgressBarValuePosition = 'below' | 'inside';

/** Track height per size when the value is shown inside the fill, tall enough for the text. */
export const PROGRESS_BAR_INSIDE_TRACK_SIZE_CLASS: Record<ProgressBarSize, string> = {
  sm: 'h-4',
  default: 'h-5',
  lg: 'h-6',
};

/**
 * Text color of the value label inside the fill, per severity. Dark text on every built-in fill,
 * except the dark light-mode fills of `secondary` (`surface-500`) and `contrast` (`surface-950`),
 * which take white text in light mode. Every pair meets WCAG AA 4.5:1 with the theme's default
 * palette. With a custom `color`, the label keeps its severity's entry.
 */
export const PROGRESS_BAR_INSIDE_TEXT_CLASS: Record<ButtonSeverity, string> = {
  primary: 'text-surface-950',
  secondary: 'text-white dark:text-surface-950',
  info: 'text-surface-950',
  success: 'text-surface-950',
  warn: 'text-surface-950',
  help: 'text-surface-950',
  danger: 'text-surface-950',
  contrast: 'text-white dark:text-surface-950',
};
