/** Payload of `sourceFilter` and `targetFilter`. */
export interface PickListFilterEvent<T> {
  /** The trimmed text of the filter box. */
  readonly query: string;
  /** The items now visible in that list. */
  readonly value: readonly T[];
}

/** Context of the `#item`, `#sourceItem` and `#targetItem` templates. */
export interface PickListItemTemplateContext<T> {
  /** The item. */
  readonly $implicit: T;
  /** Position of the item in the visible (possibly filtered) list. */
  readonly index: number;
  /** Whether the item is selected in its list. */
  readonly selected: boolean;
  /** Whether the item is disabled in its list. */
  readonly disabled: boolean;
}

/** Callbacks a `#sourceFilter` or `#targetFilter` template uses to drive its list's filter. */
export interface PickListFilterOptions {
  /** Applies `value` as the query and emits the list's filter event, as typing in the built-in box does. */
  readonly filter: (value: string) => void;
  /** Clears the query. */
  readonly reset: () => void;
}

/** Context of the `#sourceFilter` and `#targetFilter` templates. */
export interface PickListFilterTemplateContext {
  /** The current query, untrimmed. */
  readonly $implicit: string;
  readonly options: PickListFilterOptions;
}
