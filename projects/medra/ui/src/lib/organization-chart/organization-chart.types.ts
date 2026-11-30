export interface OrgChartNode<T = unknown> {
  readonly label: string;
  /** Identifies the node in `collapsedKeys`. */
  readonly key?: string;
  /** Free-form data for the consumer (templates, event handlers). */
  readonly data?: T;
  readonly children?: readonly OrgChartNode<T>[];
  /** Initial expand state for this node's children. Default `true`. */
  readonly expanded?: boolean;
  /** Opts this node out of selection even when `selectionMode` is set (e.g. a vacant position). Default `true`. */
  readonly selectable?: boolean;
  readonly class?: string;
}

export type OrgChartSelectionMode = 'single' | 'multiple' | 'checkbox' | null;

/** Collapsed state by node `key`: `true` means collapsed; a missing key means expanded. */
export type OrgChartCollapsedKeys = Readonly<Record<string, boolean>>;
