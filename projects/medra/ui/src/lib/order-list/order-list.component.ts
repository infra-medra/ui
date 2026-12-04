import { ChangeDetectionStrategy, Component, ElementRef, TemplateRef, booleanAttribute, computed, contentChild, contentChildren, inject, input, model, output, signal, viewChildren } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { ButtonDirective } from '../button/button.directive';
import { IconComponent } from '../icon/icon.component';
import { isSameOptionValue, matchesFilter } from '../select/select-options';
import { selectCheckboxIndicatorVariants } from '../select/select.styles';
import { SelectFilterMatchMode } from '../select/select.types';
import { mergeClasses } from '../utils/merge-classes';
import { OrderListFilterEvent, OrderListFilterOptions, OrderListFilterTemplateContext, OrderListItemTemplateContext } from './order-list.types';

/**
 * OrderList primitive (Tier 4): a single reorderable list — click to select
 * (multi-select, same toggle-in-array convention `PickList`'s lists use),
 * then Move Up/Down/Top/Bottom to reposition the selection as one
 * contiguous block, preserving the selected items' relative order among
 * themselves. Every order change is reported by `reorder` with the moved
 * items, and only when the order really changed.
 *
 * **`dragdrop` (default `true`)**: native HTML5 drag-and-drop reorders a single row at a time,
 * dropped at another row's position — a different gesture from the button controls (which move
 * the *whole current selection* as one block). It is layered on top of, never replacing, the
 * button and keyboard path: native drag-and-drop has no keyboard equivalent and inconsistent
 * screen-reader support, so it stays a mouse/touch-only enhancement, and every reorder it can do
 * stays reachable through the buttons, also with `dragdrop="false"`. No `aria-grabbed`/
 * `aria-dropeffect` (both dropped from ARIA 1.1). While a filter query is active, the dragged item
 * lands at the drop target's position in the full `value`.
 *
 * **Filtering**: `filterBy` names one or more properties (an array, or a comma-separated
 * string) and shows a filter box. Items match when any listed property satisfies
 * `filterMatchMode` (`'contains'` default), or, for `'notContains'`/`'notEquals'`, when every
 * listed property does — the same rules as Select and PickList, case-folded with `filterLocale`.
 * `filter` emits `{ query, value }` on every edit, `emptyFilterLabel` replaces `emptyLabel` while a
 * query hides every item, and `resetFilter()` clears the query from code.
 *
 * **Selection**: `selection` is a `model<readonly T[]>([])`, `[(selection)]`-bindable, so it
 * reports every change through `selectionChange`. With `dataKey`, membership, the move buttons
 * and row tracking compare items by that property, so the selection survives the consumer
 * replacing items with fresh objects. Keyboard: ArrowUp/ArrowDown (wrapping), Home/End across the
 * visible options; Enter/Space toggle; Shift+ArrowUp/Down move and toggle; Shift+Space selects
 * from the most recently toggled option; Ctrl/Meta+Shift+Home/End select to the edge; Ctrl/Meta+A
 * selects every visible enabled option, or clears them.
 *
 * **`disabled`/`itemDisabled`**: `disabled` (default `false`) turns off every interaction at
 * once — the four move buttons, the filter box, click-to-select, the keyboard path and
 * drag-and-drop. `itemDisabled` disables single items: they get `aria-disabled`, cannot be
 * selected or dragged, are skipped by range and select-all keys, and stay focusable.
 *
 * **Layout and names**: `controlsPosition` puts the move buttons on the `'left'` (default) or
 * `'right'` of the list, `scrollHeight` (default `'18rem'`) caps the list height and `listClass`
 * styles the list container. The listbox is named by `ariaLabel`, falling back to `header`, or
 * labelled by `ariaLabelledBy`; the filter box by `filterAriaLabel`, falling back to
 * `filterPlaceholder`. `listFocus`/`listBlur` emit when focus enters or leaves the listbox.
 *
 * **Checkbox and meta key**: `showCheckbox` adds a decorative checkbox per option and a select-all
 * `role="checkbox"` control above the list, named `selectAllLabel` (followed by ` — <header>` when
 * `header` is set), reading `true`/`mixed`/`false` and acting on the visible enabled options; it is
 * `aria-disabled` and out of the tab order when the list is disabled or has no such option.
 * `metaKeySelection` switches clicks to desktop semantics: a plain click replaces the selection, a
 * Ctrl/Meta click toggles and a Shift click adds the range from the most recently toggled option.
 *
 * **Templates**: rows render through `#item`, else the first unnamed `<ng-template let-item>`, else
 * the item as text; the context is `OrderListItemTemplateContext` (`$implicit`, `index`, `selected`,
 * `disabled`). `#header` replaces the header text, `#filter` the filter box (context
 * `OrderListFilterTemplateContext`, with `options.filter(value)` and `options.reset()`), `#empty` and
 * `#emptyFilter` the empty labels, and `#moveUpIcon`, `#moveTopIcon`, `#moveDownIcon` and
 * `#moveBottomIcon` the button icons, which keep their accessible names.
 */
@Component({
  selector: 'med-order-list',
  standalone: true,
  imports: [NgTemplateOutlet, ButtonDirective, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'hostClass()' },
  template: `
    <ng-template #controls>
      <div class="flex flex-row items-center justify-center gap-2 md:flex-col md:justify-start">
        <button medButton type="button" variant="outlined" severity="secondary" iconOnly class="size-8 p-1.5" [attr.aria-label]="moveTopLabel()" [disabled]="!canMoveUp() || disabled()" (click)="moveTop()">
          @if (moveTopIconTemplate(); as icon) { <ng-container [ngTemplateOutlet]="icon" /> } @else { <med-icon name="fa-solid fa-angles-up" class="size-4" /> }
        </button>
        <button medButton type="button" variant="outlined" severity="secondary" iconOnly class="size-8 p-1.5" [attr.aria-label]="moveUpLabel()" [disabled]="!canMoveUp() || disabled()" (click)="moveUp()">
          @if (moveUpIconTemplate(); as icon) { <ng-container [ngTemplateOutlet]="icon" /> } @else { <med-icon name="fa-solid fa-chevron-up" class="size-4" /> }
        </button>
        <button medButton type="button" variant="outlined" severity="secondary" iconOnly class="size-8 p-1.5" [attr.aria-label]="moveDownLabel()" [disabled]="!canMoveDown() || disabled()" (click)="moveDown()">
          @if (moveDownIconTemplate(); as icon) { <ng-container [ngTemplateOutlet]="icon" /> } @else { <med-icon name="fa-solid fa-chevron-down" class="size-4" /> }
        </button>
        <button medButton type="button" variant="outlined" severity="secondary" iconOnly class="size-8 p-1.5" [attr.aria-label]="moveBottomLabel()" [disabled]="!canMoveDown() || disabled()" (click)="moveBottom()">
          @if (moveBottomIconTemplate(); as icon) { <ng-container [ngTemplateOutlet]="icon" /> } @else { <med-icon name="fa-solid fa-angles-down" class="size-4" /> }
        </button>
      </div>
    </ng-template>

    @if (controlsPosition() === 'left') {
      <ng-container [ngTemplateOutlet]="controls" />
    }

    <div [class]="listWrapperClass()">
      @if (header() || headerTemplate() || showCheckbox()) {
        <div class="flex items-center gap-2 border-b border-surface-200 px-3 py-2 text-sm font-medium text-surface-900 dark:border-surface-700 dark:text-surface-50">
          @if (showCheckbox()) {
            <span
              role="checkbox"
              class="inline-flex rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              [class.cursor-pointer]="!selectAllUnavailable()"
              [class.cursor-not-allowed]="selectAllUnavailable()"
              [attr.aria-label]="selectAllAriaLabel()"
              [attr.aria-checked]="selectAllState()"
              [attr.aria-disabled]="selectAllUnavailable() ? 'true' : null"
              [tabIndex]="selectAllUnavailable() ? -1 : 0"
              (click)="onSelectAll()"
              (keydown)="onSelectAllKeydown($event)"
            >
              <span [class]="checkboxClass(selectAllState() !== 'false')" aria-hidden="true">
                @if (selectAllState() === 'true') {
                  <med-icon name="fa-solid fa-check" class="size-2.5" />
                } @else if (selectAllState() === 'mixed') {
                  <med-icon name="fa-solid fa-minus" class="size-2.5" />
                }
              </span>
            </span>
          }
          @if (headerTemplate(); as headerTpl) {
            <ng-container [ngTemplateOutlet]="headerTpl" />
          } @else {
            {{ header() }}
          }
        </div>
      }
      @if (showFilter() && filterTemplate(); as filterTpl) {
        <ng-container [ngTemplateOutlet]="filterTpl" [ngTemplateOutletContext]="filterContext()" />
      } @else if (showFilter()) {
        <div class="border-b border-surface-200 p-2 dark:border-surface-700">
          <input
            type="search"
            class="w-full rounded-md border border-surface-300 bg-surface-0 px-2.5 py-1.5 text-sm text-surface-900 placeholder:text-surface-400 focus:outline-none focus:ring-2 focus:ring-brand-500 disabled:cursor-not-allowed disabled:opacity-(--opacity-disabled) dark:border-surface-700 dark:bg-surface-800 dark:text-surface-50"
            [placeholder]="filterPlaceholder()"
            [attr.aria-label]="filterAriaLabel() ?? filterPlaceholder()"
            [disabled]="disabled()"
            [value]="filterText()"
            (input)="onFilterInput($any($event.target).value)"
          />
        </div>
      }
      <ul
        #listEl
        class="overflow-y-auto p-1"
        role="listbox"
        [style.max-height]="scrollHeight()"
        [attr.aria-label]="listAriaLabel()"
        [attr.aria-labelledby]="ariaLabelledBy()"
        aria-multiselectable="true"
        [attr.aria-disabled]="disabled() ? 'true' : null"
        (focusin)="onListFocusIn($event, listEl)"
        (focusout)="onListFocusOut($event, listEl)"
      >
        @for (item of filteredValue(); track keyOf(item); let i = $index) {
          <li
            #optionEl
            role="option"
            [attr.aria-selected]="isSelected(item)"
            [attr.aria-disabled]="isItemDisabled(item) && !disabled() ? 'true' : null"
            [tabIndex]="disabled() ? -1 : tabIndexFor(i)"
            [class]="itemClass(isSelected(item), isItemDisabled(item), i)"
            [draggable]="dragdrop() && !isItemDisabled(item)"
            (click)="onOptionClick(i, item, $event)"
            (keydown)="onKeydown($event, i)"
            (dragstart)="onDragStart($event, i)"
            (dragover)="onDragOver($event, i)"
            (dragleave)="onDragLeave(i)"
            (drop)="onDrop($event, i)"
            (dragend)="onDragEnd()"
          >
            @if (showCheckbox()) {
              <span data-order-list-indicator aria-hidden="true" [attr.data-checked]="isSelected(item)" [class]="checkboxClass(isSelected(item))">
                @if (isSelected(item)) {
                  <med-icon name="fa-solid fa-check" class="size-2.5" />
                }
              </span>
            }
            <div class="min-w-0 flex-1">
              @if (itemTemplate(); as itemTpl) {
                <ng-container [ngTemplateOutlet]="itemTpl" [ngTemplateOutletContext]="itemContext(item, i)" />
              } @else {
                {{ item }}
              }
            </div>
          </li>
        } @empty {
          <li class="px-3 py-6 text-center text-sm text-surface-400 dark:text-surface-500">
            @if (emptyTemplate(); as emptyTpl) {
              <ng-container [ngTemplateOutlet]="emptyTpl" />
            } @else {
              {{ emptyText() }}
            }
          </li>
        }
      </ul>
    </div>

    @if (controlsPosition() === 'right') {
      <ng-container [ngTemplateOutlet]="controls" />
    }
  `,
})
export class OrderListComponent<T> {
  readonly value = model<readonly T[]>([]);
  readonly header = input('');
  readonly emptyLabel = input('No items');
  /** Shown instead of `emptyLabel` while a filter query hides every item. */
  readonly emptyFilterLabel = input('No results found');
  /** Defaults are English — see roadmap/decisoes-produto.md, Phase 2, "i18n support". */
  readonly moveTopLabel = input('Move to top');
  readonly moveUpLabel = input('Move up');
  readonly moveDownLabel = input('Move down');
  readonly moveBottomLabel = input('Move to bottom');
  /** Mouse/touch-only reordering, layered on top of the always-available button controls — see class doc. */
  readonly dragdrop = input(true, { transform: booleanAttribute });
  /** Turns off every interaction, the filter box included — see class doc. */
  readonly disabled = input(false, { transform: booleanAttribute });
  /** Decides which single items are disabled — see class doc. */
  readonly itemDisabled = input<(item: T) => boolean>(() => false);
  /** Property names to filter by: an array, or a comma-separated string. Shows the filter box when set. */
  readonly filterBy = input<readonly string[] | string | null>(null);
  /** How the query matches each listed property. */
  readonly filterMatchMode = input<SelectFilterMatchMode>('contains');
  /** Locale used to case-fold the query and the properties; the runtime default when unset. */
  readonly filterLocale = input<string | undefined>(undefined);
  readonly filterPlaceholder = input('Search');
  /** Accessible name of the filter box; falls back to `filterPlaceholder`. */
  readonly filterAriaLabel = input<string | null>(null);
  /** Accessible name of the listbox; falls back to `header`. */
  readonly ariaLabel = input<string | null>(null);
  /** Id of the element that labels the listbox; replaces the `header` fallback. */
  readonly ariaLabelledBy = input<string | null>(null);
  /** Property that identifies an item, for selection membership, moves and row tracking. */
  readonly dataKey = input<string | null>(null);
  /** Maximum height of the listbox. */
  readonly scrollHeight = input('18rem');
  /** Classes merged into the list container. */
  readonly listClass = input('');
  /** Side of the list the move buttons render on. */
  readonly controlsPosition = input<'left' | 'right'>('left');
  readonly stripedRows = input(false, { transform: booleanAttribute });
  /** Shows a checkbox indicator per option and a select-all checkbox above the list — see class doc. */
  readonly showCheckbox = input(false, { transform: booleanAttribute });
  /** Name of the select-all checkbox, followed by ` — <header>` when `header` is set. */
  readonly selectAllLabel = input('Select all');
  /** Plain click replaces the selection, Ctrl/Meta click toggles and Shift click adds a range — see class doc. */
  readonly metaKeySelection = input(false, { transform: booleanAttribute });
  readonly class = input('', { alias: 'class' });

  /** Public, `[(selection)]`-bindable — see class doc. */
  readonly selection = model<readonly T[]>([]);

  /** Emits on every edit of the filter box. */
  readonly filter = output<OrderListFilterEvent<T>>();
  /** Emits the moved items, in list order, whenever a move button or a drag changes the order. */
  readonly reorder = output<readonly T[]>();
  /** Emits when focus enters the listbox from outside it. */
  readonly listFocus = output<FocusEvent>();
  /** Emits when focus leaves the listbox for outside it. */
  readonly listBlur = output<FocusEvent>();

  private readonly hostRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly namedItemTemplate = contentChild<TemplateRef<OrderListItemTemplateContext<T>>>('item');
  protected readonly headerTemplate = contentChild<TemplateRef<void>>('header');
  protected readonly filterTemplate = contentChild<TemplateRef<OrderListFilterTemplateContext>>('filter');
  private readonly emptyListTemplate = contentChild<TemplateRef<void>>('empty');
  private readonly emptyFilterTemplate = contentChild<TemplateRef<void>>('emptyFilter');
  protected readonly moveUpIconTemplate = contentChild<TemplateRef<void>>('moveUpIcon');
  protected readonly moveTopIconTemplate = contentChild<TemplateRef<void>>('moveTopIcon');
  protected readonly moveDownIconTemplate = contentChild<TemplateRef<void>>('moveDownIcon');
  protected readonly moveBottomIconTemplate = contentChild<TemplateRef<void>>('moveBottomIcon');
  /** Includes templates nested in wrapper elements, as the single `contentChild(TemplateRef)` query this replaced did. */
  private readonly projectedTemplates = contentChildren(TemplateRef, { descendants: true });

  /**
   * The first projected template that is none of the named ones above — the unnamed `<ng-template let-item>` item template.
   * Each query builds its own `TemplateRef` wrapper, so templates are compared by their anchor node, not by reference (plan D-01).
   * The descendant query also sees templates declared inside views this component renders (an `*ngIf` in a `#header`, say);
   * their anchors live inside the host element, unlike projected content, so they are skipped.
   */
  private readonly unnamedItemTemplate = computed(() => {
    const named = new Set<unknown>(
      [
        this.namedItemTemplate(),
        this.headerTemplate(),
        this.filterTemplate(),
        this.emptyListTemplate(),
        this.emptyFilterTemplate(),
        this.moveUpIconTemplate(),
        this.moveTopIconTemplate(),
        this.moveDownIconTemplate(),
        this.moveBottomIconTemplate(),
      ].map((template) => template?.elementRef.nativeElement),
    );
    const host = this.hostRef.nativeElement;
    const unnamed = this.projectedTemplates().find((template) => {
      const anchor = template.elementRef.nativeElement as Node;
      return !named.has(anchor) && !host.contains(anchor);
    });
    return (unnamed ?? null) as TemplateRef<OrderListItemTemplateContext<T>> | null;
  });
  protected readonly itemTemplate = computed(() => this.namedItemTemplate() ?? this.unnamedItemTemplate());

  private readonly filterOptions: OrderListFilterOptions = {
    filter: (value) => this.onFilterInput(value),
    reset: () => this.onFilterInput(''),
  };

  protected readonly filterText = signal('');

  private readonly filterFields = computed(() => {
    const fields = this.filterBy();
    const list = typeof fields === 'string' ? fields.split(',') : (fields ?? []);
    return list.map((field) => field.trim()).filter((field) => field.length > 0);
  });

  protected readonly showFilter = computed(() => this.filterFields().length > 0);
  protected readonly filterContext = computed<OrderListFilterTemplateContext>(() => ({ $implicit: this.filterText(), options: this.filterOptions }));
  protected readonly selectAllAriaLabel = computed(() => (this.header() ? `${this.selectAllLabel()} — ${this.header()}` : this.selectAllLabel()));

  /** Visible items with their position in `value`, so drag moves the exact row even with duplicate values. */
  private readonly visibleEntries = computed(() => this.applyFilter(this.value(), this.filterText()));
  protected readonly filteredValue = computed(() => this.visibleEntries().map((entry) => entry.item));

  protected readonly listAriaLabel = computed(() => {
    if (this.ariaLabelledBy()) {
      return this.ariaLabel();
    }
    return this.ariaLabel() ?? (this.header() || null);
  });

  private readonly optionRefs = viewChildren<ElementRef<HTMLLIElement>>('optionEl');
  /** Roving tabindex position among the visible options. */
  private readonly activeIndex = signal(0);
  /** Most recently toggled item, the start of Shift+Space ranges. */
  private anchor: T | undefined;

  private readonly draggedIndex = signal<number | null>(null);
  private readonly dragOverIndex = signal<number | null>(null);

  protected readonly hostClass = computed(() => mergeClasses('flex flex-row gap-3 md:items-start', this.class()));
  protected readonly listWrapperClass = computed(() =>
    mergeClasses(
      'overflow-hidden rounded-lg border border-surface-200 dark:border-surface-700',
      this.disabled() ? 'pointer-events-none opacity-(--opacity-disabled)' : '',
      this.listClass(),
    ),
  );

  protected readonly canMoveUp = computed(() => {
    const indices = this.selectedIndices();
    return indices.length > 0 && indices[0] > 0;
  });

  protected readonly canMoveDown = computed(() => {
    const indices = this.selectedIndices();
    return indices.length > 0 && indices[indices.length - 1] < this.value().length - 1;
  });

  /** Clears the filter query and shows every item again. */
  resetFilter(): void {
    this.filterText.set('');
  }

  protected onFilterInput(text: string): void {
    this.filterText.set(text);
    this.filter.emit({ query: text.trim(), value: this.filteredValue() });
  }

  private isFilterEmpty(): boolean {
    return !!this.filterText().trim() && this.value().length > 0;
  }

  protected emptyText(): string {
    return this.isFilterEmpty() ? this.emptyFilterLabel() : this.emptyLabel();
  }

  protected emptyTemplate(): TemplateRef<void> | undefined {
    return this.isFilterEmpty() ? this.emptyFilterTemplate() : this.emptyListTemplate();
  }

  protected itemContext(item: T, index: number): OrderListItemTemplateContext<T> {
    return { $implicit: item, index, selected: this.isSelected(item), disabled: this.isItemDisabled(item) };
  }

  protected checkboxClass(checked: boolean): string {
    return selectCheckboxIndicatorVariants({ checked });
  }

  private enabledVisible(): readonly T[] {
    return this.filteredValue().filter((item) => !this.isItemDisabled(item));
  }

  protected selectAllState(): 'true' | 'mixed' | 'false' {
    const enabled = this.enabledVisible();
    const count = enabled.filter((item) => this.isSelected(item)).length;
    if (enabled.length === 0 || count === 0) {
      return 'false';
    }
    return count === enabled.length ? 'true' : 'mixed';
  }

  protected selectAllUnavailable(): boolean {
    return this.enabledVisible().length === 0;
  }

  /** Clears the visible enabled options when all are selected, else selects them — see plan D-02. */
  protected onSelectAll(): void {
    if (this.selectAllUnavailable()) {
      return;
    }
    const enabled = this.enabledVisible();
    if (this.selectAllState() === 'true') {
      this.selection.set(this.selection().filter((selectedItem) => !enabled.some((item) => this.same(item, selectedItem))));
    } else {
      this.addToSelection(enabled);
    }
  }

  protected onSelectAllKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.onSelectAll();
    }
  }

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

  protected isSelected(item: T): boolean {
    return this.selection().some((selectedItem) => this.same(selectedItem, item));
  }

  /** `disabled`, then `itemDisabled` — see class doc. */
  protected isItemDisabled(item: T): boolean {
    return this.disabled() || this.itemDisabled()(item);
  }

  protected itemClass(selected: boolean, disabled: boolean, index: number): string {
    return mergeClasses(
      'flex items-center gap-2.5 select-none rounded-sm px-3 py-2 text-sm text-surface-900 transition-colors duration-(--transition-duration-base) dark:text-surface-50',
      disabled && !this.disabled() ? 'cursor-not-allowed opacity-(--opacity-disabled)' : 'cursor-pointer',
      this.stripedRows() && index % 2 === 1 && !selected ? 'bg-surface-50 dark:bg-surface-800/40' : '',
      selected ? 'bg-brand-50 dark:bg-brand-500/10' : disabled ? '' : 'hover:bg-surface-50 dark:hover:bg-surface-800/50',
      this.draggedIndex() === index ? 'opacity-50' : '',
      this.dragOverIndex() === index && this.draggedIndex() !== index ? 'outline outline-2 outline-brand-500 -outline-offset-2' : '',
    );
  }

  private toggleSelection(item: T): void {
    this.anchor = item;
    this.selection.update((current) => (current.some((selectedItem) => this.same(selectedItem, item)) ? current.filter((selectedItem) => !this.same(selectedItem, item)) : [...current, item]));
  }

  private addToSelection(items: readonly T[]): void {
    const additions = items.filter((item) => !this.isItemDisabled(item) && !this.isSelected(item));
    if (additions.length) {
      this.selection.set([...this.selection(), ...additions]);
    }
  }

  private selectRangeTo(index: number): void {
    const list = this.filteredValue();
    const anchor = this.anchor;
    const anchorIndex = anchor === undefined ? -1 : list.findIndex((candidate) => this.same(candidate, anchor));
    const start = anchorIndex < 0 ? index : Math.min(anchorIndex, index);
    const end = anchorIndex < 0 ? index : Math.max(anchorIndex, index);
    this.addToSelection(list.slice(start, end + 1));
  }

  protected onOptionClick(index: number, item: T, event?: MouseEvent): void {
    if (this.isItemDisabled(item)) {
      return;
    }
    this.activeIndex.set(index);
    if (this.metaKeySelection() && event) {
      if (event.shiftKey) {
        this.selectRangeTo(index);
      } else if (event.ctrlKey || event.metaKey) {
        this.toggleSelection(item);
      } else {
        this.anchor = item;
        this.selection.set([item]);
      }
      return;
    }
    this.toggleSelection(item);
  }

  protected tabIndexFor(index: number): number {
    const count = this.filteredValue().length;
    const active = this.activeIndex() < count ? this.activeIndex() : 0;
    return index === active ? 0 : -1;
  }

  /** Roving keys move across the visible options; see the class doc for the full key map. */
  protected onKeydown(event: KeyboardEvent, index: number): void {
    const list = this.filteredValue();
    const count = list.length;
    if (count === 0 || this.disabled()) {
      return;
    }
    const item = list[index];
    const ctrl = event.ctrlKey || event.metaKey;

    if (ctrl && !event.shiftKey && !event.altKey && event.key.toLowerCase() === 'a') {
      event.preventDefault();
      const enabled = list.filter((candidate) => !this.isItemDisabled(candidate));
      if (enabled.length && enabled.every((candidate) => this.isSelected(candidate))) {
        this.selection.set(this.selection().filter((selectedItem) => !enabled.some((candidate) => this.same(candidate, selectedItem))));
      } else {
        this.addToSelection(enabled);
      }
      return;
    }

    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowUp': {
        event.preventDefault();
        const next = event.key === 'ArrowDown' ? (index + 1) % count : (index - 1 + count) % count;
        this.moveActive(next);
        if (event.shiftKey && !this.isItemDisabled(list[next])) {
          this.toggleSelection(list[next]);
        }
        break;
      }
      case 'Home':
      case 'End': {
        event.preventDefault();
        if (ctrl && event.shiftKey) {
          this.addToSelection(event.key === 'Home' ? list.slice(0, index + 1) : list.slice(index));
        }
        this.moveActive(event.key === 'Home' ? 0 : count - 1);
        break;
      }
      case 'Enter':
      case ' ': {
        event.preventDefault();
        if (this.isItemDisabled(item)) {
          break;
        }
        this.activeIndex.set(index);
        if (event.key === ' ' && event.shiftKey) {
          this.selectRangeTo(index);
        } else {
          this.toggleSelection(item);
        }
        break;
      }
    }
  }

  private moveActive(index: number): void {
    this.activeIndex.set(index);
    this.optionRefs()[index]?.nativeElement.focus();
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

  protected onDragStart(event: DragEvent, index: number): void {
    const item = this.filteredValue()[index];
    if (!this.dragdrop() || item === undefined || this.isItemDisabled(item)) {
      event.preventDefault();
      return;
    }
    this.draggedIndex.set(index);
    if (event.dataTransfer) {
      event.dataTransfer.effectAllowed = 'move';
      // Required by some browsers (notably Firefox) for a drag to start at all — the value is
      // never read back: reordering uses `draggedIndex()`, since source and target are always
      // the same document.
      event.dataTransfer.setData('text/plain', String(index));
    }
  }

  protected onDragOver(event: DragEvent, index: number): void {
    if (this.draggedIndex() === null) {
      return;
    }
    // Dropping is disallowed by default — preventDefault() opts this element in as a drop target.
    event.preventDefault();
    this.dragOverIndex.set(index);
  }

  protected onDragLeave(index: number): void {
    if (this.dragOverIndex() === index) {
      this.dragOverIndex.set(null);
    }
  }

  /** Indices are positions among the visible options; each maps to its own position in `value`, so the exact row moves even under a query or with duplicate values (see D-01). */
  protected onDrop(event: DragEvent, index: number): void {
    event.preventDefault();
    const from = this.draggedIndex();
    this.draggedIndex.set(null);
    this.dragOverIndex.set(null);
    if (from === null || from === index) {
      return;
    }
    const visible = this.visibleEntries();
    if (visible[from] === undefined || visible[index] === undefined) {
      return;
    }
    const items = [...this.value()];
    const [moved] = items.splice(visible[from].index, 1);
    const toPos = visible[index].index;
    items.splice(toPos, 0, moved);
    this.applyReorder(items, [moved]);
  }

  protected onDragEnd(): void {
    this.draggedIndex.set(null);
    this.dragOverIndex.set(null);
  }

  protected moveUp(): void {
    const items = [...this.value()];
    for (let i = 1; i < items.length; i++) {
      if (this.isSelected(items[i]) && !this.isSelected(items[i - 1])) {
        [items[i - 1], items[i]] = [items[i], items[i - 1]];
      }
    }
    this.applyReorder(items, this.selectedInOrder(items));
  }

  protected moveDown(): void {
    const items = [...this.value()];
    for (let i = items.length - 2; i >= 0; i--) {
      if (this.isSelected(items[i]) && !this.isSelected(items[i + 1])) {
        [items[i], items[i + 1]] = [items[i + 1], items[i]];
      }
    }
    this.applyReorder(items, this.selectedInOrder(items));
  }

  protected moveTop(): void {
    const moving = this.selectedInOrder(this.value());
    const rest = this.value().filter((item) => !this.isSelected(item));
    this.applyReorder([...moving, ...rest], moving);
  }

  protected moveBottom(): void {
    const moving = this.selectedInOrder(this.value());
    const rest = this.value().filter((item) => !this.isSelected(item));
    this.applyReorder([...rest, ...moving], moving);
  }

  /** Sets `value` and emits `reorder` only when the order changed. */
  private applyReorder(next: readonly T[], moved: readonly T[]): void {
    const current = this.value();
    if (current.length === next.length && current.every((item, index) => item === next[index])) {
      return;
    }
    this.value.set(next);
    this.reorder.emit(moved);
  }

  private selectedInOrder(items: readonly T[]): T[] {
    return items.filter((item) => this.isSelected(item));
  }

  private selectedIndices(): number[] {
    return this.value()
      .map((item, index) => (this.isSelected(item) ? index : -1))
      .filter((index) => index >= 0);
  }

  private applyFilter(items: readonly T[], query: string): readonly { readonly item: T; readonly index: number }[] {
    const entries = items.map((item, index) => ({ item, index }));
    const trimmed = query.trim();
    const fields = this.filterFields();
    if (!trimmed || !fields.length) {
      return entries;
    }
    const locale = this.filterLocale();
    const needle = trimmed.toLocaleLowerCase(locale);
    const mode = this.filterMatchMode();
    const negative = mode === 'notContains' || mode === 'notEquals';
    return entries.filter(({ item }) => {
      const texts = fields.map((field) => {
        const raw = item !== null && typeof item === 'object' ? (item as Record<string, unknown>)[field] : item;
        return String(raw ?? '').toLocaleLowerCase(locale);
      });
      return negative ? texts.every((text) => matchesFilter(text, needle, mode)) : texts.some((text) => matchesFilter(text, needle, mode));
    });
  }
}
