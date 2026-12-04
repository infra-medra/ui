import { NgTemplateOutlet, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  PLATFORM_ID,
  TemplateRef,
  booleanAttribute,
  computed,
  contentChild,
  effect,
  inject,
  input,
  output,
} from '@angular/core';
import { IconComponent } from '../icon/icon.component';
import { ButtonDirective } from '../button/button.directive';
import { mergeClasses } from '../utils/merge-classes';
import {
  MESSAGE_CLOSE_ICON_SIZE_CLASS,
  MESSAGE_ICON_SIZE_CLASS,
  MESSAGE_SEVERITY_ICON,
  MESSAGE_SEVERITY_ICON_CLASS,
  MessageSeverity,
  MessageSize,
  MessageVariant,
  messageCardVariants,
} from './message.styles';

/**
 * Inline, static status message. Purely presentational: it does not track its own visibility.
 * Closing (the close button, or `life` elapsing) emits `(closed)`, and the consumer decides whether
 * to remove it. Toast renders one `<med-message>` per stacked toast, so the card style and the
 * announcement rules are shared.
 *
 * **Announcement.** `role`/`aria-live` follow `severity()`: `danger` is an assertive `alert`, every
 * other severity a polite `status`. The politeness has to live on this host, the innermost element,
 * because a live region's politeness is resolved by its nearest ancestor that declares one.
 *
 * **Appearance.** `severity` (`info`, `success`, `warn`, `danger`, `secondary`, `contrast`) picks
 * the colors and the default icon; `variant` picks the box (`default` filled card, `outlined`
 * border and text, `simple` text only, as under a form field); `size` (`sm`/`default`/`lg`) the
 * padding and text size.
 *
 * **Icons.** `icon` swaps the severity icon for another `IconComponent` name, and an
 * `<ng-template #icon>` replaces the icon element entirely (an avatar, a spinner). `closeIcon` sets
 * the close button's icon; the button stays named by `closeLabel`.
 *
 * **`life`** emits `(closed)` once that many ms have passed, the same event as the close button,
 * so one handler covers both. The timer is a browser-only `effect()` that is cleared on destroy;
 * on the server the message renders and never auto-closes.
 */
@Component({
  selector: 'med-message',
  standalone: true,
  imports: [IconComponent, ButtonDirective, NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block', '[attr.role]': 'roleAttr()', '[attr.aria-live]': 'ariaLiveAttr()' },
  template: `
    <div [class]="cardClass()">
      @if (iconTemplate(); as tpl) {
        <span class="shrink-0"><ng-container [ngTemplateOutlet]="tpl" /></span>
      } @else {
        <med-icon [name]="iconName()" variant="solid" [class]="iconClass()" />
      }
      <div class="flex-1"><ng-content /></div>
      @if (closable()) {
        <button
          medButton
          type="button"
          variant="text"
          severity="secondary"
          iconOnly
          class="size-6 p-1"
          [attr.aria-label]="closeLabel()"
          (click)="closed.emit()"
        >
          <med-icon [name]="closeIcon()" [class]="closeIconClass()" />
        </button>
      }
    </div>
  `,
})
export class MessageComponent {
  readonly severity = input<MessageSeverity>('info');
  readonly closable = input(false, { transform: booleanAttribute });
  /** Default: `'Close'` — see roadmap/decisoes-produto.md, Phase 2, "i18n support". */
  readonly closeLabel = input('Close');
  readonly class = input('', { alias: 'class' });
  /** Overrides the severity-derived default icon (an `IconComponent` name). */
  readonly icon = input<string | null>(null);
  readonly size = input<MessageSize>('default');
  /** `default` filled card, `outlined` colored border and text, or `simple` colored text with no box. Default: `'default'`. */
  readonly variant = input<MessageVariant>('default');
  /** Icon name for the close button. Default: `'fa-solid fa-xmark'`. */
  readonly closeIcon = input('fa-solid fa-xmark');
  /** Milliseconds until this message auto-emits `(closed)`; `null` (default) never auto-closes. */
  readonly life = input<number | null>(null);

  readonly closed = output<void>();

  /** An `<ng-template #icon>` that replaces the icon element. */
  readonly iconTemplate = contentChild<string, TemplateRef<void>>('icon', { read: TemplateRef });

  protected readonly cardClass = computed(() =>
    mergeClasses(messageCardVariants({ severity: this.severity(), variant: this.variant(), size: this.size() }), this.class()),
  );
  protected readonly iconName = computed(() => this.icon() ?? MESSAGE_SEVERITY_ICON[this.severity()]);
  protected readonly iconClass = computed(
    () => `${MESSAGE_ICON_SIZE_CLASS[this.size()]} shrink-0 ${MESSAGE_SEVERITY_ICON_CLASS[this.severity()]}`,
  );
  protected readonly closeIconClass = computed(() => MESSAGE_CLOSE_ICON_SIZE_CLASS[this.size()]);
  protected readonly roleAttr = computed(() => (this.severity() === 'danger' ? 'alert' : 'status'));
  protected readonly ariaLiveAttr = computed(() => (this.severity() === 'danger' ? 'assertive' : 'polite'));

  private readonly platformId = inject(PLATFORM_ID);

  constructor() {
    // The `life` timer is a browser-only side effect: on the server the message renders and never auto-closes.
    effect((onCleanup) => {
      const life = this.life();
      if (!life || life <= 0 || !isPlatformBrowser(this.platformId)) {
        return;
      }
      const timer = setTimeout(() => this.closed.emit(), life);
      onCleanup(() => clearTimeout(timer));
    });
  }
}
