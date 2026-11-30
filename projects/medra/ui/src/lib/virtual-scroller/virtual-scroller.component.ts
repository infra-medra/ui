import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  TemplateRef,
  booleanAttribute,
  computed,
  contentChild,
  contentChildren,
  effect,
  inject,
  input,
  numberAttribute,
  output,
  untracked,
  viewChild,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import {
  CdkFixedSizeVirtualScroll,
  CdkVirtualForOf,
  CdkVirtualScrollViewport,
} from '@angular/cdk/scrolling';
import { ProgressSpinnerComponent } from '../progress-spinner/progress-spinner.component';
import { mergeClasses } from '../utils/merge-classes';
import type {
  VirtualScrollerItemContext,
  VirtualScrollerLazyLoadEvent,
} from './virtual-scroller.types';

/** A rendered range of rows, `end` exclusive (the shape of the CDK's own range). */
interface RenderedRange {
  readonly start: number;
  readonly end: number;
}

/**
 * VirtualScroller: a themed wrapper around Angular CDK's `CdkVirtualScrollViewport` and
 * `CdkFixedSizeVirtualScroll` that keeps only a window of rows in the DOM, however long `items` is.
 * Virtualization is the CDK's, not a reimplementation, the same way `SelectPanelComponent`
 * virtualizes its option list.
 *
 * **Sizing.** `itemSize` is a fixed pixel size (row height, or column width when `orientation` is
 * `horizontal`): the CDK computes the scrollable size as `itemSize * items.length` without measuring
 * rows. The consumer must give the viewport an explicit size (e.g. `class="h-96"`), because the CDK
 * viewport uses `contain: strict` and never grows with its content.
 *
 * **Templates.** Each item renders with the `#item` template, or the unnamed projected template,
 * receiving a {@link VirtualScrollerItemContext}: the item as `$implicit` plus `index`, `count`,
 * `first`, `last`, `even` and `odd`, all relative to the full `items` list. When a `#loadingItem`
 * template is projected, it renders instead for items that are `null` or `undefined` — placeholders
 * for rows not loaded yet; other falsy items (`0`, `''`, `false`) render normally.
 *
 * **Lazy loading, two flavors.** Without `lazy` (default), `items` is "everything loaded so far":
 * once the rendered range comes within `lazyLoadThreshold` rows of its end, `lazyLoad` emits
 * `{ first, last }` with `first` the next index to append and `last` a same-sized chunk hint, once per
 * item count. With `lazy`, `items` is the whole list, with `null`/`undefined` for rows not fetched
 * yet: `lazyLoad` emits the rows of the rendered range that no earlier event covered — one event per
 * `step`-sized block when `step` is set, else one event for the unrequested span — and forgets those
 * requests when the item count changes. Replacing `items` with loaded data of the same length keeps
 * them. `last` is exclusive in both flavors. `loading` renders a trailing spinner row; it does not
 * gate `lazyLoad`.
 *
 * **Scrolling.** `scrollToIndex()` passes through to the CDK viewport, and `scrollIndexChange` emits
 * `{ first, last }` whenever the rendered range changes.
 *
 * **Accessibility.** The viewport is a `list` and each rendered row a `listitem` with `aria-setsize`
 * (all items) and `aria-posinset`, so assistive technology knows a row's place in the full list even
 * though only a few rows exist in the DOM. Name the list with `ariaLabel` or `ariaLabelledBy`. The
 * viewport is focusable (`tabindex`, default `0`) so keyboard users can scroll it; the loading row's
 * spinner is labelled by `loadingLabel`.
 */
@Component({
  selector: 'med-virtual-scroller',
  standalone: true,
  imports: [
    NgTemplateOutlet,
    CdkVirtualScrollViewport,
    CdkFixedSizeVirtualScroll,
    CdkVirtualForOf,
    ProgressSpinnerComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block', '[attr.tabindex]': 'null' },
  template: `
    <cdk-virtual-scroll-viewport
      [itemSize]="itemSize()"
      [orientation]="orientation() === 'horizontal' ? 'horizontal' : 'vertical'"
      [attr.data-orientation]="orientation()"
      [class]="viewportClass()"
      role="list"
      [attr.tabindex]="tabindex()"
      [attr.aria-label]="ariaLabel() ?? null"
      [attr.aria-labelledby]="ariaLabelledBy() ?? null"
    >
      <div
        *cdkVirtualFor="
          let item of items();
          trackBy: trackBy();
          let i = index;
          let c = count;
          let f = first;
          let l = last;
          let e = even;
          let o = odd
        "
        data-virtual-scroller-item
        [class]="itemClass()"
        role="listitem"
        [attr.aria-setsize]="c"
        [attr.aria-posinset]="i + 1"
        [style.height.px]="orientation() === 'horizontal' ? null : itemSize()"
        [style.width.px]="orientation() === 'horizontal' ? itemSize() : null"
      >
        <ng-container
          [ngTemplateOutlet]="templateFor(item)"
          [ngTemplateOutletContext]="{
            $implicit: item,
            index: i,
            count: c,
            first: f,
            last: l,
            even: e,
            odd: o,
          }"
        />
      </div>
      @if (loading()) {
        <div
          data-virtual-scroller-loading
          role="listitem"
          class="flex items-center justify-center"
          [style.height.px]="itemSize()"
        >
          <med-progress-spinner size="sm" [ariaLabel]="loadingLabel()" />
        </div>
      }
    </cdk-virtual-scroll-viewport>
  `,
})
export class VirtualScrollerComponent<T> {
  /** Items to render. With `lazy`, the whole list, with `null`/`undefined` for rows not loaded yet. */
  readonly items = input<readonly T[]>([]);
  /** Fixed row height (column width when horizontal), in pixels. Default `40`. */
  readonly itemSize = input(40, { transform: numberAttribute });
  /** Scroll direction. `both` currently scrolls vertically. */
  readonly orientation = input<'vertical' | 'horizontal' | 'both'>('vertical');
  /** Identity of each row for DOM reuse. Default: the index. */
  readonly trackBy = input<(index: number, item: T) => unknown>((index) => index);
  /** Without `lazy`: how many rows before the end of `items` to fire `lazyLoad`, so fetching starts before the user reaches a blank area. */
  readonly lazyLoadThreshold = input(10, { transform: numberAttribute });
  /** Renders a trailing spinner row. Purely presentational: it does not gate `lazyLoad`. */
  readonly loading = input(false, { transform: booleanAttribute });
  /** Accessible label of the loading row's spinner. */
  readonly loadingLabel = input('Loading');
  /** Placeholder lazy loading: `lazyLoad` asks for the rendered rows not requested yet (see class doc). */
  readonly lazy = input(false, { transform: booleanAttribute });
  /** With `lazy`: size of the blocks `lazyLoad` requests. `0` (default) requests the unrequested span of the rendered range. */
  readonly step = input(0, { transform: numberAttribute });
  /** Accessible name of the list. */
  readonly ariaLabel = input<string | undefined>(undefined);
  /** Id of the element that names the list. */
  readonly ariaLabelledBy = input<string | undefined>(undefined);
  /** Tab index of the scrolling list. Default `0`, so keyboard users can scroll it. */
  readonly tabindex = input(0, { transform: numberAttribute });
  /** Extra classes merged on the viewport. */
  readonly class = input('', { alias: 'class' });

  /** Rows to load: see the class doc for the append and placeholder flavors. `last` is exclusive. */
  readonly lazyLoad = output<VirtualScrollerLazyLoadEvent>();
  /** Emits `{ first, last }`, the newly rendered range, every time it changes — not threshold-gated like `lazyLoad`. */
  readonly scrollIndexChange = output<{ readonly first: number; readonly last: number }>();

  private readonly namedItemTemplate =
    contentChild<TemplateRef<VirtualScrollerItemContext<T>>>('item');
  private readonly loadingItemTemplate =
    contentChild<TemplateRef<VirtualScrollerItemContext<T>>>('loadingItem');
  private readonly hostRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly changeDetector = inject(ChangeDetectorRef);
  /** Includes templates nested in wrapper elements. */
  private readonly projectedTemplates = contentChildren(TemplateRef, { descendants: true });
  /**
   * The template rows render with: `#item`, else the first projected template that is neither named
   * nor declared inside a rendered row. Each query builds its own `TemplateRef` wrapper, so templates
   * are compared by their anchor node.
   */
  private readonly itemTemplate = computed(() => {
    const named = this.namedItemTemplate();
    if (named) {
      return named;
    }
    const namedAnchors = new Set([this.loadingItemTemplate()?.elementRef.nativeElement]);
    const host = this.hostRef.nativeElement;
    return (
      (this.projectedTemplates().find((template) => {
        const anchor = template.elementRef.nativeElement as Node;
        return !namedAnchors.has(anchor) && !host.contains(anchor);
      }) as TemplateRef<VirtualScrollerItemContext<T>> | undefined) ?? null
    );
  });
  private readonly viewport = viewChild(CdkVirtualScrollViewport);

  /** Horizontal lists lay the CDK content wrapper out as one row; its children would otherwise stack. */
  protected readonly viewportClass = computed(() =>
    mergeClasses(
      'h-full w-full',
      this.orientation() === 'horizontal' &&
        '[&_.cdk-virtual-scroll-content-wrapper]:flex [&_.cdk-virtual-scroll-content-wrapper]:h-full',
      this.class(),
    ),
  );
  protected readonly itemClass = computed(() =>
    this.orientation() === 'horizontal' ? 'h-full shrink-0' : null,
  );

  private lastRequestedFirst = -1;
  private readonly requested = new Set<number>();
  private lastCount = -1;
  private lastRange: RenderedRange | null = null;

  constructor() {
    effect((onCleanup) => {
      const vp = this.viewport();
      if (!vp) {
        return;
      }
      const subscription = vp.renderedRangeStream.subscribe((range) => {
        this.lastRange = range;
        // The rows are stamped by `CdkVirtualForOf` during this view's check, so a new range must mark it.
        this.changeDetector.markForCheck();
        this.scrollIndexChange.emit({ first: range.start, last: range.end });
        this.requestRows(range);
      });
      onCleanup(() => subscription.unsubscribe());
    });

    // A new item count can leave the rendered range unchanged, so the range is re-checked here.
    effect(() => {
      const count = this.items().length;
      untracked(() => {
        if (count === this.lastCount) {
          return;
        }
        this.lastCount = count;
        this.requested.clear();
        if (this.lastRange) {
          this.requestRows(this.lastRange);
        }
      });
    });
  }

  /** Direct passthrough to `CdkVirtualScrollViewport.scrollToIndex()`. */
  scrollToIndex(index: number, behavior: ScrollBehavior = 'auto'): void {
    this.viewport()?.scrollToIndex(index, behavior);
  }

  protected templateFor(item: T): TemplateRef<VirtualScrollerItemContext<T>> | null {
    const loadingItem = this.loadingItemTemplate();
    return loadingItem && (item === null || item === undefined) ? loadingItem : this.itemTemplate();
  }

  private requestRows(range: RenderedRange): void {
    if (this.lazy()) {
      this.requestUnloadedRows(range);
    } else {
      this.maybeEmitLazyLoad(range);
    }
  }

  private maybeEmitLazyLoad(range: RenderedRange): void {
    const total = this.items().length;
    if (range.end < total - this.lazyLoadThreshold()) {
      return;
    }
    if (this.lastRequestedFirst === total) {
      return;
    }
    this.lastRequestedFirst = total;
    const chunkSize = Math.max(1, range.end - range.start);
    this.lazyLoad.emit({ first: total, last: total + chunkSize });
  }

  private requestUnloadedRows(range: RenderedRange): void {
    const count = this.items().length;
    const start = Math.max(0, range.start);
    const end = Math.min(range.end, count);
    if (start >= end) {
      return;
    }
    const step = this.step();
    if (step > 0) {
      for (let block = Math.floor(start / step) * step; block < end; block += step) {
        const blockEnd = Math.min(block + step, count);
        if (!this.hasUnrequested(Math.max(block, start), Math.min(blockEnd, end))) {
          continue;
        }
        this.markRequested(block, blockEnd);
        this.lazyLoad.emit({ first: block, last: blockEnd });
      }
      return;
    }
    let first = -1;
    let last = -1;
    for (let index = start; index < end; index++) {
      if (!this.requested.has(index)) {
        if (first < 0) {
          first = index;
        }
        last = index + 1;
      }
    }
    if (first < 0) {
      return;
    }
    this.markRequested(first, last);
    this.lazyLoad.emit({ first, last });
  }

  private hasUnrequested(from: number, to: number): boolean {
    for (let index = from; index < to; index++) {
      if (!this.requested.has(index)) {
        return true;
      }
    }
    return false;
  }

  private markRequested(from: number, to: number): void {
    for (let index = from; index < to; index++) {
      this.requested.add(index);
    }
  }
}
