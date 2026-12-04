import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  computed,
  contentChild,
  input,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { mergeClasses } from '../utils/merge-classes';

/** Direction the events flow in: top to bottom (`vertical`) or left to right (`horizontal`). */
export type TimelineLayout = 'vertical' | 'horizontal';

/**
 * Where the marker line sits relative to the content. `left`/`right` apply to the vertical layout and
 * `top`/`bottom` to the horizontal one; `alternate` works in both. A value that does not apply to the
 * current layout falls back to its default (`left` in vertical, `top` in horizontal).
 */
export type TimelineAlign = 'left' | 'right' | 'alternate' | 'top' | 'bottom';

/** Context given to the `#content`, `#marker` and `#opposite` templates for each event. */
export interface TimelineTemplateContext<T> {
  /** The event itself (`let-event`). */
  $implicit: T;
  /** Position of the event in `value`. */
  index: number;
  /** Whether the event is the first one. */
  first: boolean;
  /** Whether the event is the last one. */
  last: boolean;
}

/**
 * Timeline: an ordered list of events, each a marker on a connecting line plus consumer-supplied
 * content (`<med-timeline [value]="events"><ng-template #content let-event>…</ng-template></med-timeline>`).
 *
 * **Templates.** `#content` (required) renders each event. `#marker` replaces the default dot — an
 * icon, a badge, an avatar. `#opposite` renders a column on the other side of the marker, typically a
 * timestamp. All three receive a {@link TimelineTemplateContext}: the event as `$implicit`, plus
 * `index`, `first` and `last`.
 *
 * **Layout and alignment.** `layout` is `vertical` (default) or `horizontal`. `align` names where the
 * line sits relative to the content: in vertical, `left` (default) or `right`; in horizontal, `top` or
 * `bottom`; `alternate` switches side on every other event in both layouts. With `alternate` the
 * opposite column is always rendered — empty without an `#opposite` template — so the line runs down
 * the middle; with any other alignment the column only renders when `#opposite` is projected, keeping
 * the compact two-column layout. In the vertical layout text aligns toward the line on either side.
 *
 * **Accessibility.** The events are the items of a plain `<ol>`, so screen readers announce an
 * ordered list and its length; an empty `value` renders no list. Name it with `ariaLabel` or `ariaLabelledBy` when a page holds more
 * than one timeline. Markers and connectors are decorative; state shown by a custom marker should also
 * appear in the content.
 */
@Component({
  selector: 'med-timeline',
  standalone: true,
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'hostClass()' },
  template: `
    @if (value().length) {
      <ol
        [class]="listClass()"
        [attr.aria-label]="ariaLabel() ?? null"
        [attr.aria-labelledby]="ariaLabelledBy() ?? null"
      >
        @for (item of value(); track $index; let index = $index; let count = $count) {
          @let context = contextFor(item, index, count);
          @let reversed = isReversed(index);
          <li [class]="itemClass(reversed)">
            @if (showOpposite()) {
              <div data-timeline-opposite [class]="oppositeClass(reversed)">
                @if (oppositeTemplate(); as opposite) {
                  <ng-container [ngTemplateOutlet]="opposite" [ngTemplateOutletContext]="context" />
                }
              </div>
            }
            <div data-timeline-separator [class]="separatorClass()">
              @if (markerTemplate(); as marker) {
                <ng-container [ngTemplateOutlet]="marker" [ngTemplateOutletContext]="context" />
              } @else {
                <span
                  class="mt-1.5 size-3 shrink-0 rounded-full border-2 border-brand-500 bg-surface-0 dark:border-brand-400 dark:bg-surface-900"
                ></span>
              }
              @if (!context.last) {
                <span [class]="connectorClass()"></span>
              }
            </div>
            <div data-timeline-content [class]="contentClass(reversed)">
              <ng-container
                [ngTemplateOutlet]="contentTemplate()"
                [ngTemplateOutletContext]="context"
              />
            </div>
          </li>
        }
      </ol>
    }
  `,
})
export class TimelineComponent<T> {
  /** Events to render, in order. */
  readonly value = input<readonly T[]>([]);
  /** Direction the events flow in. */
  readonly layout = input<TimelineLayout>('vertical');
  /** Where the marker line sits relative to the content. */
  readonly align = input<TimelineAlign>('left');
  /** Extra classes merged on the host. */
  readonly class = input('', { alias: 'class' });
  /** Accessible name of the ordered list. */
  readonly ariaLabel = input<string | undefined>(undefined);
  /** Id of the element that names the ordered list. */
  readonly ariaLabelledBy = input<string | undefined>(undefined);

  protected readonly contentTemplate = contentChild.required('content', { read: TemplateRef });
  protected readonly markerTemplate = contentChild('marker', { read: TemplateRef });
  protected readonly oppositeTemplate = contentChild('opposite', { read: TemplateRef });

  protected readonly hostClass = computed(() => mergeClasses('block', this.class()));
  protected readonly listClass = computed(() =>
    this.isHorizontal() ? 'flex flex-row items-stretch' : 'flex flex-col',
  );
  protected readonly showOpposite = computed(
    () => !!this.oppositeTemplate() || this.align() === 'alternate',
  );

  private readonly isHorizontal = computed(() => this.layout() === 'horizontal');

  protected contextFor(item: T, index: number, count: number): TimelineTemplateContext<T> {
    return { $implicit: item, index, first: index === 0, last: index === count - 1 };
  }

  protected isReversed(index: number): boolean {
    const align = this.align();
    if (align === 'alternate') return index % 2 === 1;
    return align === (this.isHorizontal() ? 'bottom' : 'right');
  }

  protected itemClass(reversed: boolean): string {
    if (this.isHorizontal()) {
      return mergeClasses('relative flex flex-1 gap-3', reversed ? 'flex-col-reverse' : 'flex-col');
    }
    return mergeClasses('relative flex gap-3', reversed ? 'flex-row-reverse' : 'flex-row');
  }

  protected oppositeClass(reversed: boolean): string {
    if (this.isHorizontal()) return 'min-w-0 flex-1';
    return mergeClasses('min-w-0 flex-1 pb-6', reversed ? 'text-left' : 'text-right');
  }

  protected separatorClass(): string {
    return this.isHorizontal() ? 'flex flex-row items-center' : 'flex flex-col items-center';
  }

  protected connectorClass(): string {
    return this.isHorizontal()
      ? 'h-px flex-1 bg-surface-200 dark:bg-surface-700'
      : 'w-px flex-1 bg-surface-200 dark:bg-surface-700';
  }

  protected contentClass(reversed: boolean): string {
    if (this.isHorizontal()) return 'min-w-0 flex-1 pr-6';
    return mergeClasses('min-w-0 flex-1 pb-6', reversed ? 'text-right' : 'text-left');
  }
}
