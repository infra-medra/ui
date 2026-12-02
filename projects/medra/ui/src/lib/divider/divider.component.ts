import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { mergeClasses } from '../utils/merge-classes';

export type DividerOrientation = 'horizontal' | 'vertical';
export type DividerType = 'solid' | 'dashed' | 'dotted';
export type DividerAlign = 'start' | 'center' | 'end';

const SOLID_COLOR =
  'bg-[var(--med-divider-color,var(--color-surface-200))] dark:bg-[var(--med-divider-color,var(--color-surface-700))]';
const BORDER_COLOR =
  'border-[color:var(--med-divider-color,var(--color-surface-200))] dark:border-[color:var(--med-divider-color,var(--color-surface-700))]';

/**
 * Separator line (Tier 1), optionally with content such as a label.
 *
 * **Structure**: the host holds a leading line segment, a content wrapper with the projected
 * content and a trailing line segment. Without content the wrapper and the trailing segment are
 * hidden and the leading segment spans the divider as one unbroken line; with content the line
 * runs on both sides of it. A vertical divider needs a height from its container (a stretched flex
 * item, or a class such as `h-6`).
 *
 * **`type`** (default `'solid'`): `'solid'` draws the segments as filled lines; `'dashed'` and
 * `'dotted'` draw them as borders, the only CSS that can express those styles. It applies with or
 * without content.
 *
 * **`align`** (default `'center'`): places the content. `center` lets both segments grow equally,
 * `start` keeps the leading segment short and fixed, and `end` the trailing one. It works for both
 * orientations.
 *
 * **Color**: the segments read the `--med-divider-color` custom property, falling back to the
 * surface tokens in light and dark mode. The divider never sets the property itself, so setting it
 * once, with a class such as `[--med-divider-color:var(--color-brand-500)]` or with `style`,
 * recolors the line in both modes. `contentClass` is merged into the content wrapper.
 *
 * **Accessibility**: the host has `role="separator"` and `aria-orientation`; the segments are
 * `aria-hidden`. The children of a separator are presentational, so assistive technology may not
 * announce the content: keep it decorative and put information a user needs outside the divider.
 */
@Component({
  selector: 'med-divider',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'separator',
    '[attr.aria-orientation]': 'orientation()',
    '[class]': 'hostClass()',
  },
  template: `
    <span data-segment="leading" aria-hidden="true" [class]="leadingClass()"></span>
    <span data-content [class]="wrapperClass()"><ng-content /></span>
    <span data-segment="trailing" aria-hidden="true" [class]="trailingClass()"></span>
  `,
})
export class DividerComponent {
  /** Direction the line runs. */
  readonly orientation = input<DividerOrientation>('horizontal');
  /** Line style: a filled line, or a dashed or dotted border. */
  readonly type = input<DividerType>('solid');
  /** Position of the content along the line; `undefined` means `center`. */
  readonly align = input<DividerAlign, DividerAlign | undefined>('center', {
    transform: (value: DividerAlign | undefined) => value ?? 'center',
  });
  /** Classes merged into the host, e.g. its margin or a `--med-divider-color` override. */
  readonly class = input('', { alias: 'class' });
  /** Classes merged into the content wrapper. */
  readonly contentClass = input('');

  private readonly horizontal = computed(() => this.orientation() === 'horizontal');

  protected readonly hostClass = computed(() =>
    mergeClasses(
      this.horizontal() ? 'flex w-full items-center' : 'inline-flex h-full flex-col items-center',
      this.class(),
    ),
  );

  private readonly lineClass = computed(() => {
    const horizontal = this.horizontal();
    const type = this.type();
    if (type === 'solid') {
      return `${horizontal ? 'h-px' : 'w-px'} ${SOLID_COLOR}`;
    }
    const style = type === 'dashed' ? 'border-dashed' : 'border-dotted';
    return `${horizontal ? 'h-0 border-t' : 'w-0 border-l'} ${style} ${BORDER_COLOR}`;
  });

  private segmentClass(pinned: boolean): string {
    const size = pinned ? `flex-none ${this.horizontal() ? 'w-4' : 'h-4'}` : 'flex-1';
    return `${size} ${this.lineClass()}`;
  }

  // Without content, the leading segment alone spans the divider, so a dashed or dotted pattern
  // has no seam where two segments would meet.
  protected readonly leadingClass = computed(
    () => `${this.segmentClass(this.align() === 'start')} [&:has(+[data-content]:empty)]:flex-1`,
  );
  protected readonly trailingClass = computed(
    () => `${this.segmentClass(this.align() === 'end')} [[data-content]:empty+&]:hidden`,
  );

  protected readonly wrapperClass = computed(() =>
    mergeClasses(
      this.horizontal() ? 'px-3' : 'py-3',
      'text-sm text-surface-500 empty:hidden dark:text-surface-400',
      this.contentClass(),
    ),
  );
}
