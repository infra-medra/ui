import { ChangeDetectionStrategy, Component, ElementRef, TemplateRef, WritableSignal, booleanAttribute, computed, contentChild, contentChildren, inject, input, model, output, signal, viewChildren } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { ButtonDirective } from '../button/button.directive';
import { IconComponent } from '../icon/icon.component';
import { isSameOptionValue, matchesFilter } from '../select/select-options';
import { selectCheckboxIndicatorVariants } from '../select/select.styles';
import { SelectFilterMatchMode } from '../select/select.types';
import { mergeClasses } from '../utils/merge-classes';
import { PickListFilterEvent, PickListFilterOptions, PickListFilterTemplateContext, PickListItemTemplateContext } from './pick-list.types';

type ListKey = 'source' | 'target';

/**
 * PickList primitive (Tier 4): two lists (`source`/`target`, both
 * `model()`s) with button-driven transfer between them — click to select
 * within a list (multi-select, same toggle-in-array convention
 * `DataTable`'s row checkboxes already use), then Move/Move All in either
 * direction; double-clicking a single item transfers just that one
 * regardless of the current selection, a common real-world PickList
 * shortcut.
 *
 * **Reordering within a list + drag-and-drop.** Each list gets its own
 * Move Up/Down/Top/Bottom button column — identical mechanics to
 * `OrderListComponent`'s (same selected-block reposition, same edge-disabling),
 * parameterized over whichever list the click came from. Native HTML5
 * drag-and-drop is layered on top, **never replacing** the buttons, same
 * reasoning as OrderList: no keyboard equivalent, inconsistent screen-reader
 * support. Dropped inside its *own* list, a drag reorders; dropped in the
 * *other* list, it transfers, inserted at the drop position. A single
 * `dragdrop` input toggles both behaviors together. Reordering, by button or
 * by drag, emits `sourceReorder`/`targetReorder` with the moved items.
 *
 * **Filtering.** A filter box shows per list (`showSourceFilter`/`showTargetFilter`)
 * once `filterBy` or `filterPredicate` is set. `filterBy` lists property names
 * (an array or a comma-separated string); an item stays when one of them,
 * lowered with `toLocaleLowerCase(filterLocale)`, satisfies `filterMatchMode`
 * against the query — or, for `notContains`/`notEquals`, when every one does,
 * the same rule Select and Listbox use. `filterPredicate`, a plain
 * `(item, query) => boolean`, takes priority. **Move All only ever moves the
 * currently-*visible* (filtered) items.** Each edit of a filter box emits
 * `sourceFilter`/`targetFilter` with `{ query, value }`; while a query hides
 * every item, the list shows `emptyFilterLabel` instead of `emptyLabel`.
 *
 * **Disabled items.** `sourceItemDisabled`/`targetItemDisabled` decide which
 * items are disabled in their list, each falling back to the shared
 * `itemDisabled`; `disabled` turns the whole pick-list off (every button and
 * filter box disabled, both listboxes `aria-disabled`). A disabled item stays
 * in the roving-tabindex sequence but rejects click/Enter/Space/dblclick/drag
 * and is excluded from Move All and from the range keys.
 *
 * **Identity.** Items are compared by reference, or by the `dataKey`
 * property when set, so a selection survives the consumer replacing its
 * items with fresh objects carrying the same key; the lists track items the
 * same way.
 *
 * **Keyboard.** Per list, with a roving tabindex: ArrowUp/Down, Home/End move
 * focus; Enter/Space toggle; Shift+ArrowUp/Down move and toggle;
 * Shift+Space selects the range from the last toggled option;
 * Ctrl/Meta+Shift+Home/End select to the first/last option and move focus
 * there; Ctrl/Meta+A selects every visible enabled option, or clears them when
 * all are selected.
 *
 * **Events.** Four transfer outputs
 * (`moveToTarget`/`moveAllToTarget`/`moveToSource`/`moveAllToSource`) carry
 * the moved `readonly T[]` directly (a double-click emits the non-"all"
 * event). `sourceSelect`/`targetSelect` emit a list's whole selection
 * whenever it changes, including when a transfer clears it.
 * `listFocus`/`listBlur` emit when focus enters or leaves a listbox from
 * outside it. With `keepSelection`, moved items land selected in their new
 * list; the origin selection is always cleared.
 *
 * **Checkbox and meta key selection.** `showCheckbox` adds a decorative
 * checkbox indicator per option (selection stays conveyed by `aria-selected`)
 * and a `role="checkbox"` select-all control in each list header, named
 * "<selectAllLabel> — <header>", whose `aria-checked` is `true`, `mixed` or
 * `false` over the visible enabled options; activating it selects them, or
 * clears them when all are selected. With `metaKeySelection`, a plain click
 * replaces the selection, a Ctrl/Meta click toggles and a Shift click adds the
 * range from the last toggled option; without it, a click toggles.
 *
 * **Templates.** Rows render through `#sourceItem`/`#targetItem`, else `#item`,
 * else the first unnamed projected `<ng-template let-item>`, else the item as
 * text; item templates receive `PickListItemTemplateContext` (`$implicit`,
 * `index`, `selected`, `disabled`). `#sourceHeader`/`#targetHeader` replace
 * the header text, `#sourceFilter`/`#targetFilter` replace the filter box and
 * receive `PickListFilterTemplateContext` (`options.filter(value)`,
 * `options.reset()`), `#emptySource`/`#emptyTarget` and
 * `#emptyFilterSource`/`#emptyFilterTarget` replace the empty labels, and
 * `#moveUpIcon`, `#moveTopIcon`, `#moveDownIcon`, `#moveBottomIcon`,
 * `#moveToTargetIcon`, `#moveAllToTargetIcon`, `#moveToSourceIcon` and
 * `#moveAllToSourceIcon` replace the button icons, which keep their labels.
 *
 * Defaults are English — see roadmap/decisoes-produto.md, Phase 2, "i18n support".
 */
@Component({
  selector: 'med-pick-list',
  standalone: true,
  imports: [NgTemplateOutlet, ButtonDirective, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'hostClass()' },
  template: `
    @if (showSourceControls()) {
    <div class="flex flex-row items-center justify-center gap-2 py-2 md:flex-col md:py-0">
      <button medButton type="button" variant="outlined" severity="secondary" iconOnly class="size-8 p-1.5" [attr.aria-label]="reorderLabel(moveTopLabel(), sourceHeader())" [disabled]="!canMoveUp('source')" (click)="moveTopIn('source')">
        @if (moveTopIconTemplate(); as icon) { <ng-container [ngTemplateOutlet]="icon" /> } @else { <med-icon name="chevron-double-up" variant="mini" class="size-4" /> }
      </button>
      <button medButton type="button" variant="outlined" severity="secondary" iconOnly class="size-8 p-1.5" [attr.aria-label]="reorderLabel(moveUpLabel(), sourceHeader())" [disabled]="!canMoveUp('source')" (click)="moveUpIn('source')">
        @if (moveUpIconTemplate(); as icon) { <ng-container [ngTemplateOutlet]="icon" /> } @else { <med-icon name="chevron-up" variant="mini" class="size-4" /> }
      </button>
      <button medButton type="button" variant="outlined" severity="secondary" iconOnly class="size-8 p-1.5" [attr.aria-label]="reorderLabel(moveDownLabel(), sourceHeader())" [disabled]="!canMoveDown('source')" (click)="moveDownIn('source')">
        @if (moveDownIconTemplate(); as icon) { <ng-container [ngTemplateOutlet]="icon" /> } @else { <med-icon name="chevron-down" variant="mini" class="size-4" /> }
      </button>
      <button medButton type="button" variant="outlined" severity="secondary" iconOnly class="size-8 p-1.5" [attr.aria-label]="reorderLabel(moveBottomLabel(), sourceHeader())" [disabled]="!canMoveDown('source')" (click)="moveBottomIn('source')">
        @if (moveBottomIconTemplate(); as icon) { <ng-container [ngTemplateOutlet]="icon" /> } @else { <med-icon name="chevron-double-down" variant="mini" class="size-4" /> }
      </button>
    </div>
    }

    <div [class]="sourceContainerClass()">
      <div class="flex items-center gap-2 border-b border-surface-200 px-3 py-2 text-sm font-medium text-surface-900 dark:border-surface-700 dark:text-surface-50">
        @if (showCheckbox()) {
          <span
            role="checkbox"
            class="inline-flex rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            [class.cursor-pointer]="!selectAllUnavailable('source')"
            [class.cursor-not-allowed]="selectAllUnavailable('source')"
            [attr.aria-label]="reorderLabel(selectAllLabel(), sourceHeader())"
            [attr.aria-checked]="selectAllState('source')"
            [attr.aria-disabled]="selectAllUnavailable('source') ? 'true' : null"
            [tabIndex]="selectAllUnavailable('source') ? -1 : 0"
            (click)="onSelectAll('source')"
            (keydown)="onSelectAllKeydown($event, 'source')"
          >
            <span [class]="checkboxClass(selectAllState('source') !== 'false')" aria-hidden="true">
              @if (selectAllState('source') === 'true') {
                <med-icon name="check" variant="mini" class="size-2.5" />
              } @else if (selectAllState('source') === 'mixed') {
                <med-icon name="minus" variant="mini" class="size-2.5" />
              }
            </span>
          </span>
        }
        @if (sourceHeaderTemplate(); as header) {
          <ng-container [ngTemplateOutlet]="header" />
        } @else {
          {{ sourceHeader() }}
        }
      </div>
      @if (showFilter() && showSourceFilter()) {
        @if (sourceFilterTemplate(); as filterTpl) {
          <ng-container [ngTemplateOutlet]="filterTpl" [ngTemplateOutletContext]="sourceFilterContext()" />
        } @else {
        <input
          type="text"
          [class]="filterInputClass"
          [placeholder]="sourceFilterPlaceholder()"
          [attr.aria-label]="sourceFilterAriaLabel() ?? sourceFilterPlaceholder()"
          [disabled]="disabled()"
          [value]="sourceFilterText()"
          (input)="onFilterInput('source', $any($event.target).value)"
        />
        }
      }
      <ul
        #sourceListEl
        class="overflow-y-auto p-1"
        role="listbox"
        [style.max-height]="scrollHeight()"
        [attr.aria-label]="sourceAriaLabel() ?? sourceHeader()"
        [attr.aria-disabled]="disabled() ? 'true' : null"
        aria-multiselectable="true"
        (focusin)="onListFocusIn($event, sourceListEl)"
        (focusout)="onListFocusOut($event, sourceListEl)"
        (dragover)="onListDragOver($event, 'source', source().length)"
        (drop)="onDrop($event, 'source', source().length)"
      >
        @for (item of filteredSource(); track keyOf(item); let i = $index) {
          <li
            #sourceOptionEl
            role="option"
            [attr.aria-selected]="isSelected('source', item)"
            [attr.aria-disabled]="isItemDisabled('source', item) ? 'true' : null"
            [tabIndex]="tabIndexFor(sourceActiveIndex(), i)"
            [class]="itemClass(isSelected('source', item), isItemDisabled('source', item), 'source', i)"
            [draggable]="dragdrop() && !isItemDisabled('source', item)"
            (click)="onOptionClick('source', i, item, $event)"
            (dblclick)="onItemDblClick('source', item)"
            (keydown)="onKeydown($event, 'source', i)"
            (dragstart)="onDragStart($event, 'source', i)"
            (dragover)="onDragOver($event, 'source', i)"
            (dragleave)="onDragLeave('source', i)"
            (drop)="onDrop($event, 'source', i)"
            (dragend)="onDragEnd()"
          >
            @if (showCheckbox()) {
              <span data-pick-list-indicator aria-hidden="true" [attr.data-checked]="isSelected('source', item)" [class]="checkboxClass(isSelected('source', item))">
                @if (isSelected('source', item)) {
                  <med-icon name="check" variant="mini" class="size-2.5" />
                }
              </span>
            }
            @if (sourceItemTemplate(); as itemTpl) {
              <ng-container [ngTemplateOutlet]="itemTpl" [ngTemplateOutletContext]="itemContext('source', item, i)" />
            } @else {
              {{ item }}
            }
          </li>
        } @empty {
          <li class="px-3 py-6 text-center text-sm text-surface-400 dark:text-surface-500">
            @if (emptyTemplateFor('source'); as emptyTpl) {
              <ng-container [ngTemplateOutlet]="emptyTpl" />
            } @else {
              {{ emptyText('source') }}
            }
          </li>
        }
      </ul>
    </div>

    <div class="flex flex-row items-center justify-center gap-2 py-2 md:flex-col md:py-0">
      <button medButton type="button" variant="outlined" severity="secondary" iconOnly class="size-8 p-1.5" [attr.aria-label]="moveAllToTargetLabel()" [disabled]="disabled() || filteredSource().length === 0" (click)="transferToTarget(filteredSource(), true)">
        @if (moveAllToTargetIconTemplate(); as icon) { <ng-container [ngTemplateOutlet]="icon" /> } @else { <med-icon name="chevron-double-right" variant="mini" class="size-4" /> }
      </button>
      <button medButton type="button" variant="outlined" severity="secondary" iconOnly class="size-8 p-1.5" [attr.aria-label]="moveToTargetLabel()" [disabled]="disabled() || sourceSelection().length === 0" (click)="transferToTarget(sourceSelection(), false)">
        @if (moveToTargetIconTemplate(); as icon) { <ng-container [ngTemplateOutlet]="icon" /> } @else { <med-icon name="chevron-right" variant="mini" class="size-4" /> }
      </button>
      <button medButton type="button" variant="outlined" severity="secondary" iconOnly class="size-8 p-1.5" [attr.aria-label]="moveToSourceLabel()" [disabled]="disabled() || targetSelection().length === 0" (click)="transferToSource(targetSelection(), false)">
        @if (moveToSourceIconTemplate(); as icon) { <ng-container [ngTemplateOutlet]="icon" /> } @else { <med-icon name="chevron-left" variant="mini" class="size-4" /> }
      </button>
      <button medButton type="button" variant="outlined" severity="secondary" iconOnly class="size-8 p-1.5" [attr.aria-label]="moveAllToSourceLabel()" [disabled]="disabled() || filteredTarget().length === 0" (click)="transferToSource(filteredTarget(), true)">
        @if (moveAllToSourceIconTemplate(); as icon) { <ng-container [ngTemplateOutlet]="icon" /> } @else { <med-icon name="chevron-double-left" variant="mini" class="size-4" /> }
      </button>
    </div>

    <div [class]="targetContainerClass()">
      <div class="flex items-center gap-2 border-b border-surface-200 px-3 py-2 text-sm font-medium text-surface-900 dark:border-surface-700 dark:text-surface-50">
        @if (showCheckbox()) {
          <span
            role="checkbox"
            class="inline-flex rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            [class.cursor-pointer]="!selectAllUnavailable('target')"
            [class.cursor-not-allowed]="selectAllUnavailable('target')"
            [attr.aria-label]="reorderLabel(selectAllLabel(), targetHeader())"
            [attr.aria-checked]="selectAllState('target')"
            [attr.aria-disabled]="selectAllUnavailable('target') ? 'true' : null"
            [tabIndex]="selectAllUnavailable('target') ? -1 : 0"
            (click)="onSelectAll('target')"
            (keydown)="onSelectAllKeydown($event, 'target')"
          >
            <span [class]="checkboxClass(selectAllState('target') !== 'false')" aria-hidden="true">
              @if (selectAllState('target') === 'true') {
                <med-icon name="check" variant="mini" class="size-2.5" />
              } @else if (selectAllState('target') === 'mixed') {
                <med-icon name="minus" variant="mini" class="size-2.5" />
              }
            </span>
          </span>
        }
        @if (targetHeaderTemplate(); as header) {
          <ng-container [ngTemplateOutlet]="header" />
        } @else {
          {{ targetHeader() }}
        }
      </div>
      @if (showFilter() && showTargetFilter()) {
        @if (targetFilterTemplate(); as filterTpl) {
          <ng-container [ngTemplateOutlet]="filterTpl" [ngTemplateOutletContext]="targetFilterContext()" />
        } @else {
        <input
          type="text"
          [class]="filterInputClass"
          [placeholder]="targetFilterPlaceholder()"
          [attr.aria-label]="targetFilterAriaLabel() ?? targetFilterPlaceholder()"
          [disabled]="disabled()"
          [value]="targetFilterText()"
          (input)="onFilterInput('target', $any($event.target).value)"
        />
        }
      }
      <ul
        #targetListEl
        class="overflow-y-auto p-1"
        role="listbox"
        [style.max-height]="scrollHeight()"
        [attr.aria-label]="targetAriaLabel() ?? targetHeader()"
        [attr.aria-disabled]="disabled() ? 'true' : null"
        aria-multiselectable="true"
        (focusin)="onListFocusIn($event, targetListEl)"
        (focusout)="onListFocusOut($event, targetListEl)"
        (dragover)="onListDragOver($event, 'target', target().length)"
        (drop)="onDrop($event, 'target', target().length)"
      >
        @for (item of filteredTarget(); track keyOf(item); let i = $index) {
          <li
            #targetOptionEl
            role="option"
            [attr.aria-selected]="isSelected('target', item)"
            [attr.aria-disabled]="isItemDisabled('target', item) ? 'true' : null"
            [tabIndex]="tabIndexFor(targetActiveIndex(), i)"
            [class]="itemClass(isSelected('target', item), isItemDisabled('target', item), 'target', i)"
            [draggable]="dragdrop() && !isItemDisabled('target', item)"
            (dragstart)="onDragStart($event, 'target', i)"
            (dragover)="onDragOver($event, 'target', i)"
            (dragleave)="onDragLeave('target', i)"
            (drop)="onDrop($event, 'target', i)"
            (dragend)="onDragEnd()"
            (click)="onOptionClick('target', i, item, $event)"
            (dblclick)="onItemDblClick('target', item)"
            (keydown)="onKeydown($event, 'target', i)"
          >
            @if (showCheckbox()) {
              <span data-pick-list-indicator aria-hidden="true" [attr.data-checked]="isSelected('target', item)" [class]="checkboxClass(isSelected('target', item))">
                @if (isSelected('target', item)) {
                  <med-icon name="check" variant="mini" class="size-2.5" />
                }
              </span>
            }
            @if (targetItemTemplate(); as itemTpl) {
              <ng-container [ngTemplateOutlet]="itemTpl" [ngTemplateOutletContext]="itemContext('target', item, i)" />
            } @else {
              {{ item }}
            }
          </li>
        } @empty {
          <li class="px-3 py-6 text-center text-sm text-surface-400 dark:text-surface-500">
            @if (emptyTemplateFor('target'); as emptyTpl) {
              <ng-container [ngTemplateOutlet]="emptyTpl" />
            } @else {
              {{ emptyText('target') }}
            }
          </li>
        }
      </ul>
    </div>

    @if (showTargetControls()) {
    <div class="flex flex-row items-center justify-center gap-2 py-2 md:flex-col md:py-0">
      <button medButton type="button" variant="outlined" severity="secondary" iconOnly class="size-8 p-1.5" [attr.aria-label]="reorderLabel(moveTopLabel(), targetHeader())" [disabled]="!canMoveUp('target')" (click)="moveTopIn('target')">
        @if (moveTopIconTemplate(); as icon) { <ng-container [ngTemplateOutlet]="icon" /> } @else { <med-icon name="chevron-double-up" variant="mini" class="size-4" /> }
      </button>
      <button medButton type="button" variant="outlined" severity="secondary" iconOnly class="size-8 p-1.5" [attr.aria-label]="reorderLabel(moveUpLabel(), targetHeader())" [disabled]="!canMoveUp('target')" (click)="moveUpIn('target')">
        @if (moveUpIconTemplate(); as icon) { <ng-container [ngTemplateOutlet]="icon" /> } @else { <med-icon name="chevron-up" variant="mini" class="size-4" /> }
      </button>
      <button medButton type="button" variant="outlined" severity="secondary" iconOnly class="size-8 p-1.5" [attr.aria-label]="reorderLabel(moveDownLabel(), targetHeader())" [disabled]="!canMoveDown('target')" (click)="moveDownIn('target')">
        @if (moveDownIconTemplate(); as icon) { <ng-container [ngTemplateOutlet]="icon" /> } @else { <med-icon name="chevron-down" variant="mini" class="size-4" /> }
      </button>
      <button medButton type="button" variant="outlined" severity="secondary" iconOnly class="size-8 p-1.5" [attr.aria-label]="reorderLabel(moveBottomLabel(), targetHeader())" [disabled]="!canMoveDown('target')" (click)="moveBottomIn('target')">
        @if (moveBottomIconTemplate(); as icon) { <ng-container [ngTemplateOutlet]="icon" /> } @else { <med-icon name="chevron-double-down" variant="mini" class="size-4" /> }
      </button>
    </div>
    }
  `,
})
export class PickListComponent<T> {
  readonly source = model<readonly T[]>([]);
  readonly target = model<readonly T[]>([]);
  readonly sourceHeader = input('Available');
  readonly targetHeader = input('Selected');
  readonly emptyLabel = input('No items');
  /** Shown instead of `emptyLabel` while a filter query hides every item of a list. */
  readonly emptyFilterLabel = input('No results found');
  readonly moveToTargetLabel = input('Move selected to target');
  readonly moveAllToTargetLabel = input('Move all to target');
  readonly moveToSourceLabel = input('Move selected to source');
  readonly moveAllToSourceLabel = input('Move all to source');
  /** Reused for both lists' reorder-button columns — see `reorderLabel()`, which appends the relevant list's own header to disambiguate the two copies on screen. */
  readonly moveUpLabel = input('Move up');
  readonly moveDownLabel = input('Move down');
  readonly moveTopLabel = input('Move to top');
  readonly moveBottomLabel = input('Move to bottom');
  /** Accessible name of the source listbox; `null` uses `sourceHeader`. */
  readonly sourceAriaLabel = input<string | null>(null);
  /** Accessible name of the target listbox; `null` uses `targetHeader`. */
  readonly targetAriaLabel = input<string | null>(null);
  /** Mouse/touch-only reordering-within-a-list and cross-list transfer, layered on top of the always-available button controls — see class doc. */
  readonly dragdrop = input(true, { transform: booleanAttribute });
  /** Custom filter rule; takes priority over `filterBy`. Setting it shows the filter boxes. */
  readonly filterPredicate = input<((item: T, query: string) => boolean) | null>(null);
  /** Property names to filter by (an array or a comma-separated string). Setting it shows the filter boxes. */
  readonly filterBy = input<readonly string[] | string | null>(null);
  /** How `filterBy` compares each property with the query. */
  readonly filterMatchMode = input<SelectFilterMatchMode>('contains');
  /** BCP 47 locale for the case-insensitive `filterBy` comparison; `null` uses the runtime default. */
  readonly filterLocale = input<string | null>(null);
  readonly showSourceFilter = input(true, { transform: booleanAttribute });
  readonly showTargetFilter = input(true, { transform: booleanAttribute });
  readonly sourceFilterPlaceholder = input('Search');
  readonly targetFilterPlaceholder = input('Search');
  /** Accessible name of the source filter box; `null` uses `sourceFilterPlaceholder`. */
  readonly sourceFilterAriaLabel = input<string | null>(null);
  /** Accessible name of the target filter box; `null` uses `targetFilterPlaceholder`. */
  readonly targetFilterAriaLabel = input<string | null>(null);
  /** Whether an item is disabled, in either list unless `sourceItemDisabled`/`targetItemDisabled` is set — see class doc. */
  readonly itemDisabled = input<(item: T) => boolean>(() => false);
  /** Whether an item is disabled in the source list; `null` uses `itemDisabled`. */
  readonly sourceItemDisabled = input<((item: T) => boolean) | null>(null);
  /** Whether an item is disabled in the target list; `null` uses `itemDisabled`. */
  readonly targetItemDisabled = input<((item: T) => boolean) | null>(null);
  /** Turns the whole pick-list off: buttons, filter boxes, selection and drag. */
  readonly disabled = input(false, { transform: booleanAttribute });
  /** Property that identifies an item, for selection and tracking; `null` compares by reference. */
  readonly dataKey = input<string | null>(null);
  /** Maximum height of each listbox (any CSS length). */
  readonly scrollHeight = input('18rem');
  /** When `true`, a transfer's moved items land selected in their new list instead of unselected — see class doc. */
  readonly keepSelection = input(false, { transform: booleanAttribute });
  readonly stripedRows = input(false, { transform: booleanAttribute });
  readonly showSourceControls = input(true, { transform: booleanAttribute });
  readonly showTargetControls = input(true, { transform: booleanAttribute });
  /** Classes merged into the source list container. */
  readonly sourceListClass = input('');
  /** Classes merged into the target list container. */
  readonly targetListClass = input('');
  /** Renders a checkbox indicator per option and a select-all checkbox in each list header — see class doc. */
  readonly showCheckbox = input(false, { transform: booleanAttribute });
  /** First part of each select-all checkbox's accessible name; the list header is appended. */
  readonly selectAllLabel = input('Select all');
  /** When `true`, a plain click replaces the selection, Ctrl/Meta click toggles and Shift click adds a range. */
  readonly metaKeySelection = input(false, { transform: booleanAttribute });
  readonly class = input('', { alias: 'class' });

  readonly moveToTarget = output<readonly T[]>();
  readonly moveAllToTarget = output<readonly T[]>();
  readonly moveToSource = output<readonly T[]>();
  readonly moveAllToSource = output<readonly T[]>();
  /** Emits the moved items after the source reorder buttons or a drag within the source list. */
  readonly sourceReorder = output<readonly T[]>();
  /** Emits the moved items after the target reorder buttons or a drag within the target list. */
  readonly targetReorder = output<readonly T[]>();
  /** Emits the whole source selection whenever it changes. */
  readonly sourceSelect = output<readonly T[]>();
  /** Emits the whole target selection whenever it changes. */
  readonly targetSelect = output<readonly T[]>();
  /** Emits on each edit of the source filter box. */
  readonly sourceFilter = output<PickListFilterEvent<T>>();
  /** Emits on each edit of the target filter box. */
  readonly targetFilter = output<PickListFilterEvent<T>>();
  /** Emits when focus enters a listbox from outside it. */
  readonly listFocus = output<FocusEvent>();
  /** Emits when focus leaves a listbox for outside it. */
  readonly listBlur = output<FocusEvent>();

  private readonly namedItemTemplate = contentChild<TemplateRef<PickListItemTemplateContext<T>>>('item');
  private readonly sourceItemTemplateRef = contentChild<TemplateRef<PickListItemTemplateContext<T>>>('sourceItem');
  private readonly targetItemTemplateRef = contentChild<TemplateRef<PickListItemTemplateContext<T>>>('targetItem');
  protected readonly sourceHeaderTemplate = contentChild<TemplateRef<void>>('sourceHeader');
  protected readonly targetHeaderTemplate = contentChild<TemplateRef<void>>('targetHeader');
  protected readonly sourceFilterTemplate = contentChild<TemplateRef<PickListFilterTemplateContext>>('sourceFilter');
  protected readonly targetFilterTemplate = contentChild<TemplateRef<PickListFilterTemplateContext>>('targetFilter');
  private readonly emptySourceTemplate = contentChild<TemplateRef<void>>('emptySource');
  private readonly emptyTargetTemplate = contentChild<TemplateRef<void>>('emptyTarget');
  private readonly emptyFilterSourceTemplate = contentChild<TemplateRef<void>>('emptyFilterSource');
  private readonly emptyFilterTargetTemplate = contentChild<TemplateRef<void>>('emptyFilterTarget');
  protected readonly moveUpIconTemplate = contentChild<TemplateRef<void>>('moveUpIcon');
  protected readonly moveTopIconTemplate = contentChild<TemplateRef<void>>('moveTopIcon');
  protected readonly moveDownIconTemplate = contentChild<TemplateRef<void>>('moveDownIcon');
  protected readonly moveBottomIconTemplate = contentChild<TemplateRef<void>>('moveBottomIcon');
  protected readonly moveToTargetIconTemplate = contentChild<TemplateRef<void>>('moveToTargetIcon');
  protected readonly moveAllToTargetIconTemplate = contentChild<TemplateRef<void>>('moveAllToTargetIcon');
  protected readonly moveToSourceIconTemplate = contentChild<TemplateRef<void>>('moveToSourceIcon');
  protected readonly moveAllToSourceIconTemplate = contentChild<TemplateRef<void>>('moveAllToSourceIcon');
  private readonly hostRef = inject<ElementRef<HTMLElement>>(ElementRef);
  /** Includes templates nested in wrapper elements, as the single `contentChild(TemplateRef)` query this replaced did. */
  private readonly projectedTemplates = contentChildren(TemplateRef, { descendants: true });

  /**
   * The first projected template that is none of the named ones above — the unnamed `<ng-template let-item>` item template.
   * Each query builds its own `TemplateRef` wrapper, so templates are compared by their anchor node, not by reference.
   * The descendant query also sees templates declared inside views this component renders (an `*ngIf` in a header
   * template, say); their anchors live inside the host element, unlike projected content, so they are skipped.
   */
  private readonly unnamedItemTemplate = computed(() => {
    const named = new Set<unknown>(
      [
        this.namedItemTemplate(),
        this.sourceItemTemplateRef(),
        this.targetItemTemplateRef(),
        this.sourceHeaderTemplate(),
        this.targetHeaderTemplate(),
        this.sourceFilterTemplate(),
        this.targetFilterTemplate(),
        this.emptySourceTemplate(),
        this.emptyTargetTemplate(),
        this.emptyFilterSourceTemplate(),
        this.emptyFilterTargetTemplate(),
        this.moveUpIconTemplate(),
        this.moveTopIconTemplate(),
        this.moveDownIconTemplate(),
        this.moveBottomIconTemplate(),
        this.moveToTargetIconTemplate(),
        this.moveAllToTargetIconTemplate(),
        this.moveToSourceIconTemplate(),
        this.moveAllToSourceIconTemplate(),
      ].map((template) => template?.elementRef.nativeElement),
    );
    const host = this.hostRef.nativeElement;
    const unnamed = this.projectedTemplates().find((template) => {
      const anchor = template.elementRef.nativeElement as Node;
      return !named.has(anchor) && !host.contains(anchor);
    });
    return (unnamed ?? null) as TemplateRef<PickListItemTemplateContext<T>> | null;
  });
  protected readonly sourceItemTemplate = computed(() => this.sourceItemTemplateRef() ?? this.namedItemTemplate() ?? this.unnamedItemTemplate());
  protected readonly targetItemTemplate = computed(() => this.targetItemTemplateRef() ?? this.namedItemTemplate() ?? this.unnamedItemTemplate());

  private readonly sourceFilterOptions: PickListFilterOptions = {
    filter: (value) => this.onFilterInput('source', value),
    reset: () => this.onFilterInput('source', ''),
  };
  private readonly targetFilterOptions: PickListFilterOptions = {
    filter: (value) => this.onFilterInput('target', value),
    reset: () => this.onFilterInput('target', ''),
  };

  protected readonly sourceFilterText = signal('');
  protected readonly targetFilterText = signal('');

  private readonly filterFields = computed(() => {
    const fields = this.filterBy();
    const list = typeof fields === 'string' ? fields.split(',') : (fields ?? []);
    return list.map((field) => field.trim()).filter((field) => field.length > 0);
  });

  protected readonly showFilter = computed(() => !!this.filterPredicate() || this.filterFields().length > 0);
  protected readonly filteredSource = computed(() => this.applyFilter(this.source(), this.sourceFilterText()));
  protected readonly filteredTarget = computed(() => this.applyFilter(this.target(), this.targetFilterText()));
  protected readonly sourceFilterContext = computed<PickListFilterTemplateContext>(() => ({ $implicit: this.sourceFilterText(), options: this.sourceFilterOptions }));
  protected readonly targetFilterContext = computed<PickListFilterTemplateContext>(() => ({ $implicit: this.targetFilterText(), options: this.targetFilterOptions }));

  protected readonly sourceSelectionSignal = signal<readonly T[]>([]);
  protected readonly targetSelectionSignal = signal<readonly T[]>([]);
  protected readonly sourceSelection = this.sourceSelectionSignal.asReadonly();
  protected readonly targetSelection = this.targetSelectionSignal.asReadonly();

  protected readonly sourceOptionRefs = viewChildren<ElementRef<HTMLLIElement>>('sourceOptionEl');
  protected readonly targetOptionRefs = viewChildren<ElementRef<HTMLLIElement>>('targetOptionEl');
  /** Roving tabindex position per list. */
  protected readonly sourceActiveIndex = signal(0);
  protected readonly targetActiveIndex = signal(0);
  /** The most recently toggled option per list, the start of a Shift+Space range. */
  private sourceAnchor: T | undefined;
  private targetAnchor: T | undefined;

  protected readonly hostClass = computed(() => mergeClasses('grid grid-cols-1 gap-2 md:grid-cols-[auto_1fr_auto_1fr_auto] md:items-stretch', this.class()));
  private readonly listClass = 'overflow-hidden rounded-lg border border-surface-200 dark:border-surface-700';
  protected readonly sourceContainerClass = computed(() => mergeClasses(this.listClass, this.sourceListClass()));
  protected readonly targetContainerClass = computed(() => mergeClasses(this.listClass, this.targetListClass()));
  protected readonly filterInputClass =
    'sticky top-0 z-10 w-full border-b border-surface-200 bg-surface-0 px-2 py-1.5 text-sm text-surface-900 placeholder:text-surface-400 focus:outline-none focus:ring-2 focus:-ring-inset focus:ring-brand-500 disabled:cursor-not-allowed disabled:opacity-(--opacity-disabled) dark:border-surface-700 dark:bg-surface-800 dark:text-surface-50 dark:placeholder:text-surface-500';

  private readonly draggedList = signal<ListKey | null>(null);
  private readonly draggedIndex = signal<number | null>(null);
  private readonly dragOverList = signal<ListKey | null>(null);
  private readonly dragOverIndex = signal<number | null>(null);

  private listSignal(listKey: ListKey): WritableSignal<readonly T[]> {
    return listKey === 'source' ? this.source : this.target;
  }

  private selectionOf(listKey: ListKey): readonly T[] {
    return listKey === 'source' ? this.sourceSelectionSignal() : this.targetSelectionSignal();
  }

  private visibleOf(listKey: ListKey): readonly T[] {
    return listKey === 'source' ? this.filteredSource() : this.filteredTarget();
  }

  private applyFilter(list: readonly T[], query: string): readonly T[] {
    const trimmed = query.trim();
    if (!trimmed) {
      return list;
    }
    const predicate = this.filterPredicate();
    if (predicate) {
      return list.filter((item) => predicate(item, trimmed));
    }
    const fields = this.filterFields();
    if (!fields.length) {
      return list;
    }
    const locale = this.filterLocale() ?? undefined;
    const needle = trimmed.toLocaleLowerCase(locale);
    const mode = this.filterMatchMode();
    const negative = mode === 'notContains' || mode === 'notEquals';
    return list.filter((item) => {
      const candidates = fields.map((field) => String(readField(item, field) ?? '').toLocaleLowerCase(locale));
      // A negative mode must hold for every field, a positive one for any of them (same rule as Select).
      return negative ? candidates.every((c) => matchesFilter(c, needle, mode)) : candidates.some((c) => matchesFilter(c, needle, mode));
    });
  }

  protected onFilterInput(listKey: ListKey, value: string): void {
    (listKey === 'source' ? this.sourceFilterText : this.targetFilterText).set(value);
    const event: PickListFilterEvent<T> = { query: value.trim(), value: this.visibleOf(listKey) };
    (listKey === 'source' ? this.sourceFilter : this.targetFilter).emit(event);
  }

  /** Whether a filter query, not an empty list, is why the list shows nothing. */
  private isFilterEmpty(listKey: ListKey): boolean {
    const query = (listKey === 'source' ? this.sourceFilterText() : this.targetFilterText()).trim();
    return !!query && this.listSignal(listKey)().length > 0;
  }

  protected emptyText(listKey: ListKey): string {
    return this.isFilterEmpty(listKey) ? this.emptyFilterLabel() : this.emptyLabel();
  }

  protected emptyTemplateFor(listKey: ListKey): TemplateRef<void> | undefined {
    if (this.isFilterEmpty(listKey)) {
      return listKey === 'source' ? this.emptyFilterSourceTemplate() : this.emptyFilterTargetTemplate();
    }
    return listKey === 'source' ? this.emptySourceTemplate() : this.emptyTargetTemplate();
  }

  protected itemContext(listKey: ListKey, item: T, index: number): PickListItemTemplateContext<T> {
    return { $implicit: item, index, selected: this.isSelected(listKey, item), disabled: this.isItemDisabled(listKey, item) };
  }

  protected checkboxClass(checked: boolean): string {
    return selectCheckboxIndicatorVariants({ checked });
  }

  private enabledVisible(listKey: ListKey): readonly T[] {
    return this.visibleOf(listKey).filter((item) => !this.isItemDisabled(listKey, item));
  }

  protected selectAllState(listKey: ListKey): 'true' | 'mixed' | 'false' {
    const enabled = this.enabledVisible(listKey);
    const count = enabled.filter((item) => this.isSelected(listKey, item)).length;
    if (enabled.length === 0 || count === 0) {
      return 'false';
    }
    return count === enabled.length ? 'true' : 'mixed';
  }

  protected selectAllUnavailable(listKey: ListKey): boolean {
    return this.enabledVisible(listKey).length === 0;
  }

  /** Clears the visible enabled options when all are selected, else selects them — see plan D-02. */
  protected onSelectAll(listKey: ListKey): void {
    if (this.selectAllUnavailable(listKey)) {
      return;
    }
    const enabled = this.enabledVisible(listKey);
    if (this.selectAllState(listKey) === 'true') {
      this.setSelection(listKey, this.selectionOf(listKey).filter((selectedItem) => !enabled.some((item) => this.same(item, selectedItem))));
    } else {
      this.addToSelection(listKey, enabled);
    }
  }

  protected onSelectAllKeydown(event: KeyboardEvent, listKey: ListKey): void {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.onSelectAll(listKey);
    }
  }

  /** Translates a position in the currently-*displayed* (possibly filtered) list to its real position in the underlying array. Out-of-range (the "end of list" drop sentinel) maps to the real list's own length. */
  private realIndexFromFiltered(listKey: ListKey, filteredIndex: number): number {
    const filtered = this.visibleOf(listKey);
    const real = this.listSignal(listKey)();
    if (filtered === real) {
      return filteredIndex;
    }
    if (filteredIndex >= filtered.length) {
      return real.length;
    }
    return real.indexOf(filtered[filteredIndex]);
  }

  /** The identity `@for` tracks and selection compares: the `dataKey` property when set, else the item. */
  protected keyOf(item: T): unknown {
    const key = this.dataKey();
    if (key && item !== null && typeof item === 'object') {
      const value = (item as Record<string, unknown>)[key];
      return value === undefined ? item : value;
    }
    return item;
  }

  private same(a: T, b: T): boolean {
    return isSameOptionValue(a, b, this.dataKey());
  }

  protected isSelected(listKey: ListKey, item: T): boolean {
    return this.selectionOf(listKey).some((selectedItem) => this.same(selectedItem, item));
  }

  /** `disabled`, then the list's own predicate, then `itemDisabled` — see class doc. */
  protected isItemDisabled(listKey: ListKey, item: T): boolean {
    if (this.disabled()) {
      return true;
    }
    const own = listKey === 'source' ? this.sourceItemDisabled() : this.targetItemDisabled();
    return (own ?? this.itemDisabled())(item);
  }

  /** The single writer of both selections: skips no-op writes and emits `sourceSelect`/`targetSelect`. */
  private setSelection(listKey: ListKey, next: readonly T[]): void {
    const current = this.selectionOf(listKey);
    if (current.length === next.length && current.every((item, index) => item === next[index])) {
      return;
    }
    (listKey === 'source' ? this.sourceSelectionSignal : this.targetSelectionSignal).set(next);
    (listKey === 'source' ? this.sourceSelect : this.targetSelect).emit(next);
  }

  private setAnchor(listKey: ListKey, item: T): void {
    if (listKey === 'source') {
      this.sourceAnchor = item;
    } else {
      this.targetAnchor = item;
    }
  }

  private toggleSelection(listKey: ListKey, item: T): void {
    const current = this.selectionOf(listKey);
    this.setSelection(listKey, this.isSelected(listKey, item) ? current.filter((i) => !this.same(i, item)) : [...current, item]);
    this.setAnchor(listKey, item);
  }

  /** Adds every enabled item of `items` that is not selected yet. */
  private addToSelection(listKey: ListKey, items: readonly T[]): void {
    const additions = items.filter((item) => !this.isItemDisabled(listKey, item) && !this.isSelected(listKey, item));
    if (additions.length) {
      this.setSelection(listKey, [...this.selectionOf(listKey), ...additions]);
    }
  }

  protected itemClass(selected: boolean, disabled: boolean, listKey: ListKey, index: number): string {
    return mergeClasses(
      'select-none rounded-sm px-3 py-2 text-sm text-surface-900 transition-colors duration-(--transition-duration-base) dark:text-surface-50',
      disabled ? 'cursor-not-allowed opacity-(--opacity-disabled)' : 'cursor-pointer',
      this.showCheckbox() ? 'flex items-center gap-2' : '',
      selected && !disabled ? 'bg-brand-50 dark:bg-brand-500/10' : '',
      this.stripedRows() && index % 2 === 1 && !selected ? 'bg-surface-50 dark:bg-surface-800/40' : '',
      !disabled && !selected ? 'hover:bg-surface-50 dark:hover:bg-surface-800/50' : '',
      this.draggedList() === listKey && this.draggedIndex() === index ? 'opacity-50' : '',
      this.dragOverList() === listKey && this.dragOverIndex() === index && !(this.draggedList() === listKey && this.draggedIndex() === index)
        ? 'outline outline-2 outline-brand-500 -outline-offset-2'
        : '',
    );
  }

  protected reorderLabel(action: string, header: string): string {
    return `${action} — ${header}`;
  }

  protected tabIndexFor(activeIndex: number, index: number): number {
    return index === activeIndex ? 0 : -1;
  }

  protected onOptionClick(listKey: ListKey, index: number, item: T, event?: MouseEvent): void {
    if (this.isItemDisabled(listKey, item)) {
      return;
    }
    (listKey === 'source' ? this.sourceActiveIndex : this.targetActiveIndex).set(index);
    if (this.metaKeySelection() && event) {
      if (event.shiftKey) {
        this.selectRangeTo(listKey, index);
      } else if (event.ctrlKey || event.metaKey) {
        this.toggleSelection(listKey, item);
      } else {
        this.setSelection(listKey, [item]);
        this.setAnchor(listKey, item);
      }
      return;
    }
    this.toggleSelection(listKey, item);
  }

  /** Adds every enabled visible option between the anchor (most recently toggled option) and `index`, inclusive. */
  private selectRangeTo(listKey: ListKey, index: number): void {
    const list = this.visibleOf(listKey);
    const anchor = listKey === 'source' ? this.sourceAnchor : this.targetAnchor;
    const anchorIndex = anchor === undefined ? -1 : list.findIndex((candidate) => this.same(candidate, anchor));
    const start = anchorIndex < 0 ? index : Math.min(anchorIndex, index);
    const end = anchorIndex < 0 ? index : Math.max(anchorIndex, index);
    this.addToSelection(listKey, list.slice(start, end + 1));
  }

  /** A double-click transfer is equivalent to a button-driven "move selected" — same non-"all" event, see class doc. */
  protected onItemDblClick(listKey: ListKey, item: T): void {
    if (this.isItemDisabled(listKey, item)) {
      return;
    }
    if (listKey === 'source') {
      this.transferToTarget([item], false);
    } else {
      this.transferToSource([item], false);
    }
  }

  /** Roving-tabindex keyboard model of one list — see class doc for the key map. */
  protected onKeydown(event: KeyboardEvent, listKey: ListKey, index: number): void {
    const list = this.visibleOf(listKey);
    const count = list.length;
    if (count === 0) {
      return;
    }
    const activeIndexSignal = listKey === 'source' ? this.sourceActiveIndex : this.targetActiveIndex;
    const optionRefs = listKey === 'source' ? this.sourceOptionRefs() : this.targetOptionRefs();
    const moveTo = (next: number) => {
      activeIndexSignal.set(next);
      optionRefs[next]?.nativeElement.focus();
    };
    const item = list[index];
    const ctrl = event.ctrlKey || event.metaKey;

    if (ctrl && !event.shiftKey && !event.altKey && event.key.toLowerCase() === 'a') {
      event.preventDefault();
      if (this.disabled()) {
        return;
      }
      const enabled = list.filter((candidate) => !this.isItemDisabled(listKey, candidate));
      if (enabled.length && enabled.every((candidate) => this.isSelected(listKey, candidate))) {
        this.setSelection(listKey, this.selectionOf(listKey).filter((selectedItem) => !enabled.some((candidate) => this.same(candidate, selectedItem))));
      } else {
        this.addToSelection(listKey, enabled);
      }
      return;
    }

    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowUp': {
        event.preventDefault();
        const next = event.key === 'ArrowDown' ? (index + 1) % count : (index - 1 + count) % count;
        moveTo(next);
        if (event.shiftKey && !this.isItemDisabled(listKey, list[next])) {
          this.toggleSelection(listKey, list[next]);
        }
        break;
      }
      case 'Home':
      case 'End': {
        event.preventDefault();
        const edge = event.key === 'Home' ? 0 : count - 1;
        if (ctrl && event.shiftKey) {
          this.addToSelection(listKey, event.key === 'Home' ? list.slice(0, index + 1) : list.slice(index));
        }
        moveTo(edge);
        break;
      }
      case 'Enter':
      case ' ': {
        event.preventDefault();
        if (this.isItemDisabled(listKey, item)) {
          break;
        }
        activeIndexSignal.set(index);
        if (event.key === ' ' && event.shiftKey) {
          this.selectRangeTo(listKey, index);
        } else {
          this.toggleSelection(listKey, item);
        }
        break;
      }
    }
  }

  protected onListFocusIn(event: FocusEvent, listEl: HTMLElement): void {
    if (!listEl.contains(event.relatedTarget as Node | null)) {
      this.listFocus.emit(event);
    }
  }

  protected onListFocusOut(event: FocusEvent, listEl: HTMLElement): void {
    if (!listEl.contains(event.relatedTarget as Node | null)) {
      this.listBlur.emit(event);
    }
  }

  /** Moves `items` from `from` to the other list; `isAll` picks the "all" event. Items are resolved to the objects now in `from`, and disabled ones are skipped. */
  private transfer(from: ListKey, items: readonly T[], isAll: boolean): void {
    if (this.disabled()) {
      return;
    }
    const to: ListKey = from === 'source' ? 'target' : 'source';
    const origin = this.listSignal(from)();
    const moving = items
      .map((item) => origin.find((candidate) => this.same(candidate, item)))
      .filter((item): item is T => item !== undefined && !this.isItemDisabled(from, item));
    if (moving.length === 0) {
      return;
    }
    const movingSet = new Set(moving);
    this.listSignal(to).update((list) => [...list, ...moving]);
    this.listSignal(from).update((list) => list.filter((item) => !movingSet.has(item)));
    this.setSelection(from, []);
    (from === 'source' ? this.sourceActiveIndex : this.targetActiveIndex).set(0);
    if (this.keepSelection()) {
      this.setSelection(to, [...this.selectionOf(to), ...moving]);
    }
    if (to === 'target') {
      (isAll ? this.moveAllToTarget : this.moveToTarget).emit(moving);
    } else {
      (isAll ? this.moveAllToSource : this.moveToSource).emit(moving);
    }
  }

  protected transferToTarget(items: readonly T[], isAll: boolean): void {
    this.transfer('source', items, isAll);
  }

  protected transferToSource(items: readonly T[], isAll: boolean): void {
    this.transfer('target', items, isAll);
  }

  protected canMoveUp(listKey: ListKey): boolean {
    const indices = this.selectedIndices(listKey);
    return !this.disabled() && indices.length > 0 && indices[0] > 0;
  }

  protected canMoveDown(listKey: ListKey): boolean {
    const indices = this.selectedIndices(listKey);
    return !this.disabled() && indices.length > 0 && indices[indices.length - 1] < this.listSignal(listKey)().length - 1;
  }

  /** Writes a reordered list and emits the reorder event with the selected (moved) items, when the order changed. */
  private applyReorder(listKey: ListKey, items: readonly T[]): void {
    const listSignal = this.listSignal(listKey);
    const before = listSignal();
    if (before.every((item, index) => item === items[index])) {
      return;
    }
    listSignal.set(items);
    const moved = items.filter((item) => this.isSelected(listKey, item));
    (listKey === 'source' ? this.sourceReorder : this.targetReorder).emit(moved);
  }

  /** Moves the current selection up as one contiguous block — identical mechanics to `OrderListComponent.moveUp`. */
  protected moveUpIn(listKey: ListKey): void {
    const items = [...this.listSignal(listKey)()];
    for (let i = 1; i < items.length; i++) {
      if (this.isSelected(listKey, items[i]) && !this.isSelected(listKey, items[i - 1])) {
        [items[i - 1], items[i]] = [items[i], items[i - 1]];
      }
    }
    this.applyReorder(listKey, items);
  }

  protected moveDownIn(listKey: ListKey): void {
    const items = [...this.listSignal(listKey)()];
    for (let i = items.length - 2; i >= 0; i--) {
      if (this.isSelected(listKey, items[i]) && !this.isSelected(listKey, items[i + 1])) {
        [items[i], items[i + 1]] = [items[i + 1], items[i]];
      }
    }
    this.applyReorder(listKey, items);
  }

  protected moveTopIn(listKey: ListKey): void {
    const list = this.listSignal(listKey)();
    this.applyReorder(listKey, [...list.filter((item) => this.isSelected(listKey, item)), ...list.filter((item) => !this.isSelected(listKey, item))]);
  }

  protected moveBottomIn(listKey: ListKey): void {
    const list = this.listSignal(listKey)();
    this.applyReorder(listKey, [...list.filter((item) => !this.isSelected(listKey, item)), ...list.filter((item) => this.isSelected(listKey, item))]);
  }

  private selectedIndices(listKey: ListKey): number[] {
    return this.listSignal(listKey)()
      .map((item, index) => (this.isSelected(listKey, item) ? index : -1))
      .filter((index) => index >= 0);
  }

  protected onDragStart(event: DragEvent, listKey: ListKey, index: number): void {
    const list = this.visibleOf(listKey);
    if (!this.dragdrop() || this.isItemDisabled(listKey, list[index])) {
      event.preventDefault();
      return;
    }
    this.draggedList.set(listKey);
    this.draggedIndex.set(index);
    if (event.dataTransfer) {
      event.dataTransfer.effectAllowed = 'move';
      // Required by some browsers (notably Firefox) for a drag to start at
      // all — never read back, since source and target are always the same
      // document. See `OrderListComponent.onDragStart`, same reasoning.
      event.dataTransfer.setData('text/plain', String(index));
    }
  }

  protected onDragOver(event: DragEvent, listKey: ListKey, index: number): void {
    if (this.draggedList() === null) {
      return;
    }
    event.preventDefault();
    event.stopPropagation(); // a specific row's own dragover wins over the <ul>'s "drop past the last row" fallback below
    this.dragOverList.set(listKey);
    this.dragOverIndex.set(index);
  }

  /** Fallback for dropping below the last row (or into an empty list). Only fires when no specific row's own `dragover` already claimed the event. */
  protected onListDragOver(event: DragEvent, listKey: ListKey, endIndex: number): void {
    this.onDragOver(event, listKey, endIndex);
  }

  protected onDragLeave(listKey: ListKey, index: number): void {
    if (this.dragOverList() === listKey && this.dragOverIndex() === index) {
      this.dragOverList.set(null);
      this.dragOverIndex.set(null);
    }
  }

  protected onDrop(event: DragEvent, listKey: ListKey, filteredIndex: number): void {
    event.preventDefault();
    event.stopPropagation();
    const fromList = this.draggedList();
    const fromFilteredIndex = this.draggedIndex();
    this.resetDragState();
    if (fromList === null || fromFilteredIndex === null) {
      return;
    }
    // Displayed (possibly filtered) positions are translated to real positions before splicing.
    const fromIndex = this.realIndexFromFiltered(fromList, fromFilteredIndex);
    const index = this.realIndexFromFiltered(listKey, filteredIndex);
    const dragged = this.listSignal(fromList)()[fromIndex];
    if (dragged === undefined || this.isItemDisabled(fromList, dragged)) {
      return;
    }

    const listSignal = this.listSignal(listKey);
    if (fromList === listKey) {
      if (fromIndex === index) {
        return;
      }
      // Same convention as OrderListComponent.onDrop: insertion happens at
      // `index` *after* removal, not before.
      const items = [...listSignal()];
      const [moved] = items.splice(fromIndex, 1);
      items.splice(index, 0, moved);
      listSignal.set(items);
      (listKey === 'source' ? this.sourceReorder : this.targetReorder).emit([moved]);
      return;
    }

    const originSignal = this.listSignal(fromList);
    const originItems = [...originSignal()];
    const [moved] = originItems.splice(fromIndex, 1);
    originSignal.set(originItems);

    const destItems = [...listSignal()];
    destItems.splice(index, 0, moved);
    listSignal.set(destItems);

    this.setSelection(
      fromList,
      this.selectionOf(fromList).filter((item) => !this.same(item, moved)),
    );
    if (this.keepSelection()) {
      this.setSelection(listKey, [...this.selectionOf(listKey), moved]);
    }
    (listKey === 'target' ? this.moveToTarget : this.moveToSource).emit([moved]);
  }

  protected onDragEnd(): void {
    this.resetDragState();
  }

  private resetDragState(): void {
    this.draggedList.set(null);
    this.draggedIndex.set(null);
    this.dragOverList.set(null);
    this.dragOverIndex.set(null);
  }
}

function readField(item: unknown, field: string): unknown {
  return item !== null && typeof item === 'object' ? (item as Record<string, unknown>)[field] : undefined;
}
