import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DestroyRef,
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
  signal,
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
  VirtualScrollerLoaderIconContext,
} from './virtual-scroller.types';

/** `itemSize` accepts a number (or numeric string) or a `[rowHeight, cellWidth]` pair. */
function toItemSize(
  value: number | string | readonly [number, number],
): number | readonly [number, number] {
  return Array.isArray(value)
    ? [Number(value[0]), Number(value[1])]
    : numberAttribute(value as number | string, 40);
}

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
 * rows. The consumer must give the scroller an explicit size (e.g. `class="h-96"`): `class` styles the
 * host and the viewport fills it, because the CDK viewport uses `contain: strict` and never grows
 * with its content.
 *
 * **Grid.** With `orientation` `both`, `itemSize` may be `[rowHeight, cellWidth]` (a number sets
 * both). Rows are virtualized vertically and render all their cells; a row may be wider than the
 * viewport, which then scrolls sideways, and the templates receive `cellWidth` to size the cells.
 * The CDK virtualizes a single axis, so columns are not virtualized.
 *
 * **Templates.** Each item renders with the `#item` template, or the unnamed projected template,
 * receiving a {@link VirtualScrollerItemContext}: the item as `$implicit` plus `index`, `count`,
 * `first`, `last`, `even` and `odd`, all relative to the full `items` list, and `cellWidth` (grid
 * only, else `null`). When a `#loadingItem`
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
 * them. `last` is exclusive in both flavors. With `delay`, the check waits until the rendered range
 * has stayed the same for that many milliseconds and then runs once, so fast scrolling does not
 * fire a request per range.
 *
 * **Loading.** `loading` marks the list `aria-busy` and, by default, renders a trailing spinner row;
 * it does not gate `lazyLoad`. With `showLoader`, the loader shows while `loading` or while a delayed
 * check waits: a projected `#loader` template replaces every rendered row (skeleton rows, say),
 * otherwise an overlay covers the viewport with the `#loaderIcon` template or a spinner.
 *
 * **Scrolling.** `scrollToIndex()` passes through to the CDK viewport, and `scrollIndexChange` emits
 * `{ first, last }` whenever the rendered range changes.
 *
 * **Accessibility.** The viewport is a `list` and each rendered row a `listitem` with `aria-setsize`
 * (all items) and `aria-posinset`, so assistive technology knows a row's place in the full list even
 * though only a few rows exist in the DOM. Name the list with `ariaLabel` or `ariaLabelledBy`. The
 * viewport is focusable (`tabindex`, default `0`) so keyboard users can scroll it; the loading
 * spinners are labelled by `loadingLabel`, which a `#loaderIcon` template receives as `$implicit`.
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
  host: { '[class]': 'hostClass()', '[attr.tabindex]': 'null' },
  template: `
    <cdk-virtual-scroll-viewport
      [itemSize]="rowSize()"
      [orientation]="orientation() === 'horizontal' ? 'horizontal' : 'vertical'"
      [attr.data-orientation]="orientation()"
      [class]="viewportClass()"
      role="list"
      [attr.tabindex]="tabindex()"
      [attr.aria-label]="ariaLabel() ?? null"
      [attr.aria-labelledby]="ariaLabelledBy() ?? null"
      [attr.aria-busy]="loading() ? 'true' : null"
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
        [style.height.px]="orientation() === 'horizontal' ? null : rowSize()"
        [style.width.px]="orientation() === 'horizontal' ? rowSize() : null"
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
            cellWidth: cellWidth(),
          }"
        />
      </div>
      @if (loading() && !showLoader()) {
        <div
          data-virtual-scroller-loading
          role="listitem"
          class="flex items-center justify-center"
          [style.height.px]="rowSize()"
        >
          <med-progress-spinner size="sm" [ariaLabel]="loadingLabel()" />
        </div>
      }
    </cdk-virtual-scroll-viewport>
    @if (showLoader() && loaderActive() && !loaderTemplate()) {
      <div
        data-virtual-scroller-loader
        class="absolute inset-0 flex items-center justify-center rounded-[inherit] bg-surface-0/70 dark:bg-surface-900/70"
      >
        @if (loaderIconTemplate(); as icon) {
          <ng-container
            [ngTemplateOutlet]="icon"
            [ngTemplateOutletContext]="{ $implicit: loadingLabel() }"
          />
        } @else {
          <med-progress-spinner [ariaLabel]="loadingLabel()" />
        }
      </div>
    }
  `,
})
export class VirtualScrollerComponent<T> {
  /** Items to render. With `lazy`, the whole list, with `null`/`undefined` for rows not loaded yet. */
  readonly items = input<readonly T[]>([]);
  /**
   * Fixed item size in pixels: the row height, or the column width when horizontal. Default `40`.
   * With `orientation` `both`, `[rowHeight, cellWidth]`; a number sets both.
   */
  readonly itemSize = input<
    number | readonly [number, number],
    number | string | readonly [number, number]
  >(40, {
    transform: toItemSize,
  });
  /** Scroll direction. `both` virtualizes rows and lets wide rows scroll sideways (a grid). */
  readonly orientation = input<'vertical' | 'horizontal' | 'both'>('vertical');
  /** Identity of each row for DOM reuse. Default: the index. */
  readonly trackBy = input<(index: number, item: T) => unknown>((index) => index);
  /** Without `lazy`: how many rows before the end of `items` to fire `lazyLoad`, so fetching starts before the user reaches a blank area. */
  readonly lazyLoadThreshold = input(10, { transform: numberAttribute });
  /** Marks the list busy and shows a loader (see `showLoader`). Purely presentational: it does not gate `lazyLoad`. */
  readonly loading = input(false, { transform: booleanAttribute });
  /** While loading (or waiting for `delay`), show the `#loader` rows or an overlay instead of the trailing spinner row. */
  readonly showLoader = input(false, { transform: booleanAttribute });
  /** Milliseconds the rendered range must stay unchanged before the `lazyLoad` check runs. `0` (default) checks at once. */
  readonly delay = input(0, { transform: numberAttribute });
  /** Accessible label of the loading spinners (trailing row and overlay); also passed to `#loaderIcon` as `$implicit`. */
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
  protected readonly loaderTemplate =
    contentChild<TemplateRef<VirtualScrollerItemContext<T>>>('loader');
  protected readonly loaderIconTemplate =
    contentChild<TemplateRef<VirtualScrollerLoaderIconContext>>('loaderIcon');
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
    const namedAnchors = new Set(
      [this.loadingItemTemplate(), this.loaderTemplate(), this.loaderIconTemplate()].map(
        (template) => template?.elementRef.nativeElement,
      ),
    );
    const host = this.hostRef.nativeElement;
    return (
      (this.projectedTemplates().find((template) => {
        const anchor = template.elementRef.nativeElement as Node;
        return !namedAnchors.has(anchor) && !host.contains(anchor);
      }) as TemplateRef<VirtualScrollerItemContext<T>> | undefined) ?? null
    );
  });
  private readonly viewport = viewChild(CdkVirtualScrollViewport);

  /** The consumer's `class` sizes and styles the host only; the viewport fills it, so borders are not drawn twice. */
  protected readonly hostClass = computed(() => mergeClasses('relative block', this.class()));
  /**
   * Horizontal lists lay the CDK content wrapper out as one row; its children would otherwise stack.
   * Grids keep the wrapper at least as wide as the viewport so narrow rows still fill it.
   */
  protected readonly viewportClass = computed(() =>
    mergeClasses(
      'h-full w-full rounded-[inherit]',
      this.orientation() === 'horizontal' &&
        '[&_.cdk-virtual-scroll-content-wrapper]:flex [&_.cdk-virtual-scroll-content-wrapper]:h-full',
      this.orientation() === 'both' && '[&_.cdk-virtual-scroll-content-wrapper]:min-w-full',
    ),
  );
  protected readonly itemClass = computed(() => {
    switch (this.orientation()) {
      case 'horizontal':
        return 'h-full shrink-0';
      case 'both':
        // Grid rows may be wider than the viewport, which then scrolls sideways.
        return 'w-max min-w-full';
      default:
        return null;
    }
  });
  protected readonly rowSize = computed(() => {
    const size = this.itemSize();
    return typeof size === 'number' ? size : size[0];
  });
  protected readonly cellWidth = computed(() => {
    if (this.orientation() !== 'both') {
      return null;
    }
    const size = this.itemSize();
    return typeof size === 'number' ? size : size[1];
  });
  /** True while a delayed `lazyLoad` check waits for the range to settle. */
  private readonly pending = signal(false);
  protected readonly loaderActive = computed(() => this.loading() || this.pending());
  private pendingTimer: ReturnType<typeof setTimeout> | null = null;

  private lastRequestedFirst = -1;
  private readonly requested = new Set<number>();
  private lastCount = -1;
  private lastRange: RenderedRange | null = null;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.clearPending());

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
        this.scheduleCheck();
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
          this.scheduleCheck();
        }
      });
    });
  }

  /** Runs the `lazyLoad` check on the last range now, or once the range has settled for `delay` ms. */
  private scheduleCheck(): void {
    const delay = this.delay();
    if (delay <= 0) {
      if (this.lastRange) {
        this.requestRows(this.lastRange);
      }
      return;
    }
    this.clearPending();
    this.pending.set(true);
    this.pendingTimer = setTimeout(() => {
      this.pendingTimer = null;
      this.pending.set(false);
      if (this.lastRange) {
        this.requestRows(this.lastRange);
      }
      this.changeDetector.markForCheck();
    }, delay);
  }

  private clearPending(): void {
    if (this.pendingTimer !== null) {
      clearTimeout(this.pendingTimer);
      this.pendingTimer = null;
    }
  }

  /** Direct passthrough to `CdkVirtualScrollViewport.scrollToIndex()`. */
  scrollToIndex(index: number, behavior: ScrollBehavior = 'auto'): void {
    this.viewport()?.scrollToIndex(index, behavior);
  }

  protected templateFor(item: T): TemplateRef<VirtualScrollerItemContext<T>> | null {
    const loader = this.loaderTemplate();
    if (loader && this.showLoader() && this.loaderActive()) {
      return loader;
    }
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
