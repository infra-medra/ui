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

/** How a node relates to the current search: `match`, the `active` match the navigation is on, or `dim` for the rest. */
export type OrgChartSearchState = 'match' | 'active' | 'dim';

export type OrgChartSelectionMode = 'single' | 'multiple' | 'checkbox' | null;

/** Collapsed state by node `key`: `true` means collapsed; a missing key means expanded. */
export type OrgChartCollapsedKeys = Readonly<Record<string, boolean>>;

/** Context of the `#node` template. */
export interface OrgChartNodeTemplateContext<T = unknown> {
  /** The node. */
  readonly $implicit: OrgChartNode<T>;
  /** Depth in the chart, 1 for roots. */
  readonly level: number;
  /** Whether the node's children show. */
  readonly expanded: boolean;
  /** Whether the node is in the selection (fully checked in checkbox mode). */
  readonly selected: boolean;
}

/** Context of the `#togglerIcon` template. */
export interface OrgChartTogglerIconContext {
  /** Whether the node's children show. */
  readonly $implicit: boolean;
}

/** Context of the `#collapseButton` template. */
export interface OrgChartCollapseButtonContext<T = unknown> {
  /** The node. */
  readonly $implicit: OrgChartNode<T>;
  /** Whether the node's children show. */
  readonly expanded: boolean;
  /** Collapses or expands the node exactly as the built-in toggle does. */
  readonly toggle: () => void;
}

/** Context of the `#checkboxIcon` template. */
export interface OrgChartCheckboxIconContext {
  /** Whether the node is fully checked. */
  readonly $implicit: boolean;
  /** Whether only some of the node's selectable descendants are checked. */
  readonly partial: boolean;
}
