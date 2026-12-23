import { ChangeDetectionStrategy, Component, TemplateRef, booleanAttribute, computed, contentChild, effect, input, model, output, signal, viewChild } from '@angular/core';
import { CanvasComponent } from '@medra.dev/ui/canvas';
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
  OrgChartSelectionMode,
  OrgChartTogglerIconContext,
} from './organization-chart.types';

/** Margin in pixels around the visible area that is still rendered, and the grid the culling window snaps to. */
const CULL_MARGIN = 128;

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
  imports: [OrgChartNodeComponent, CanvasComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'hostClass()' },
  providers: [{ provide: OrgChartHost, useExisting: OrganizationChartComponent }],
  template: `
    @if (viewport() === 'canvas') {
      <med-canvas class="size-full" [contentSize]="layout().bounds" [ariaLabel]="canvasLabel()">
        <div role="tree" class="relative" [attr.aria-multiselectable]="multiselectable() ? 'true' : null" [style.width.px]="layout().bounds.width" [style.height.px]="layout().bounds.height">
          <svg class="pointer-events-none absolute left-0 top-0 overflow-visible" aria-hidden="true" [attr.width]="layout().bounds.width" [attr.height]="layout().bounds.height">
            @for (edge of visibleEdges(); track edge.to) {
              <path data-org-chart-edge [attr.d]="edge.d" fill="none" class="stroke-surface-300 dark:stroke-surface-600" stroke-width="1" />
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
  readonly orientation = input<OrgChartOrientation>('vertical');
  /** Canvas mode: `rtl` mirrors the chart. */
  readonly direction = input<OrgChartDirection>('ltr');
  /** Canvas mode: size of every node box in pixels, `[width, height]`, or a function of the node and its depth. */
  readonly nodeSize = input<OrgChartNodeSize>([176, 56]);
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

  protected readonly visibleBoxes = computed(() => {
    const boxes = this.layout().boxes;
    const win = this.cullingWindow();
    return win ? boxes.filter((b) => b.x < win.right && b.x + b.width > win.left && b.y < win.bottom && b.y + b.height > win.top) : boxes;
  });

  protected readonly visibleEdges = computed(() => {
    const { boxes, edges } = this.layout();
    const win = this.cullingWindow();
    const orientation = this.orientation();
    const direction = this.direction();
    const result: { to: number; d: string }[] = [];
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
      result.push({ to: edge.to, d: orgChartEdgePath(from, to, orientation, direction) });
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
