/** Payload of the OrderList `filter` output. */
export interface OrderListFilterEvent<T> {
  /** The trimmed text of the filter box. */
  readonly query: string;
  /** The items now visible in the list. */
  readonly value: readonly T[];
}

/** Context of the `#item` template and the unnamed item template. */
export interface OrderListItemTemplateContext<T> {
  /** The item. */
  readonly $implicit: T;
  /** Position of the item among the visible (possibly filtered) options. */
  readonly index: number;
  /** Whether the item is selected. */
  readonly selected: boolean;
  /** Whether the item is disabled. */
  readonly disabled: boolean;
}

/** Callbacks a `#filter` template uses to drive the filter. */
export interface OrderListFilterOptions {
  /** Applies `value` as the query and emits `filter`, as typing in the built-in box does. */
  readonly filter: (value: string) => void;
  /** Clears the query. */
  readonly reset: () => void;
}

/** Context of the `#filter` template. */
export interface OrderListFilterTemplateContext {
  /** The current query, untrimmed. */
  readonly $implicit: string;
  readonly options: OrderListFilterOptions;
}
