import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  input,
  numberAttribute,
} from '@angular/core';
import { ButtonSeverity, SOLID_SEVERITY_TEXT } from '../button/button.styles';
import { mergeClasses } from '../utils/merge-classes';
import { PROGRESS_SPINNER_SIZE_CLASS, ProgressSpinnerSize } from './progress-spinner.styles';

/** Circumference of the 20-unit radius circle in the 50x50 view box. */
const CIRCUMFERENCE = 2 * Math.PI * 20;

/** `null`/`undefined` stays `null` (indeterminate); anything else is a number. */
function nullableNumber(value: unknown): number | null {
  return value === null || value === undefined || value === '' ? null : numberAttribute(value);
}

/**
 * Circular progress indicator. Both circles use `stroke-current`, so `severity`'s `text-*` color
 * drives the stroke through `currentColor`; `size` sets its size and `strokeWidth` the ring width.
 *
 * **Indeterminate** (`value` unset, the default): a partial ring turns continuously and the
 * element is a `role="status"` loading notice. `animationDuration` (a CSS duration, default `1s`)
 * sets the time per turn; under `prefers-reduced-motion` a turn takes three times as long, so the
 * spinner still shows activity with far less motion.
 *
 * **Determinate** (`value` set): the ring stops and an arc starting at the top covers
 * `(value - min) / (max - min)` of the circle (`value` clamped to `min`-`max`, defaults 0 and
 * 100; a full arc when `max` equals `min`). The element becomes `role="progressbar"` with
 * `aria-valuenow`, `aria-valuemin` and `aria-valuemax`. The arc has flat (`butt`) ends, so 0 paints
 * nothing and the ring only closes at the maximum. `showValue` shows the clamped value with `unit`
 * (default `'%'`) in the center, in a neutral color that keeps its contrast whatever the severity;
 * the text scales with the spinner, so it is readable from `lg` or a larger size class.
 *
 * `fill` paints the circle's background. The element is named by `ariaLabel` (default
 * `'Loading'`) or, when `ariaLabelledBy` is set, by the element with that id, in which case it
 * gets no `aria-label`.
 */
@Component({
  selector: 'med-progress-spinner',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-flex' },
  template: `
    <svg
      [class]="spinnerClass()"
      viewBox="0 0 50 50"
      [attr.role]="determinate() ? 'progressbar' : 'status'"
      [attr.aria-label]="ariaLabelledBy() ? null : ariaLabel()"
      [attr.aria-labelledby]="ariaLabelledBy()"
      [attr.aria-valuenow]="determinate() ? clamped() : null"
      [attr.aria-valuemin]="determinate() ? min() : null"
      [attr.aria-valuemax]="determinate() ? max() : null"
      [style.--med-progress-spinner-duration]="animationDuration()"
    >
      @if (fill(); as background) {
        <circle cx="25" cy="25" r="20" stroke="none" [attr.fill]="background" />
      }
      <circle
        class="stroke-current opacity-20"
        cx="25"
        cy="25"
        r="20"
        fill="none"
        [attr.stroke-width]="strokeWidth()"
      />
      <circle
        class="stroke-current"
        cx="25"
        cy="25"
        r="20"
        fill="none"
        [attr.stroke-width]="strokeWidth()"
        [attr.stroke-linecap]="determinate() ? 'butt' : 'round'"
        [attr.stroke-dasharray]="dashArray()"
        [attr.transform]="determinate() ? 'rotate(-90 25 25)' : null"
      />
      @if (determinate() && showValue()) {
        <text
          x="25"
          y="25"
          text-anchor="middle"
          dominant-baseline="central"
          class="fill-surface-900 dark:fill-surface-0"
          font-size="11"
          font-weight="600"
        >
          {{ clamped() }}{{ unit() }}
        </text>
      }
    </svg>
  `,
})
export class ProgressSpinnerComponent {
  readonly severity = input<ButtonSeverity>('primary');
  readonly size = input<ProgressSpinnerSize>('default');
  readonly strokeWidth = input<string>('5');
  /** Progress value; `null` (default) makes an indeterminate, spinning `role="status"`. */
  readonly value = input<number | null, unknown>(null, { transform: nullableNumber });
  /** Lowest value. Default: `0`. */
  readonly min = input(0, { transform: numberAttribute });
  /** Highest value. Default: `100`. */
  readonly max = input(100, { transform: numberAttribute });
  /** Shows the value with `unit` in the center; determinate mode only. */
  readonly showValue = input(false, { transform: booleanAttribute });
  /** Suffix of the centered value. Default: `'%'`. */
  readonly unit = input('%');
  /** Time per turn as a CSS duration, such as `'0.5s'`. Default: `null` (`1s`). */
  readonly animationDuration = input<string | null>(null);
  /** Background color of the circle. Default: `null` (none). */
  readonly fill = input<string | null>(null);
  /** Default is English — see roadmap/decisoes-produto.md, Phase 2, "i18n support". */
  readonly ariaLabel = input('Loading');
  /** Id of the element that names the spinner; when set, `ariaLabel` is not applied. */
  readonly ariaLabelledBy = input<string | null>(null);
  readonly class = input('', { alias: 'class' });

  protected readonly determinate = computed(() => this.value() !== null);
  protected readonly clamped = computed(() =>
    Math.min(this.max(), Math.max(this.min(), this.value() ?? this.min())),
  );
  private readonly fraction = computed(() => {
    const range = this.max() - this.min();
    return range <= 0 ? 1 : (this.clamped() - this.min()) / range;
  });
  protected readonly dashArray = computed(() =>
    this.determinate() ? `${this.fraction() * CIRCUMFERENCE} ${CIRCUMFERENCE}` : '85 40',
  );
  protected readonly spinnerClass = computed(() =>
    mergeClasses(
      this.determinate()
        ? ''
        : 'animate-spin [animation-duration:var(--med-progress-spinner-duration,1s)] motion-reduce:[animation-duration:calc(var(--med-progress-spinner-duration,1s)*3)]',
      PROGRESS_SPINNER_SIZE_CLASS[this.size()],
      SOLID_SEVERITY_TEXT[this.severity()],
      this.class(),
    ),
  );
}
