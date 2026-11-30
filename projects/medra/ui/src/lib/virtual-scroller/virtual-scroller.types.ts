/** Context given to the item and `#loadingItem` templates of `med-virtual-scroller` for each rendered row. */
export interface VirtualScrollerItemContext<T> {
  /** The item itself (`let-item`); `null` or `undefined` for a row not loaded yet. */
  $implicit: T;
  /** Position of the item in `items`. */
  index: number;
  /** Number of items in `items`, not just the rendered ones. */
  count: number;
  /** Whether the item is the first one. */
  first: boolean;
  /** Whether the item is the last one. */
  last: boolean;
  /** Whether `index` is even. */
  even: boolean;
  /** Whether `index` is odd. */
  odd: boolean;
  /** With `orientation` `both`, the cell width from `itemSize`; `null` otherwise. */
  cellWidth: number | null;
}

/** Range of rows `lazyLoad` asks the consumer to load: `first` inclusive, `last` exclusive. */
export interface VirtualScrollerLazyLoadEvent {
  readonly first: number;
  readonly last: number;
}

/** Context given to the `#loaderIcon` template: `$implicit` is `loadingLabel`, for the icon's accessible name. */
export interface VirtualScrollerLoaderIconContext {
  $implicit: string;
}
