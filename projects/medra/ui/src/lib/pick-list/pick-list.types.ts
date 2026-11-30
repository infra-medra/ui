/** Payload of `sourceFilter` and `targetFilter`. */
export interface PickListFilterEvent<T> {
  /** The trimmed text of the filter box. */
  readonly query: string;
  /** The items now visible in that list. */
  readonly value: readonly T[];
}
