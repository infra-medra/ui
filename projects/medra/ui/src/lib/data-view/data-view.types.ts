/** How `med-data-view` lays out its items. */
export type DataViewLayout = 'list' | 'grid';

/** Sort direction of `sortField`: `1` ascending, `-1` descending. */
export type DataViewSortOrder = 1 | -1;

/** Where the embedded paginator renders relative to the items. */
export type DataViewPaginatorPosition = 'top' | 'bottom' | 'both';

/** Payload of `sortChange`. */
export interface DataViewSortEvent {
  readonly sortField: string | null;
  readonly sortOrder: DataViewSortOrder;
}

/** Payload of `lazyLoad`: the page, page size, sort and trimmed search text the server should apply. */
export interface DataViewLazyLoadEvent {
  readonly first: number;
  readonly rows: number;
  readonly sortField: string | null;
  readonly sortOrder: DataViewSortOrder;
  /** Trimmed search text; `''` when the search box is empty or absent. */
  readonly filter: string;
}

/** Context of the `#header` and `#footer` templates. */
export interface DataViewTemplateContext<T> {
  /** The whole `value` array. */
  readonly $implicit: readonly T[];
  /** The current layout. */
  readonly layout: DataViewLayout;
  /** Sets `layout` and emits `layoutChange`, for a layout switcher placed in the template. */
  readonly changeLayout: (layout: DataViewLayout) => void;
}

/** Context of the `#list` and `#grid` page templates. */
export interface DataViewPageTemplateContext<T> {
  /** The items of the current page, after filtering and sorting. */
  readonly $implicit: readonly T[];
}

/** Context of the `#item` template. */
export interface DataViewItemTemplateContext<T> {
  readonly $implicit: T;
}
