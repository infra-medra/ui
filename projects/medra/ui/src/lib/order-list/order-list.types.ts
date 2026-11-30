/** Payload of the OrderList `filter` output. */
export interface OrderListFilterEvent<T> {
  /** The trimmed text of the filter box. */
  readonly query: string;
  /** The items now visible in the list. */
  readonly value: readonly T[];
}
