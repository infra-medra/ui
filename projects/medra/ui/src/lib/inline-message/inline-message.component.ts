import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  computed,
  contentChild,
  input,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { IconComponent } from '../icon/icon.component';
import { MESSAGE_SEVERITY_ICON, MessageSeverity, MessageSize } from '../message/message.styles';
import { mergeClasses } from '../utils/merge-classes';

/** Text color per severity: there is no card background, so the severity tone goes on the text itself. */
const TEXT_CLASS: Record<MessageSeverity, string> = {
  info: 'text-info-600 dark:text-info-400',
  success: 'text-success-600 dark:text-success-400',
  warn: 'text-warn-600 dark:text-warn-400',
  danger: 'text-danger-600 dark:text-danger-400',
  secondary: 'text-surface-600 dark:text-surface-400',
  contrast: 'text-surface-900 dark:text-surface-0',
};

/** Text size per `size`, and an icon size with a top margin that centers the icon on the first line of text. */
const SIZE_CLASS: Record<MessageSize, { text: string; icon: string }> = {
  sm: { text: 'text-xs', icon: 'size-3.5 mt-px' },
  default: { text: 'text-sm', icon: 'size-4 mt-0.5' },
  lg: { text: 'text-base', icon: 'size-5 mt-0.5' },
};

/**
 * A compact icon and text hint meant to sit next to a form field, such as a validation message.
 * Unlike `med-message` it has no background, border or close button, and it is `inline-flex`
 * rather than `block`. Its host is always a polite `role="status"` live region, so a hint that
 * appears while the user types is announced without interrupting them; for a closable message or
 * an assertive `danger` alert, use `<med-message variant="simple">` instead.
 *
 * `severity` (the six `MessageSeverity` values) picks the text color and the default icon from
 * `MESSAGE_SEVERITY_ICON`, in the `mini` variant; `icon` replaces that icon by name, and an
 * `<ng-template #icon>` replaces the icon element entirely, winning over `icon`. `size`
 * (`sm`/`default`/`lg`) sets the text and icon size. The text wraps, with the icon aligned to its
 * first line.
 */
@Component({
  selector: 'med-inline-message',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-flex', role: 'status', 'aria-live': 'polite' },
  imports: [IconComponent, NgTemplateOutlet],
  template: `
    <span [class]="wrapperClass()">
      @if (iconTemplate(); as tpl) {
        <span class="inline-flex shrink-0"><ng-container [ngTemplateOutlet]="tpl" /></span>
      } @else {
        <med-icon [name]="iconName()" variant="mini" [class]="iconClass()" />
      }
      <span class="min-w-0"><ng-content /></span>
    </span>
  `,
})
export class InlineMessageComponent {
  readonly severity = input<MessageSeverity>('info');
  readonly class = input('', { alias: 'class' });
  /** Icon name shown instead of the severity's default icon; `null` (default) keeps the severity icon. */
  readonly icon = input<string | null>(null);
  /** Text and icon size. Default: `'default'`. */
  readonly size = input<MessageSize>('default');

  /** `<ng-template #icon>`: custom content that replaces the icon element. */
  readonly iconTemplate = contentChild<string, TemplateRef<void>>('icon', { read: TemplateRef });

  protected readonly iconName = computed(
    () => this.icon() ?? MESSAGE_SEVERITY_ICON[this.severity()],
  );
  protected readonly iconClass = computed(() => `shrink-0 ${SIZE_CLASS[this.size()].icon}`);
  protected readonly wrapperClass = computed(() =>
    mergeClasses(
      'inline-flex items-start gap-1.5',
      SIZE_CLASS[this.size()].text,
      TEXT_CLASS[this.severity()],
      this.class(),
    ),
  );
}
