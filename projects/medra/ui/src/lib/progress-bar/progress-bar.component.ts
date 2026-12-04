import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  booleanAttribute,
  computed,
  contentChild,
  input,
  numberAttribute,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { ButtonSeverity, SOLID_SEVERITY_BG } from '../button/button.styles';
import { mergeClasses } from '../utils/merge-classes';
import {
  PROGRESS_BAR_INSIDE_TEXT_CLASS,
  PROGRESS_BAR_INSIDE_TRACK_SIZE_CLASS,
  PROGRESS_BAR_TRACK_SIZE_CLASS,
  ProgressBarMode,
  ProgressBarSize,
  ProgressBarValuePosition,
} from './progress-bar.styles';

/**
 * Linear progress indicator. `determinate` (default) shows a real `value` (0-100, clamped);
 * `indeterminate` sweeps a fixed-width segment back and forth (`--animate-progress-indeterminate`,
 * defined in `tailwind-theme-medraui.css`) for work of unknown duration, and omits
 * `aria-valuenow`, per the ARIA `progressbar` spec.
 *
 * `severity` picks the fill color and `size` the bar height; `color` replaces the severity color
 * with any CSS color.
 *
 * **Value label.** `showValue` shows the value with `unit` (default `'%'`) below the bar, or inside
 * the fill with `valuePosition="inside"`, which also makes the bar tall enough for the text.
 * `valueClass` is merged onto the label. A `#content` template (`TemplateRef<{ $implicit: number }>`,
 * the clamped value) replaces the label's text in either position and is gated by `showValue`
 * like the text it replaces. An indeterminate bar never shows a label. Inside, the label takes its
 * color from `PROGRESS_BAR_INSIDE_TEXT_CLASS`, which meets WCAG AA on every built-in fill with the
 * default palette; with a custom `color`, set a contrasting label color through `valueClass`. The
 * fill stays proportional to the value, so the inside label is clipped away when the fill is too
 * narrow for it; keep the label below when the value must always be visible.
 *
 * **Name.** The bar is named by `ariaLabel` (default `'Progress'`) or, when `ariaLabelledBy` is
 * set, by the element with that id, in which case it gets no `aria-label`.
 */
@Component({
  selector: 'med-progress-bar',
  standalone: true,
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block w-full' },
  template: `
    <div
      [class]="trackClass()"
      role="progressbar"
      aria-valuemin="0"
      aria-valuemax="100"
      [attr.aria-valuenow]="mode() === 'determinate' ? clampedValue() : null"
      [attr.aria-label]="ariaLabelledBy() ? null : ariaLabel()"
      [attr.aria-labelledby]="ariaLabelledBy()"
    >
      @if (mode() === 'determinate') {
        <div
          class="h-full rounded-full transition-[width] duration-500 ease-out motion-reduce:transition-none"
          [class]="determinateFillClass()"
          [style.width.%]="clampedValue()"
          [style.background-color]="color()"
        >
          @if (labelShown() && valuePosition() === 'inside') {
            <span [class]="insideLabelClass()"><ng-container [ngTemplateOutlet]="label" /></span>
          }
        </div>
      } @else {
        <div
          class="h-full w-1/3 rounded-full animate-progress-indeterminate"
          [class]="fillClass()"
          [style.background-color]="color()"
        ></div>
      }
    </div>
    @if (labelShown() && valuePosition() === 'below') {
      <span [class]="belowLabelClass()"><ng-container [ngTemplateOutlet]="label" /></span>
    }
    <ng-template #label>
      @if (contentTemplate(); as tpl) {
        <ng-container
          [ngTemplateOutlet]="tpl"
          [ngTemplateOutletContext]="{ $implicit: clampedValue() }"
        />
      } @else {
        {{ clampedValue() }}{{ unit() }}
      }
    </ng-template>
  `,
})
export class ProgressBarComponent {
  readonly value = input(0, { transform: numberAttribute });
  readonly severity = input<ButtonSeverity>('primary');
  readonly size = input<ProgressBarSize>('default');
  readonly mode = input<ProgressBarMode>('determinate');
  readonly showValue = input(false, { transform: booleanAttribute });
  readonly unit = input('%');
  /** Where the value label goes: `'below'` the bar (default) or `'inside'` the fill. */
  readonly valuePosition = input<ProgressBarValuePosition>('below');
  /** Classes merged onto the value label. */
  readonly valueClass = input('');
  /** Any CSS color for the fill, replacing the severity color. Default: `null` (severity color). */
  readonly color = input<string | null>(null);

  /** `<ng-template #content let-value>`: replaces the value label's text; context is the clamped value. */
  protected readonly contentTemplate = contentChild<string, TemplateRef<{ $implicit: number }>>(
    'content',
    {
      read: TemplateRef,
    },
  );
  /** Defaults are English — see roadmap/decisoes-produto.md, Phase 2, "i18n support". Matches ProgressSpinner's own default so neither leaves screen readers with no label. */
  readonly ariaLabel = input<string | null>('Progress');
  /** Id of the element that names the bar; when set, `ariaLabel` is not applied. */
  readonly ariaLabelledBy = input<string | null>(null);
  readonly class = input('', { alias: 'class' });

  protected readonly clampedValue = computed(() => Math.min(100, Math.max(0, this.value())));
  protected readonly labelShown = computed(() => this.showValue() && this.mode() === 'determinate');
  private readonly inside = computed(() => this.labelShown() && this.valuePosition() === 'inside');
  protected readonly trackClass = computed(() =>
    mergeClasses(
      'w-full overflow-hidden rounded-full bg-surface-200 dark:bg-surface-700',
      this.inside()
        ? PROGRESS_BAR_INSIDE_TRACK_SIZE_CLASS[this.size()]
        : PROGRESS_BAR_TRACK_SIZE_CLASS[this.size()],
      this.class(),
    ),
  );
  protected readonly fillClass = computed(() =>
    this.color() ? '' : SOLID_SEVERITY_BG[this.severity()],
  );
  protected readonly determinateFillClass = computed(() =>
    this.inside()
      ? `${this.fillClass()} flex items-center justify-end overflow-hidden`
      : this.fillClass(),
  );
  protected readonly insideLabelClass = computed(() =>
    mergeClasses(
      'truncate px-2 text-xs leading-none font-medium',
      PROGRESS_BAR_INSIDE_TEXT_CLASS[this.severity()],
      this.valueClass(),
    ),
  );
  protected readonly belowLabelClass = computed(() =>
    mergeClasses(
      'mt-1 block text-right text-xs text-surface-500 dark:text-surface-400',
      this.valueClass(),
    ),
  );
}
