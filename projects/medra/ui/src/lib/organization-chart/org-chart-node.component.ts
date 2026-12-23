import { ChangeDetectionStrategy, Component, ElementRef, computed, effect, inject, input, linkedSignal, viewChild } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { IconComponent } from '@medra.dev/ui/icon';
import { mergeClasses } from '@medra.dev/ui/utils';
import { OrgChartHost } from './organization-chart.tokens';
import { OrgChartCheckboxIconContext, OrgChartCollapseButtonContext, OrgChartNode, OrgChartNodeTemplateContext } from './organization-chart.types';

let nextGroupId = 0;

/** Connector line above a child `<li>`: only the segment between siblings is drawn, never past the outermost children (the classic pure-CSS org-chart technique). */
function connectorClass(first: boolean, last: boolean): string {
  if (first && last) {
    return 'hidden';
  }
  if (first) {
    return 'left-1/2 right-0';
  }
  if (last) {
    return 'left-0 right-1/2';
  }
  return 'inset-x-0';
}

/**
 * One node of an `OrganizationChartComponent` tree — recurses into itself
 * for each child, same self-referencing standalone-component technique any
 * recursive tree UI needs (Angular explicitly supports a standalone
 * component listing itself in its own `imports`).
 *
 * **Expand/collapse is local, per-instance state** (`linkedSignal`, seeded
 * from `node().expanded` but independently toggleable afterward), not a
 * shadow map keyed by node identity on the top-level component: because a
 * child node's identity change already remounts this component fresh
 * (`@for` in the parent tracks by the node object itself), there's no
 * cross-render state to lose by keeping `expanded` this simple. It re-seeds from
 * `OrgChartHost.isExpanded()`, so `collapsible` and a keyed node's `collapsedKeys` entry drive it from
 * outside while unkeyed nodes keep their local toggling.
 *
 * **The node box is a `<div role="treeitem">`**, not a `<button>`: it has to contain a real nested
 * `<button>` (the collapse toggle), and its children row is a DOM sibling inside this node's column,
 * so the box points at that row's `role="group"` with `aria-owns` (plan D-01). Only selectable nodes
 * get `tabindex="0"`; `aria-level` comes from the `level` input, incremented per recursion.
 * The toggle area is wrapped in a span that stops `click` and `keydown` from reaching the box, so the
 * built-in or `#collapseButton` toggle never selects the node, and the built-in button handles
 * Enter and Space itself. The `#node`, `#togglerIcon`, `#collapseButton` and `#checkboxIcon`
 * templates come from `OrgChartHost`, so no recursive input threads them down.
 *
 * **Arrow-key navigation (Wave 2 fix — 2026-08-19)**: unlike `TreeNodeComponent`
 * (a vertical list, where Up/Down/Home/End walk the whole flattened visible
 * tree), an org chart is genuinely 2-D — one box above, its children laid
 * out in a horizontal row below — so the natural mapping follows that
 * layout instead of Tree's: `ArrowUp` moves to the node's own parent,
 * `ArrowDown` moves to its first (selectable) child — expanding the node
 * first if it's collapsed, mirroring Tree's `ArrowRight`-expands-then-moves
 * two-step — and `ArrowLeft`/`ArrowRight`/`Home`/`End` move among the
 * current node's *siblings* rather than the whole chart, since there is no
 * single flattened order across branches for Home/End to jump to the "start"
 * or "end" of. Each node still has no direct reference to its parent or
 * siblings, so navigation is resolved the same way Tree's own doc comment
 * explains: DOM queries scoped with `:scope >` against the nearest
 * structural ancestor (the enclosing `<li>`/`<ul>` pair, or — for the
 * parent — the nearest ancestor `<med-org-chart-node>`), rather than
 * threading parent/sibling references through the recursive component tree.
 * Every query additionally scopes to focusable treeitems (`[role="treeitem"][tabindex]`), which only
 * selectable nodes render, so a `selectable: false` node (e.g. a vacant
 * position) is transparently skipped as a navigation target — consistent
 * with it never being reachable by Tab either.
 *
 * Tab order itself is unchanged from the original v1 scope cut: every
 * selectable node remains independently Tab-reachable (no roving tabindex),
 * same trade-off `Dock`'s toolbar deliberately does NOT make here — an org
 * chart is browsed non-linearly (jumping straight to a distant box is
 * common), so collapsing it to one Tab stop would cost more than it saves.
 */
@Component({
  selector: 'med-org-chart-node',
  standalone: true,
  imports: [NgTemplateOutlet, IconComponent, OrgChartNodeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'flat() ? "block size-full" : "block"' },
  template: `
    <div [class]="flat() ? 'flex size-full flex-col items-center' : 'flex flex-col items-center'">
      <div
        #boxEl
        role="treeitem"
        [attr.aria-labelledby]="labelId"
        [class]="nodeBoxClass()"
        [attr.aria-level]="level()"
        [attr.aria-expanded]="hasChildren() ? expanded() : null"
        [attr.aria-owns]="!flat() && hasChildren() && expanded() ? groupId : null"
        [attr.data-search]="searchState()"
        [attr.aria-setsize]="flat() ? setSize() : null"
        [attr.aria-posinset]="flat() ? position() : null"
        [attr.tabindex]="isSelectable() ? 0 : null"
        [attr.aria-selected]="isSelectable() && mode() !== 'checkbox' ? isSelected() : null"
        [attr.aria-checked]="isSelectable() && mode() === 'checkbox' ? (isIndeterminate() ? 'mixed' : isSelected()) : null"
        (click)="onSelect()"
        (focus)="onFocus()"
        (keydown)="onKeydown($event)"
      >
        @if (mode() === 'checkbox' && isSelectable()) {
          <span data-org-chart-checkbox [class]="checkboxBoxClass()" aria-hidden="true">
            @if (checkboxIconTemplate(); as checkboxIconTpl) {
              <ng-container [ngTemplateOutlet]="checkboxIconTpl" [ngTemplateOutletContext]="checkboxIconContext()" />
            } @else if (isSelected()) {
              <med-icon name="fa-solid fa-check" class="size-3" />
            } @else if (isIndeterminate()) {
              <med-icon name="fa-solid fa-minus" class="size-3" />
            }
          </span>
        }
        @if (nodeTemplate(); as nodeTpl) {
          <span class="min-w-0" [id]="labelId"><ng-container [ngTemplateOutlet]="nodeTpl" [ngTemplateOutletContext]="nodeContext()" /></span>
        } @else {
          <span class="truncate" [id]="labelId">{{ node().label }}</span>
        }
        @if (hiddenCount() > 0 && !expanded()) {
          <span
            data-org-chart-hidden-count
            class="ml-1 inline-flex min-w-5 shrink-0 items-center justify-center rounded-full bg-surface-100 px-1.5 text-xs font-medium tabular-nums text-surface-600 dark:bg-surface-700 dark:text-surface-300"
            >{{ hiddenCount() }}</span
          >
        }
        @if (hasToggle()) {
          <!-- The toggle area keeps its clicks and keys from reaching the box, which would select the node (plan D-01). -->
          <span class="ml-1 inline-flex shrink-0" (click)="$event.stopPropagation()" (keydown)="$event.stopPropagation()">
            @if (collapseButtonTemplate(); as collapseTpl) {
              <ng-container [ngTemplateOutlet]="collapseTpl" [ngTemplateOutletContext]="collapseButtonContext()" />
            } @else {
              <button
                type="button"
                class="shrink-0 rounded-sm p-0.5 text-surface-400 hover:text-surface-600 dark:hover:text-surface-300"
                [attr.aria-expanded]="expanded()"
                [attr.aria-label]="expanded() ? collapseLabel() : expandLabel()"
                (click)="toggleExpanded($event)"
                (keydown)="onToggleKeydown($event)"
                (keyup)="onToggleKeyup($event)"
              >
                @if (togglerIconTemplate(); as togglerTpl) {
                  <ng-container [ngTemplateOutlet]="togglerTpl" [ngTemplateOutletContext]="{ $implicit: expanded() }" />
                } @else {
                  <med-icon name="fa-solid fa-chevron-down" class="size-3.5" [class]="expanded() ? '' : '-rotate-90'" />
                }
              </button>
            }
          </span>
        }
      </div>

      @if (!flat() && hasChildren() && expanded()) {
        <span data-org-chart-connector class="block w-px bg-surface-300 dark:bg-surface-600" [style.height.px]="connectorHeight()"></span>
        <ul role="group" class="relative flex" [id]="groupId">
          @for (child of node().children; track child; let first = $first; let last = $last) {
            <li role="none" class="relative flex flex-col items-center" [style.padding-left.px]="columnPadding()" [style.padding-right.px]="columnPadding()">
              <div class="absolute top-0 h-px bg-surface-300 dark:bg-surface-600" [class]="connectorClassFor(first, last)"></div>
              <span data-org-chart-connector class="block w-px bg-surface-300 dark:bg-surface-600" [style.height.px]="connectorHeight()"></span>
              <med-org-chart-node [node]="child" [level]="level() + 1" [expandLabel]="expandLabel()" [collapseLabel]="collapseLabel()" />
            </li>
          }
        </ul>
      }
    </div>
  `,
})
export class OrgChartNodeComponent {
  private readonly host = inject(OrgChartHost);

  readonly node = input.required<OrgChartNode>();
  /** Depth in the chart, 1 for roots — rendered as `aria-level`. */
  readonly level = input(1);
  /** Renders the box alone, filling its parent: the canvas view positions each box itself and draws the connectors, so no children list is rendered. */
  readonly flat = input(false);
  /** 1-based position among the siblings, for `aria-posinset` in the flat view. */
  readonly position = input(1);
  /** Number of siblings, for `aria-setsize` in the flat view. */
  readonly setSize = input(1);
  /** Descendants hidden by a collapse, shown as a counter on a collapsed box. */
  readonly hiddenCount = input(0);
  /** Id of this node's children `group`, referenced by the box's `aria-owns`. */
  protected readonly groupId = `med-org-chart-group-${nextGroupId}`;
  /** Id of the label span: the treeitem is named by the label alone, not by the toggle's "Expand"/"Collapse". */
  protected readonly labelId = `med-org-chart-label-${nextGroupId++}`;
  /** Defaults are English — see roadmap/decisoes-produto.md, Phase 2, "i18n support". */
  readonly expandLabel = input('Expand');
  readonly collapseLabel = input('Collapse');

  /** Local expand state, re-seeded whenever the host's answer changes (a new node, `collapsible`, or this node's entry in `collapsedKeys`). */
  protected readonly expanded = linkedSignal(() => this.host.isExpanded(this.node()));

  protected readonly hasChildren = computed(() => (this.node().children?.length ?? 0) > 0);
  protected readonly hasToggle = computed(() => this.hasChildren() && this.host.isCollapsible());
  protected readonly isSelectable = computed(() => this.host.canSelect(this.node()));
  protected readonly columnPadding = computed(() => this.host.gapPx()[0] / 2);
  protected readonly connectorHeight = computed(() => this.host.gapPx()[1] / 2);
  protected readonly isSelected = computed(() => this.host.isSelected(this.node()));
  protected readonly mode = computed(() => this.host.mode());
  protected readonly searchState = computed(() => this.host.searchState(this.node()));
  protected readonly isIndeterminate = computed(() => this.host.isIndeterminate(this.node()));

  protected readonly nodeTemplate = computed(() => this.host.nodeTemplate());
  protected readonly togglerIconTemplate = computed(() => this.host.togglerIconTemplate());
  protected readonly collapseButtonTemplate = computed(() => this.host.collapseButtonTemplate());
  protected readonly checkboxIconTemplate = computed(() => this.host.checkboxIconTemplate());
  private readonly toggleFn = (): void => this.setExpanded(!this.expanded());
  protected readonly nodeContext = computed<OrgChartNodeTemplateContext>(() => ({
    $implicit: this.node(),
    level: this.level(),
    expanded: this.expanded(),
    selected: this.isSelected(),
  }));
  protected readonly collapseButtonContext = computed<OrgChartCollapseButtonContext>(() => ({
    $implicit: this.node(),
    expanded: this.expanded(),
    toggle: this.toggleFn,
  }));
  protected readonly checkboxIconContext = computed<OrgChartCheckboxIconContext>(() => ({
    $implicit: this.isSelected(),
    partial: this.isIndeterminate(),
  }));

  protected readonly nodeBoxClass = computed(() =>
    mergeClasses(
      'flex items-center gap-1 rounded-lg border px-3 py-2 text-sm transition-colors duration-(--transition-duration-base)',
      this.flat() ? 'size-full' : '',
      this.searchState() === 'dim' ? 'opacity-40' : '',
      this.searchState() === 'match' ? 'border-brand-400 ring-2 ring-brand-500/30' : '',
      this.searchState() === 'active' ? 'border-brand-500 ring-2 ring-brand-500' : '',
      this.isSelected() && this.mode() !== 'checkbox'
        ? 'border-brand-500 bg-brand-50 text-brand-700 dark:border-brand-400 dark:bg-brand-500/10 dark:text-brand-300'
        : 'border-surface-200 bg-surface-0 text-surface-900 dark:border-surface-700 dark:bg-surface-800 dark:text-surface-50',
      this.isSelectable() ? 'cursor-pointer hover:border-surface-300 dark:hover:border-surface-600' : '',
      this.isSelectable()
        ? 'focus-visible:outline-none focus-visible:ring-(--focus-ring-width) focus-visible:ring-offset-(--focus-ring-offset) focus-visible:ring-brand-500 dark:focus-visible:ring-brand-400'
        : '',
      this.node().class ?? '',
    ),
  );

  /**
   * Deliberately not `checkboxBoxVariants` (Checkbox's own decorative-box
   * CVA) as-is — same reasoning `TreeNodeComponent.checkboxBoxClass` already
   * documents: there's no real `<input>` here for `peer-checked:*`/
   * `peer-indeterminate:*` to match against (selection is driven by the
   * box's own click/keydown), so this computes the filled/unfilled/
   * indeterminate look directly off `isSelected()`/`isIndeterminate()`.
   */
  protected readonly checkboxBoxClass = computed(() =>
    mergeClasses(
      'pointer-events-none inline-flex size-4 shrink-0 items-center justify-center rounded-sm border-2 text-white transition-colors duration-(--transition-duration-base)',
      this.isSelected() || this.isIndeterminate()
        ? 'border-brand-500 bg-brand-500 dark:border-brand-400 dark:bg-brand-400'
        : 'border-surface-300 bg-transparent dark:border-surface-600',
    ),
  );

  protected connectorClassFor(first: boolean, last: boolean): string {
    return connectorClass(first, last);
  }

  protected onSelect(): void {
    if (this.isSelectable()) {
      this.host.toggleSelect(this.node());
    }
  }

  protected onFocus(): void {
    if (this.flat()) {
      this.host.revealNode(this.node());
    }
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (!this.isSelectable()) {
      return;
    }
    if (this.flat() && (event.key.startsWith('Arrow') || event.key === 'Home' || event.key === 'End')) {
      event.preventDefault();
      this.host.navigate(this.node(), event.key);
      return;
    }
    switch (event.key) {
      case 'Enter':
      case ' ':
        event.preventDefault();
        this.host.toggleSelect(this.node());
        return;
      case 'ArrowDown':
        event.preventDefault();
        if (this.hasChildren()) {
          if (!this.expanded()) {
            this.setExpanded(true);
          } else {
            this.focusFirstChild();
          }
        }
        return;
      case 'ArrowUp':
        event.preventDefault();
        this.focusParent();
        return;
      case 'ArrowRight':
        event.preventDefault();
        this.focusSibling(1);
        return;
      case 'ArrowLeft':
        event.preventDefault();
        this.focusSibling(-1);
        return;
      case 'Home':
        event.preventDefault();
        this.focusSiblingEdge('first');
        return;
      case 'End':
        event.preventDefault();
        this.focusSiblingEdge('last');
        return;
    }
  }

  /** Enter and Space toggle from the keyboard; the native click they would fire is cancelled so it does not toggle twice. */
  protected onToggleKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.setExpanded(!this.expanded());
    }
  }

  protected onToggleKeyup(event: KeyboardEvent): void {
    if (event.key === ' ') {
      event.preventDefault();
    }
  }

  protected toggleExpanded(event: Event): void {
    event.stopPropagation();
    this.setExpanded(!this.expanded());
  }

  private setExpanded(value: boolean): void {
    this.expanded.set(value);
    this.host.reportExpandedChange(this.node(), value);
  }

  private readonly boxRef = viewChild.required<ElementRef<HTMLElement>>('boxEl');

  constructor() {
    // In the flat view the chart focuses boxes by node, so each box tells it where its element is.
    effect((onCleanup) => {
      if (this.flat()) {
        onCleanup(this.host.registerBox(this.node(), this.boxRef().nativeElement));
      }
    });
  }

  /**
   * Every selectable sibling box, in document order — scoped to the `<ul>`
   * that directly contains this node's own `<li>` (not the whole chart), via
   * the same `:scope >` trick `TreeNodeComponent.focusAncestorRow()` already
   * documents. Roots sit in the `<li role="none">` items of the chart's
   * `role="tree"` list, so for a root this returns the other roots — several
   * roots are siblings, and a single root has none, which makes
   * `ArrowLeft`/`ArrowRight`/`Home`/`End` a no-op for it.
   */
  private siblingBoxes(): HTMLElement[] {
    const li = this.boxRef().nativeElement.closest('li');
    const ul = li?.parentElement;
    return ul ? Array.from(ul.querySelectorAll<HTMLElement>(':scope > li > med-org-chart-node > div > [role="treeitem"][tabindex]')) : [];
  }

  private focusSibling(step: 1 | -1): void {
    const boxes = this.siblingBoxes();
    const index = boxes.indexOf(this.boxRef().nativeElement);
    if (index === -1) {
      return;
    }
    boxes[index + step]?.focus();
  }

  private focusSiblingEdge(edge: 'first' | 'last'): void {
    const boxes = this.siblingBoxes();
    (edge === 'first' ? boxes[0] : boxes[boxes.length - 1])?.focus();
  }

  /** First selectable child box, in document order, within this node's own children `<ul>` (only rendered while `expanded()`). */
  private focusFirstChild(): void {
    const ul = this.boxRef().nativeElement.parentElement?.querySelector<HTMLElement>(':scope > ul');
    const firstChildBox = ul?.querySelector<HTMLElement>(':scope > li > med-org-chart-node > div > [role="treeitem"][tabindex]');
    firstChildBox?.focus();
  }

  /**
   * The parent node's own box. This node's `<li>` lives inside the parent's
   * children `<ul>`, which is itself a direct child of the parent
   * `OrgChartNodeComponent`'s own root `<div class="flex flex-col
   * items-center">` — so `closest('med-org-chart-node')` starting from that
   * `<ul>` (not from this node's own host, which would match itself) lands
   * on the parent's host element, whose direct-child box is one more
   * `:scope >` step down.
   */
  private focusParent(): void {
    const li = this.boxRef().nativeElement.closest('li');
    const ul = li?.parentElement;
    const parentHost = ul?.closest('med-org-chart-node');
    const parentBox = parentHost?.querySelector<HTMLElement>(':scope > div > [role="treeitem"][tabindex]');
    parentBox?.focus();
  }
}
