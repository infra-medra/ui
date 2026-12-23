import { TemplateRef } from '@angular/core';
import {
  OrgChartCheckboxIconContext,
  OrgChartCollapseButtonContext,
  OrgChartNode,
  OrgChartNodeTemplateContext,
  OrgChartSearchState,
  OrgChartSelectionMode,
  OrgChartTogglerIconContext,
} from './organization-chart.types';

/**
 * Coordinator `OrgChartNodeComponent` reaches up to via DI
 * (`inject(OrgChartHost)`) — selection state lives on the top-level
 * `OrganizationChartComponent` (one `selection` model for the whole tree),
 * but the click that changes it happens deep inside whichever recursively-
 * nested `OrgChartNodeComponent` the user actually clicked. Same reverse-
 * direction DI shape `AccordionHost`/`SplitterHost` already established in
 * this library (see either's own doc for why an abstract class avoids a
 * circular import between the host and the leaf component) — `mode()` is
 * read too, not just the two write actions, so a node knows whether to
 * render itself as selectable at all without needing its own
 * `selectionMode` input threaded through every recursive level.
 */
export abstract class OrgChartHost {
  abstract mode(): OrgChartSelectionMode;
  abstract isSelected(node: OrgChartNode): boolean;
  /** Only meaningful in `'checkbox'` mode — some but not all of `node`'s selectable descendants are checked. Always `false` in every other mode. */
  abstract isIndeterminate(node: OrgChartNode): boolean;
  abstract toggleSelect(node: OrgChartNode): void;
  /** Reports a node's expand/collapse state actually changing (click on the toggle, or ArrowDown expanding a collapsed node) — see `OrganizationChartComponent`'s own `nodeExpand`/`nodeCollapse` outputs; keyed nodes are also written back into `collapsedKeys` while it is set. */
  abstract reportExpandedChange(node: OrgChartNode, expanded: boolean): void;
  /** Whether a node's children show: always when not `collapsible`; from `collapsedKeys` for keyed nodes while it is set; else from `node.expanded`. Nodes re-seed their local state from this answer. */
  abstract isExpanded(node: OrgChartNode): boolean;
  /** The node's state in the current search, or `null` when there is no search. */
  abstract searchState(node: OrgChartNode): OrgChartSearchState | null;
  /** Flat (canvas) view: moves keyboard focus along the layout for an arrow key, `Home` or `End` pressed on `node`; expands a collapsed parent on the key that leads to its children. */
  abstract navigate(node: OrgChartNode, key: string): void;
  /** Flat (canvas) view: registers the element of `node`'s box so navigation can focus it; returns the function that unregisters it. */
  abstract registerBox(node: OrgChartNode, element: HTMLElement): () => void;
  /** Flat (canvas) view: brings `node` into view when it was focused outside the visible area. */
  abstract revealNode(node: OrgChartNode): void;
  /** Whether nodes render a collapse toggle. */
  abstract isCollapsible(): boolean;
  /** Whether a node can be selected: selection on (`selectionMode` set and `selectable`) and the node not opted out. */
  abstract canSelect(node: OrgChartNode): boolean;
  /** Resolved `gap` in pixels: `[horizontal, vertical]`. */
  abstract gapPx(): readonly [number, number];
  /** Projected `#node` template, if any. */
  abstract nodeTemplate(): TemplateRef<OrgChartNodeTemplateContext> | undefined;
  /** Projected `#togglerIcon` template, if any. */
  abstract togglerIconTemplate(): TemplateRef<OrgChartTogglerIconContext> | undefined;
  /** Projected `#collapseButton` template, if any. */
  abstract collapseButtonTemplate(): TemplateRef<OrgChartCollapseButtonContext> | undefined;
  /** Projected `#checkboxIcon` template, if any. */
  abstract checkboxIconTemplate(): TemplateRef<OrgChartCheckboxIconContext> | undefined;
}
