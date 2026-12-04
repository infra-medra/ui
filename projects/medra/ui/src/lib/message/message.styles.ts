import { cva, type VariantProps } from 'class-variance-authority';

export type MessageSeverity = 'info' | 'success' | 'warn' | 'danger' | 'secondary' | 'contrast';
/** `default` is the filled card, `outlined` a colored border and text, `simple` colored text with no box. */
export type MessageVariant = 'default' | 'outlined' | 'simple';
export type MessageSize = 'sm' | 'default' | 'lg';

/** Icon size per `size` — main severity icon. */
export const MESSAGE_ICON_SIZE_CLASS: Record<MessageSize, string> = {
  sm: 'size-4',
  default: 'size-5',
  lg: 'size-6',
};

/** Close-button icon size per `size`, kept a notch below the main icon (matches the existing default proportions). */
export const MESSAGE_CLOSE_ICON_SIZE_CLASS: Record<MessageSize, string> = {
  sm: 'size-3',
  default: 'size-4',
  lg: 'size-5',
};

/** Icon shown per severity when the consumer doesn't override it (Message/Toast). */
export const MESSAGE_SEVERITY_ICON: Record<MessageSeverity, string> = {
  info: 'fa-solid fa-circle-info',
  success: 'fa-solid fa-circle-check',
  warn: 'fa-solid fa-triangle-exclamation',
  danger: 'fa-solid fa-circle-xmark',
  secondary: 'fa-solid fa-comment-dots',
  contrast: 'fa-solid fa-bullhorn',
};

/** Icon color per severity, kept separate from the card background/border/text classes below. */
export const MESSAGE_SEVERITY_ICON_CLASS: Record<MessageSeverity, string> = {
  info: 'text-info-500 dark:text-info-400',
  success: 'text-success-500 dark:text-success-400',
  warn: 'text-warn-500 dark:text-warn-400',
  danger: 'text-danger-500 dark:text-danger-400',
  secondary: 'text-surface-500 dark:text-surface-400',
  /** Follows the text color, which flips between the filled card and the outlined or simple message. */
  contrast: 'text-current',
};

/**
 * Card style shared by Message (inline, static) and Toast (floating, ephemeral). `variant` sets the
 * box: `default` is a filled, bordered card, `outlined` a colored border and text on a transparent
 * background, `simple` colored text with no background, border or padding. Colors are written as
 * full literal strings per severity and variant in `compoundVariants` (not template-literal
 * interpolation) so Tailwind's scanner can find them — see button.styles.ts.
 */
export const messageCardVariants = cva(['flex items-start rounded-lg'], {
  variants: {
    severity: {
      info: '',
      success: '',
      warn: '',
      danger: '',
      secondary: '',
      contrast: '',
    },
    variant: {
      default: 'border',
      outlined: 'border bg-transparent',
      simple: 'bg-transparent',
    },
    /** `sm`/`default`/`lg`, matching this library's size scale. */
    size: {
      sm: 'gap-2 p-2 text-xs',
      default: 'gap-3 p-4 text-sm',
      lg: 'gap-4 p-5 text-base',
    },
  },
  compoundVariants: [
    { variant: 'default', severity: 'info', class: 'border-info-200 bg-info-50 text-info-800 dark:border-info-800 dark:bg-info-950 dark:text-info-200' },
    {
      variant: 'default',
      severity: 'success',
      class: 'border-success-200 bg-success-50 text-success-800 dark:border-success-800 dark:bg-success-950 dark:text-success-200',
    },
    { variant: 'default', severity: 'warn', class: 'border-warn-200 bg-warn-50 text-warn-800 dark:border-warn-800 dark:bg-warn-950 dark:text-warn-200' },
    {
      variant: 'default',
      severity: 'danger',
      class: 'border-danger-200 bg-danger-50 text-danger-800 dark:border-danger-800 dark:bg-danger-950 dark:text-danger-200',
    },
    {
      variant: 'default',
      severity: 'secondary',
      class: 'border-surface-200 bg-surface-100 text-surface-800 dark:border-surface-700 dark:bg-surface-800 dark:text-surface-200',
    },
    {
      variant: 'default',
      severity: 'contrast',
      class: 'border-surface-900 bg-surface-900 text-surface-0 dark:border-surface-0 dark:bg-surface-0 dark:text-surface-900',
    },
    { variant: 'outlined', severity: 'info', class: 'border-info-500 text-info-700 dark:border-info-400 dark:text-info-300' },
    { variant: 'outlined', severity: 'success', class: 'border-success-500 text-success-700 dark:border-success-400 dark:text-success-300' },
    { variant: 'outlined', severity: 'warn', class: 'border-warn-500 text-warn-700 dark:border-warn-400 dark:text-warn-300' },
    { variant: 'outlined', severity: 'danger', class: 'border-danger-500 text-danger-700 dark:border-danger-400 dark:text-danger-300' },
    { variant: 'outlined', severity: 'secondary', class: 'border-surface-400 text-surface-700 dark:border-surface-500 dark:text-surface-300' },
    { variant: 'outlined', severity: 'contrast', class: 'border-surface-900 text-surface-900 dark:border-surface-0 dark:text-surface-0' },
    { variant: 'simple', class: 'p-0' },
    { variant: 'simple', severity: 'info', class: 'text-info-700 dark:text-info-300' },
    { variant: 'simple', severity: 'success', class: 'text-success-700 dark:text-success-300' },
    { variant: 'simple', severity: 'warn', class: 'text-warn-700 dark:text-warn-300' },
    { variant: 'simple', severity: 'danger', class: 'text-danger-700 dark:text-danger-300' },
    { variant: 'simple', severity: 'secondary', class: 'text-surface-700 dark:text-surface-300' },
    { variant: 'simple', severity: 'contrast', class: 'text-surface-900 dark:text-surface-0' },
  ],
  defaultVariants: {
    severity: 'info',
    variant: 'default',
    size: 'default',
  },
});

export type MessageCardVariantProps = VariantProps<typeof messageCardVariants>;
