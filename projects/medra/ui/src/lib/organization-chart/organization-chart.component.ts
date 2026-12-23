import { ChangeDetectionStrategy, Component, Injector, TemplateRef, afterNextRender, booleanAttribute, computed, contentChild, effect, inject, input, linkedSignal, model, output, signal, untracked, viewChild } from '@angular/core';
import { CanvasComponent, CanvasMinimapItem, CanvasMinimapPosition } from '@medra.dev/ui/canvas';
import { IconComponent } from '@medra.dev/ui/icon';
import { mergeClasses } from '@medra.dev/ui/utils';
import { OrgChartNodeComponent } from './org-chart-node.component';
import { OrgChartDirection, OrgChartNodeSize, OrgChartOrientation, computeOrgChartLayout, orgChartEdgePath } from './org-chart-layout';
import { OrgChartHost } from './organization-chart.tokens';
import {
  OrgChartCheckboxIconContext,
  OrgChartCollapseButtonContext,
  OrgChartCollapsedKeys,
  OrgChartNode,
  OrgChartNodeTemplateContext,
  OrgChartSearchState,
  OrgChartSelectionMode,
  OrgChartTogglerIconContext,
} from './organization-chart.types';

/** Charts with at most this many boxes open fitted to the viewport; bigger ones open on the first root at the current scale, since fitting them would make every box tiny and render all of them. */
const FIT_LIMIT = 200;

/** Margin in pixels around the visible area that is still rendered, and the grid the culling window snaps to. */
const CULL_MARGIN = 128;

function defaultSearch(node: OrgChartNode, query: string): boolean {
  return node.label.toLowerCase().includes(query.toLowerCase());
}

/** Selectable (i.e. not explicitly opted out) direct children of `node`. */
function selectableChildren(node: OrgChartNode): readonly OrgChartNode[] {
  return (node.children ?? []).filter((child) => child.selectable !== false);
}

/** Every selectable descendant of `node`, at any depth — not including `node` itself. */
function selectableDescendants(node: OrgChartNode): OrgChartNode[] {
  const result: OrgChartNode[] = [];
  for (const child of selectableChildren(node)) {
    result.push(child, ...selectableDescendants(child));
  }
  return result;
}

/** Path from a root down to (but excluding) `target`, or `[]` if `target` is a root itself or isn't in the chart. */
function findAncestorsIn(roots: readonly OrgChartNode[], target: OrgChartNode): OrgChartNode[] {
  for (const root of roots) {
    const path = findAncestors(root, target);
    if (path.length > 0) {
      return path;
    }
  }
  return [];
}

/** Path from `root` down to (but excluding) `target`, or `[]` if `target` is `root` itself or isn't in the tree. */
function findAncestors(root: OrgChartNode, target: OrgChartNode): OrgChartNode[] {
  function search(node: OrgChartNode, path: readonly OrgChartNode[]): OrgChartNode[] | null {
    if (node === target) {
      return [...path];
    }
    for (const child of node.children ?? []) {
      const found = search(child, [...path, node]);
      if (found) {
        return found;
      }
    }
    return null;
  }
  return search(root, []) ?? [];
}

/**
 * OrganizationChart primitive (Tier 4, first item): a hierarchy (`value`,
 * one root `OrgChartNode` or an array of roots, each in a `<li role="none">`
 * of the chart's `role="tree"` list) rendered with connector lines between a node and
 * its children, via the classic pure-CSS technique (each child `<li>` draws
 * its own half of the horizontal line above it, so the line only ever spans
 * between siblings, never past the outermost ones) rather than SVG or a
 * `<table>`-based layout — no extra rendering dependency, and the whole
 * tree stays real, selectable/focusable HTML.
 *
 * Selection (`selectionMode`/`selection`) is centralized here — one
 * `model()` for the whole tree — while each node's own expand/collapse
 * state is local to its own recursively-nested `OrgChartNodeComponent` (see
 * that file's doc for why, and for `OrgChartHost`'s doc for how a click deep
 * in the tree reaches back up to this component's `selection`).
 *
 * **`selectionMode: 'checkbox'`** (a niche but well-known pattern in
 * permission-style org charts). Unlike `TreeComponent`'s own `'checkbox'` mode
 * (still a flat `'multiple'`-equivalent toggle, no cascade — a separate,
 * still-open cut on that component), this one actually cascades: checking
 * a node checks every selectable descendant too, and an ancestor is only
 * added to `selection` once *all* of its own selectable children are
 * checked — recomputed one level at a time up the chain on every toggle,
 * not stored as some separate "fully checked" flag. A branch with only
 * *some* descendants checked reads as indeterminate purely by *not* being
 * in `selection` while still having a checked descendant somewhere below
 * it (`isIndeterminate()`) — no separate tri-state bookkeeping, just that
 * one invariant. `selection`'s shape is unchanged from `'multiple'` mode
 * (`readonly OrgChartNode[]`): a consumer reading it back sees exactly the
 * nodes whose checkbox is fully (not partially) checked, parents included.
 *
 * **Roots, spacing and collapsing**: `value` is one root node or an array of roots rendered side
 * by side (roots are siblings for ArrowLeft/ArrowRight/Home/End). `gap` sets, in pixels, the space
 * between sibling subtrees and between a node and its children (`32` by default, one number or
 * `[horizontal, vertical]`). `collapsible` (default `true`) shows the collapse toggles; when `false`
 * every node shows its children. `[(collapsedKeys)]` controls keyed nodes (`node.key`, `true` =
 * collapsed): while it is set, those nodes follow it and every toggle writes a new object back;
 * nodes without a key, and every node while it is `null`, keep their own state seeded from
 * `expanded`. `nodeExpand`/`nodeCollapse` emit the bare node on every toggle.
 *
 * **Selection events and switch**: `selectable` (default `true`) switches selection off for the whole
 * chart. `nodeSelect`/`nodeUnselect` emit the activated node when a click, Enter or Space adds it to or
 * removes it from the selection; nodes changed only by a checkbox cascade emit nothing.
 *
 * **Tree semantics**: the roots sit in a `role="tree"` list (`aria-multiselectable` in multiple and
 * checkbox modes); each node box is a `treeitem` with `aria-level`, `aria-expanded` and `aria-owns`
 * on parents (pointing at the children `group`), and `aria-selected` or `aria-checked` while
 * selection is on — see `OrgChartNodeComponent`.
 *
 * **Templates**: `#node` renders each box's content in place of the label
 * (`OrgChartNodeTemplateContext`: the node, `level`, `expanded`, `selected`) and names the treeitem;
 * `#togglerIcon` replaces the chevron inside the built-in toggle (`$implicit` = `expanded`);
 * `#collapseButton` replaces the whole toggle (`OrgChartCollapseButtonContext`, whose `toggle()`
 * behaves like the built-in button); `#checkboxIcon` replaces the checkbox icons in checkbox mode
 * (`$implicit` = checked, `partial`). Clicks and keys inside the toggle area never select the node,
 * and Enter or Space on the built-in toggle collapse or expand it.
 */
@Component({
  selector: 'med-organization-chart',
  standalone: true,
  imports: [OrgChartNodeComponent, CanvasComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'hostClass()' },
  providers: [{ provide: OrgChartHost, useExisting: OrganizationChartComponent }],
  template: `
    @if (viewport() === 'canvas') {
      <med-canvas
        class="size-full"
        [contentSize]="layout().bounds"
        [ariaLabel]="canvasLabel()"
        [showMinimap]="showMinimap()"
        [minimapPosition]="minimapPosition()"
        [minimapItems]="minimapItems()"
        [showToolbar]="showToolbar()"
      >
        <ng-template #toolbar>
          <label class="relative flex items-center">
            <input
              type="search"
              class="h-8 w-36 rounded-full border border-surface-200 bg-transparent px-3 text-[13px] text-surface-900 placeholder:text-surface-400 focus-visible:outline-none focus-visible:ring-(--focus-ring-width) focus-visible:ring-brand-500 dark:border-surface-700 dark:text-surface-50 dark:focus-visible:ring-brand-400"
              [attr.aria-label]="searchLabel()"
              [placeholder]="searchLabel()"
              [value]="searchQuery()"
              (input)="searchQuery.set($any($event.target).value)"
              (keydown)="onSearchKeydown($event)"
            />
          </label>
          <button type="button" [class]="toolButtonClass" [attr.aria-label]="previousMatchLabel()" [disabled]="matchCount() === 0" (click)="previousMatch()">
            <med-icon name="fa-solid fa-chevron-up" class="size-4" />
          </button>
          <button type="button" [class]="toolButtonClass" [attr.aria-label]="nextMatchLabel()" [disabled]="matchCount() === 0" (click)="nextMatch()">
            <med-icon name="fa-solid fa-chevron-down" class="size-4" />
          </button>
          <span class="mx-1.5 h-5 w-px bg-surface-200 dark:bg-surface-700" aria-hidden="true"></span>
          <button type="button" [class]="toolButtonClass" [attr.aria-label]="orientationLabel()" (click)="toggleOrientation()">
            <med-icon [name]="orientation() === 'vertical' ? 'fa-solid fa-arrows-left-right' : 'fa-solid fa-arrows-up-down'" class="size-4" />
          </button>
          <button type="button" [class]="toolButtonClass" [attr.aria-label]="expandAllLabel()" (click)="expandAll()">
            <med-icon name="fa-solid fa-square-plus" class="size-4" />
          </button>
          <button type="button" [class]="toolButtonClass" [attr.aria-label]="collapseAllLabel()" (click)="collapseAll()">
            <med-icon name="fa-solid fa-square-minus" class="size-4" />
          </button>
        </ng-template>
        <div role="tree" class="relative" [attr.aria-multiselectable]="multiselectable() ? 'true' : null" [style.width.px]="layout().bounds.width" [style.height.px]="layout().bounds.height">
          <svg class="pointer-events-none absolute left-0 top-0 overflow-visible" aria-hidden="true" [attr.width]="layout().bounds.width" [attr.height]="layout().bounds.height">
            @for (edge of visibleEdges(); track edge.to) {
              <path
                data-org-chart-edge
                [attr.data-active]="edge.active ? 'true' : null"
                [attr.d]="edge.d"
                fill="none"
                [class]="edge.active ? 'stroke-brand-500 dark:stroke-brand-400' : 'stroke-surface-300 dark:stroke-surface-600'"
                [attr.stroke-width]="edge.active ? 2 : 1"
              />
            }
          </svg>
          @for (box of visibleBoxes(); track box.node) {
            <div data-org-chart-box class="absolute" [style.left.px]="box.x" [style.top.px]="box.y" [style.width.px]="box.width" [style.height.px]="box.height">
              <med-org-chart-node
                [flat]="true"
                [node]="box.node"
                [level]="box.level"
                [position]="box.position"
                [setSize]="box.setSize"
                [hiddenCount]="box.hiddenCount"
                [expandLabel]="expandLabel()"
                [collapseLabel]="collapseLabel()"
              />
            </div>
          }
        </div>
      </med-canvas>
    } @else if (roots().length) {
      <ul role="tree" class="flex" [attr.aria-multiselectable]="multiselectable() ? 'true' : null">
        @for (root of roots(); track root) {
          <li role="none" class="flex flex-col items-center" [style.padding-left.px]="gapPx()[0] / 2" [style.padding-right.px]="gapPx()[0] / 2">
            <med-org-chart-node [node]="root" [level]="1" [expandLabel]="expandLabel()" [collapseLabel]="collapseLabel()" />
          </li>
        }
      </ul>
    }
    <span data-org-chart-search-status class="sr-only" aria-live="polite">{{ searchStatus() }}</span>
  `,
})
export class OrganizationChartComponent implements OrgChartHost {
  /** One root node, or several roots rendered side by side. */
  readonly value = input<OrgChartNode | readonly OrgChartNode[] | null>(null);
  readonly selectionMode = input<OrgChartSelectionMode>(null);
  /** Switches selection off for the whole chart while `selectionMode` is set. */
  readonly selectable = input(true, { transform: booleanAttribute });
  /** Whether parents render a collapse toggle; when `false`, every node shows its children. */
  readonly collapsible = input(true, { transform: booleanAttribute });
  /** Collapsed state of keyed nodes (`true` = collapsed), two-way bindable; `null` leaves every node its own state. */
  readonly collapsedKeys = model<OrgChartCollapsedKeys | null>(null);
  /** Space in pixels between sibling subtrees and between a node and its children: one number for both, or `[horizontal, vertical]`. */
  readonly gap = input<number | readonly [number, number]>(32);
  readonly selection = model<OrgChartNode | readonly OrgChartNode[] | null>(null);
  /** Defaults are English — see roadmap/decisoes-produto.md, Phase 2, "i18n support". */
  readonly expandLabel = input('Expand');
  readonly collapseLabel = input('Collapse');
  readonly class = input('', { alias: 'class' });
  /** `native` (default) lays the chart out with CSS and scrolls it; `canvas` computes the layout from the data and renders it inside `med-canvas` (pan, zoom, culling). */
  readonly viewport = input<'native' | 'canvas'>('native');
  /** Canvas mode: whether levels run down the page (`vertical`) or across it (`horizontal`). */
  readonly orientation = model<OrgChartOrientation>('vertical');
  /** Canvas mode: `rtl` mirrors the chart. */
  readonly direction = input<OrgChartDirection>('ltr');
  /** Canvas mode: size of every node box in pixels, `[width, height]`, or a function of the node and its depth. */
  readonly nodeSize = input<OrgChartNodeSize>([176, 56]);
  /** Text to look for: matching nodes are marked and the others dimmed. Two-way bindable; empty marks nothing. */
  readonly searchQuery = model('');
  /** Decides whether a node matches the query; defaults to a case-insensitive "label contains". */
  readonly searchFn = input<((node: OrgChartNode, query: string) => boolean) | undefined>(undefined);
  /** Text announced politely when the number of matches changes. */
  readonly searchStatusLabel = input<(count: number) => string>((count) => (count === 1 ? '1 match' : `${count} matches`));
  /** Canvas mode: shows the toolbar (zoom, fit, search, orientation, expand and collapse all). */
  readonly showToolbar = input(true, { transform: booleanAttribute });
  /** Canvas mode: shows the minimap. */
  readonly showMinimap = input(true, { transform: booleanAttribute });
  /** Canvas mode: corner the minimap sits in; the top right by default, clear of the toolbar along the bottom. */
  readonly minimapPosition = input<CanvasMinimapPosition>('top-right');
  /** Accessible name and placeholder of the toolbar search box. */
  readonly searchLabel = input('Search');
  /** Accessible name of the toolbar button that goes to the previous search match. */
  readonly previousMatchLabel = input('Previous match');
  /** Accessible name of the toolbar button that goes to the next search match. */
  readonly nextMatchLabel = input('Next match');
  /** Accessible name of the toolbar button that toggles the orientation. */
  readonly orientationLabel = input('Toggle orientation');
  /** Accessible name of the toolbar button that expands every branch. */
  readonly expandAllLabel = input('Expand all');
  /** Accessible name of the toolbar button that collapses every branch. */
  readonly collapseAllLabel = input('Collapse all');
  /** Canvas mode: accessible name of the canvas viewport. */
  readonly canvasLabel = input('Organization chart');

  readonly nodeExpand = output<OrgChartNode>();
  readonly nodeCollapse = output<OrgChartNode>();
  /** Emits the activated node when a click, Enter or Space selects it. */
  readonly nodeSelect = output<OrgChartNode>();
  /** Emits the activated node when a click, Enter or Space unselects it. */
  readonly nodeUnselect = output<OrgChartNode>();

  /** Content of every node box, in place of the label. */
  readonly nodeTemplate = contentChild<TemplateRef<OrgChartNodeTemplateContext>>('node');
  /** Icon inside the built-in collapse toggle. */
  readonly togglerIconTemplate = contentChild<TemplateRef<OrgChartTogglerIconContext>>('togglerIcon');
  /** Replaces the whole collapse toggle of every parent. */
  readonly collapseButtonTemplate = contentChild<TemplateRef<OrgChartCollapseButtonContext>>('collapseButton');
  /** Icon inside the built-in checkbox in checkbox mode. */
  readonly checkboxIconTemplate = contentChild<TemplateRef<OrgChartCheckboxIconContext>>('checkboxIcon');

  protected readonly roots = computed<readonly OrgChartNode[]>(() => {
    const value = this.value();
    if (!value) {
      return [];
    }
    return Array.isArray(value) ? (value as readonly OrgChartNode[]) : [value as OrgChartNode];
  });

  protected readonly multiselectable = computed(() => this.selectionMode() === 'multiple' || this.selectionMode() === 'checkbox');

  /** Expand state of nodes toggled in canvas mode that have no key (or no `collapsedKeys`): the layout needs it centrally. */
  private readonly expandedOverrides = signal<ReadonlyMap<OrgChartNode, boolean>>(new Map());

  protected readonly layout = computed(() =>
    this.viewport() === 'canvas'
      ? computeOrgChartLayout(this.roots(), {
          nodeSize: this.nodeSize(),
          gap: this.gapPx(),
          orientation: this.orientation(),
          direction: this.direction(),
          isExpanded: (node) => this.isExpanded(node),
        })
      : computeOrgChartLayout([], { nodeSize: [0, 0], gap: [0, 0], orientation: 'vertical', direction: 'ltr', isExpanded: () => true }),
  );

  private readonly canvas = viewChild(CanvasComponent);

  /** Every node of the data that matches the search, in pre-order, collapsed branches included. */
  private readonly matches = computed<readonly OrgChartNode[]>(() => {
    const query = this.searchQuery().trim();
    if (!query) {
      return [];
    }
    const test = this.searchFn() ?? defaultSearch;
    const found: OrgChartNode[] = [];
    const stack = [...this.roots()].reverse();
    while (stack.length) {
      const node = stack.pop() as OrgChartNode;
      if (test(node, query)) {
        found.push(node);
      }
      const children = node.children;
      if (children) {
        for (let i = children.length - 1; i >= 0; i--) {
          stack.push(children[i]);
        }
      }
    }
    return found;
  });
  private readonly matchSet = computed(() => new Set(this.matches()));

  /** Number of nodes matching the search. */
  readonly matchCount = computed(() => this.matches().length);
  /** Index of the match the navigation is on, or -1; resets whenever the query changes. */
  readonly activeMatchIndex = linkedSignal<string, number>({ source: () => this.searchQuery(), computation: () => -1 });
  protected readonly searchStatus = computed(() => (this.searchQuery().trim() ? this.searchStatusLabel()(this.matchCount()) : ''));

  /** Moves to the next match (wrapping), expanding what hides it and, in canvas mode, focusing it. */
  nextMatch(): void {
    this.stepMatch(1);
  }

  /** Moves to the previous match (wrapping). */
  previousMatch(): void {
    this.stepMatch(-1);
  }

  /** Expands the collapsed ancestors of `node` and, in canvas mode, pans and zooms the canvas to it. Nodes that are not in the chart are ignored. */
  focusNode(node: OrgChartNode): void {
    if (this.viewport() !== 'canvas') {
      return;
    }
    const ancestors = findAncestorsIn(this.roots(), node);
    if (ancestors.length === 0 && !this.roots().includes(node)) {
      return;
    }
    for (const ancestor of ancestors) {
      if (!this.isExpanded(ancestor)) {
        this.reportExpandedChange(ancestor, true);
      }
    }
    const box = this.layout().boxes.find((b) => b.node === node);
    if (box) {
      this.canvas()?.focus({ x: box.x, y: box.y, width: box.width, height: box.height });
    }
  }

  private stepMatch(step: 1 | -1): void {
    const matches = this.matches();
    if (matches.length === 0) {
      return;
    }
    const current = this.activeMatchIndex();
    const next = step === 1 ? (current + 1) % matches.length : current <= 0 ? matches.length - 1 : current - 1;
    this.activeMatchIndex.set(next);
    this.focusNode(matches[next]);
  }

  searchState(node: OrgChartNode): OrgChartSearchState | null {
    if (!this.searchQuery().trim()) {
      return null;
    }
    if (!this.matchSet().has(node)) {
      return 'dim';
    }
    return this.matches()[this.activeMatchIndex()] === node ? 'active' : 'match';
  }

  /** Culling window: the visible area plus a margin, snapped outward to a grid so panning re-renders only when it crosses a cell. */
  private readonly cullingWindow = computed(() => {
    const area = this.canvas()?.visibleArea();
    if (!area || area.width <= 0 || area.height <= 0) {
      return null;
    }
    const snapDown = (value: number) => Math.floor((value - CULL_MARGIN) / CULL_MARGIN) * CULL_MARGIN;
    const snapUp = (value: number) => Math.ceil((value + CULL_MARGIN) / CULL_MARGIN) * CULL_MARGIN;
    return { left: snapDown(area.x), top: snapDown(area.y), right: snapUp(area.x + area.width), bottom: snapUp(area.y + area.height) };
  });

  protected readonly toolButtonClass =
    'inline-flex size-8 items-center justify-center rounded-full text-surface-600 transition-colors hover:bg-surface-100 focus-visible:outline-none focus-visible:ring-(--focus-ring-width) focus-visible:ring-brand-500 disabled:pointer-events-none disabled:opacity-40 dark:text-surface-300 dark:hover:bg-surface-800 dark:focus-visible:ring-brand-400';

  /** One rectangle per box for the minimap, tinted by selection and search. */
  protected readonly minimapItems = computed<readonly CanvasMinimapItem[]>(() => {
    const { boxes } = this.layout();
    const selection = this.selection();
    const selected = new Set<OrgChartNode>(selection ? (Array.isArray(selection) ? (selection as readonly OrgChartNode[]) : [selection as OrgChartNode]) : []);
    const searching = this.searchQuery().trim().length > 0;
    const matches = this.matchSet();
    return boxes.map((box) => ({
      x: box.x,
      y: box.y,
      width: box.width,
      height: box.height,
      state: selected.has(box.node) ? 'selected' : searching ? (matches.has(box.node) ? 'match' : 'dim') : undefined,
    }));
  });

  protected onSearchKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Enter') {
      return;
    }
    event.preventDefault();
    if (event.shiftKey) {
      this.previousMatch();
    } else {
      this.nextMatch();
    }
  }

  protected toggleOrientation(): void {
    this.orientation.set(this.orientation() === 'vertical' ? 'horizontal' : 'vertical');
  }

  /** Expands every parent. In canvas mode only; emits no per-node events. */
  expandAll(): void {
    this.setAllExpanded(true);
  }

  /** Collapses every parent, leaving the roots. In canvas mode only; emits no per-node events. */
  collapseAll(): void {
    this.setAllExpanded(false);
  }

  private setAllExpanded(expanded: boolean): void {
    if (this.viewport() !== 'canvas') {
      return;
    }
    const overrides = new Map<OrgChartNode, boolean>();
    const keys: Record<string, boolean> = {};
    const stack = [...this.roots()];
    while (stack.length) {
      const node = stack.pop() as OrgChartNode;
      if (node.children?.length) {
        overrides.set(node, expanded);
        if (node.key !== undefined && !expanded) {
          keys[node.key] = true;
        }
        stack.push(...node.children);
      }
    }
    this.expandedOverrides.set(overrides);
    if (this.collapsedKeys()) {
      this.collapsedKeys.set(keys);
    }
  }

  /** Index of each laid-out node, to go from a node to its box. */
  private readonly boxIndex = computed(() => new Map(this.layout().boxes.map((box, index) => [box.node, index] as const)));

  /** Children and siblings of every box by index, for keyboard navigation. */
  private readonly family = computed(() => {
    const { boxes } = this.layout();
    const children: number[][] = boxes.map(() => []);
    const roots: number[] = [];
    boxes.forEach((box, index) => (box.parent === -1 ? roots : children[box.parent]).push(index));
    return { children, roots };
  });

  /** Indexes of the boxes whose edge to their parent is on the path from a root to a selected node. */
  private readonly activeEdges = computed<ReadonlySet<number>>(() => {
    const mode = this.selectionMode();
    const selection = this.selection();
    if (this.viewport() !== 'canvas' || !selection || mode === null || mode === 'checkbox') {
      return new Set();
    }
    const selected = Array.isArray(selection) ? (selection as readonly OrgChartNode[]) : [selection as OrgChartNode];
    const { boxes } = this.layout();
    const index = this.boxIndex();
    const path = new Set<number>();
    for (const node of selected) {
      let at = index.get(node) ?? -1;
      while (at !== -1 && !path.has(at)) {
        if (boxes[at].parent !== -1) {
          path.add(at);
        }
        at = boxes[at].parent;
      }
    }
    return path;
  });

  private initialViewDone = false;

  /** Opens the canvas on the chart once the viewport has a size: fitted when small, on the first root when large. Only the first time. */
  private readonly initialView = effect(() => {
    const canvas = this.canvas();
    const area = canvas?.visibleArea();
    const { boxes } = this.layout();
    if (this.initialViewDone || !canvas || !area || area.width <= 0 || area.height <= 0 || boxes.length === 0) {
      return;
    }
    this.initialViewDone = true;
    untracked(() => {
      if (boxes.length <= FIT_LIMIT) {
        canvas.fit();
      } else {
        canvas.focus({ x: boxes[0].x, y: boxes[0].y, width: boxes[0].width, height: boxes[0].height });
      }
    });
  });

  private readonly injector = inject(Injector);
  private readonly boxElements = new Map<OrgChartNode, HTMLElement>();

  registerBox(node: OrgChartNode, element: HTMLElement): () => void {
    this.boxElements.set(node, element);
    return () => {
      if (this.boxElements.get(node) === element) {
        this.boxElements.delete(node);
      }
    };
  }

  revealNode(node: OrgChartNode): void {
    const area = this.canvas()?.visibleArea();
    const box = this.layout().boxes[this.boxIndex().get(node) ?? -1];
    if (!area || !box || area.width <= 0 || area.height <= 0) {
      return;
    }
    const inside = box.x >= area.x && box.y >= area.y && box.x + box.width <= area.x + area.width && box.y + box.height <= area.y + area.height;
    if (!inside) {
      this.canvas()?.focus({ x: box.x, y: box.y, width: box.width, height: box.height });
    }
  }

  navigate(node: OrgChartNode, key: string): void {
    const move = this.keyMove(key);
    const at = this.boxIndex().get(node);
    if (!move || at === undefined) {
      return;
    }
    const { boxes } = this.layout();
    const { children, roots } = this.family();
    let target = -1;
    if (move === 'parent') {
      target = boxes[at].parent;
    } else if (move === 'child') {
      if (boxes[at].childCount > 0 && !boxes[at].expanded) {
        this.reportExpandedChange(node, true);
        return;
      }
      target = children[at][0] ?? -1;
    } else {
      const siblings = boxes[at].parent === -1 ? roots : children[boxes[at].parent];
      const here = siblings.indexOf(at);
      const step = move === 'next' || move === 'last' ? 1 : -1;
      let candidate = move === 'first' ? 0 : move === 'last' ? siblings.length - 1 : here + step;
      const edgeStep = move === 'first' ? 1 : move === 'last' ? -1 : step;
      while (candidate >= 0 && candidate < siblings.length && !this.canSelect(boxes[siblings[candidate]].node)) {
        candidate += edgeStep;
      }
      target = candidate >= 0 && candidate < siblings.length ? siblings[candidate] : -1;
    }
    if (target === -1 || !this.canSelect(boxes[target].node)) {
      return;
    }
    this.focusBox(boxes[target].node);
  }

  /** Focuses the element of `node`; when culling dropped it, pans the canvas there first and focuses it once rendered. */
  private focusBox(node: OrgChartNode): void {
    const element = this.boxElements.get(node);
    if (element) {
      element.focus();
      return;
    }
    const box = this.layout().boxes[this.boxIndex().get(node) ?? -1];
    if (box) {
      this.canvas()?.focus({ x: box.x, y: box.y, width: box.width, height: box.height });
      afterNextRender(() => this.boxElements.get(node)?.focus(), { injector: this.injector });
    }
  }

  /** What an arrow key, `Home` or `End` means in this chart's orientation and direction. */
  private keyMove(key: string): 'parent' | 'child' | 'previous' | 'next' | 'first' | 'last' | null {
    if (key === 'Home') {
      return 'first';
    }
    if (key === 'End') {
      return 'last';
    }
    const rtl = this.direction() === 'rtl';
    if (this.orientation() === 'horizontal') {
      const down = key === 'ArrowDown' ? 'next' : key === 'ArrowUp' ? 'previous' : null;
      const forward = rtl ? 'ArrowLeft' : 'ArrowRight';
      const back = rtl ? 'ArrowRight' : 'ArrowLeft';
      return down ?? (key === forward ? 'child' : key === back ? 'parent' : null);
    }
    if (key === 'ArrowDown') {
      return 'child';
    }
    if (key === 'ArrowUp') {
      return 'parent';
    }
    const next = rtl ? 'ArrowLeft' : 'ArrowRight';
    const previous = rtl ? 'ArrowRight' : 'ArrowLeft';
    return key === next ? 'next' : key === previous ? 'previous' : null;
  }

  protected readonly visibleBoxes = computed(() => {
    const boxes = this.layout().boxes;
    const win = this.cullingWindow();
    if (!win) {
      // Not measured yet (server render, first frame): a small chart shows everything, a large one waits for its viewport instead of putting thousands of boxes in the page.
      return boxes.length <= FIT_LIMIT ? boxes : [];
    }
    return boxes.filter((b) => b.x < win.right && b.x + b.width > win.left && b.y < win.bottom && b.y + b.height > win.top);
  });

  protected readonly visibleEdges = computed(() => {
    const { boxes, edges } = this.layout();
    const win = this.cullingWindow();
    const orientation = this.orientation();
    const direction = this.direction();
    const active = this.activeEdges();
    const result: { to: number; d: string; active: boolean }[] = [];
    if (!win && boxes.length > FIT_LIMIT) {
      return result;
    }
    for (const edge of edges) {
      const from = boxes[edge.from];
      const to = boxes[edge.to];
      if (win) {
        const left = Math.min(from.x, to.x);
        const right = Math.max(from.x + from.width, to.x + to.width);
        const top = Math.min(from.y, to.y);
        const bottom = Math.max(from.y + from.height, to.y + to.height);
        if (right <= win.left || left >= win.right || bottom <= win.top || top >= win.bottom) {
          continue;
        }
      }
      result.push({ to: edge.to, d: orgChartEdgePath(from, to, orientation, direction), active: active.has(edge.to) });
    }
    return result;
  });

  readonly gapPx = computed<readonly [number, number]>(() => {
    const gap = this.gap();
    return typeof gap === 'number' ? [gap, gap] : [gap[0], gap[1]];
  });

  protected readonly hostClass = computed(() => mergeClasses(this.viewport() === 'canvas' ? 'block' : 'inline-flex overflow-x-auto p-4', this.class()));

  mode(): OrgChartSelectionMode {
    return this.selectionMode();
  }

  isCollapsible(): boolean {
    return this.collapsible();
  }

  canSelect(node: OrgChartNode): boolean {
    return this.selectionMode() !== null && this.selectable() && node.selectable !== false;
  }

  /** Reads `collapsedKeys` only for keyed nodes, so a key change never re-seeds unkeyed nodes. */
  isExpanded(node: OrgChartNode): boolean {
    if (!this.collapsible()) {
      return true;
    }
    if (node.key !== undefined) {
      const keys = this.collapsedKeys();
      if (keys) {
        return !keys[node.key];
      }
    }
    return this.expandedOverrides().get(node) ?? node.expanded !== false;
  }

  reportExpandedChange(node: OrgChartNode, expanded: boolean): void {
    if (this.viewport() === 'canvas') {
      this.expandedOverrides.update((current) => new Map(current).set(node, expanded));
    }
    const keys = this.collapsedKeys();
    if (keys && node.key !== undefined) {
      const next: Record<string, boolean> = { ...keys };
      if (expanded) {
        delete next[node.key];
      } else {
        next[node.key] = true;
      }
      this.collapsedKeys.set(next);
    }
    (expanded ? this.nodeExpand : this.nodeCollapse).emit(node);
  }

  isSelected(node: OrgChartNode): boolean {
    const sel = this.selection();
    const mode = this.selectionMode();
    return mode === 'multiple' || mode === 'checkbox' ? Array.isArray(sel) && (sel as readonly OrgChartNode[]).includes(node) : sel === node;
  }

  isIndeterminate(node: OrgChartNode): boolean {
    if (this.selectionMode() !== 'checkbox' || this.isSelected(node)) {
      return false;
    }
    return selectableDescendants(node).some((descendant) => this.isSelected(descendant));
  }

  /** Applies the activation, then emits `nodeSelect`/`nodeUnselect` when the activated node's own membership changed. */
  toggleSelect(node: OrgChartNode): void {
    if (!this.canSelect(node)) {
      return;
    }
    const before = this.isSelected(node);
    this.applySelect(node);
    const after = this.isSelected(node);
    if (!before && after) {
      this.nodeSelect.emit(node);
    } else if (before && !after) {
      this.nodeUnselect.emit(node);
    }
  }

  private applySelect(node: OrgChartNode): void {
    if (this.selectionMode() === 'checkbox') {
      this.toggleCheckbox(node);
      return;
    }
    if (this.selectionMode() === 'multiple') {
      const current = (this.selection() as readonly OrgChartNode[] | null) ?? [];
      this.selection.set(current.includes(node) ? current.filter((n) => n !== node) : [...current, node]);
      return;
    }
    if (this.selection() === node) {
      return;
    }
    this.selection.set(node);
  }

  private toggleCheckbox(node: OrgChartNode): void {
    const current = new Set((this.selection() as readonly OrgChartNode[] | null) ?? []);
    const nowChecking = !current.has(node);
    const descendants = selectableDescendants(node);

    if (nowChecking) {
      current.add(node);
      for (const descendant of descendants) {
        current.add(descendant);
      }
    } else {
      current.delete(node);
      for (const descendant of descendants) {
        current.delete(descendant);
      }
    }

    // Recompute each ancestor's own full-checked membership, from the
    // closest parent up to the root: an ancestor belongs in `selection`
    // only once every one of its own selectable children does.
    const ancestors = findAncestorsIn(this.roots(), node);
    for (let i = ancestors.length - 1; i >= 0; i--) {
      const ancestor = ancestors[i];
      const kids = selectableChildren(ancestor);
      const allChecked = kids.length > 0 && kids.every((kid) => current.has(kid));
      if (allChecked) {
        current.add(ancestor);
      } else {
        current.delete(ancestor);
      }
    }

    this.selection.set([...current]);
  }
}
