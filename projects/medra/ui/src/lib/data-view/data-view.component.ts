import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  booleanAttribute,
  computed,
  contentChild,
  effect,
  input,
  linkedSignal,
  model,
  numberAttribute,
  output,
  signal,
  untracked,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { IconComponent } from '../icon/icon.component';
import { InputTextDirective } from '../input-text/input-text.directive';
import {
  PaginatorComponent,
  PaginatorDropdownOptionContext,
  PaginatorPageEvent,
  PaginatorRowsPerPageOption,
  PaginatorTemplateContext,
} from '../paginator/paginator.component';
import { DEFAULT_SUMMARY_LABEL } from '../paginator/paginator-defaults';
import { mergeClasses } from '../utils/merge-classes';
import {
  DataViewItemTemplateContext,
  DataViewLayout,
  DataViewLazyLoadEvent,
  DataViewPageTemplateContext,
  DataViewPaginatorPosition,
  DataViewSortEvent,
  DataViewSortOrder,
  DataViewTemplateContext,
} from './data-view.types';

/** Reads `field` from `item` when the item is an object; anything else has no fields. */
function readField(item: unknown, field: string): unknown {
  return item !== null && typeof item === 'object' ? (item as Record<string, unknown>)[field] : undefined;
}

/** Orders two non-null field values: dates and numbers numerically, everything else as text with `localeCompare`. */
function compareFieldValues(a: unknown, b: unknown): number {
  if (a instanceof Date && b instanceof Date) {
    return a.getTime() - b.getTime();
  }
  if (typeof a === 'number' && typeof b === 'number') {
    return a - b;
  }
  return String(a).localeCompare(String(b));
}

/**
 * DataView renders an arbitrary `T[]` in a `'list'` or `'grid'` layout, with item markup supplied
 * entirely by the consumer, optional sorting, filtering and pagination, and a lazy (server-side)
 * mode.
 *
 * **Templates.** Every projected template is named, because DataView projects several and an
 * unnamed `contentChild(TemplateRef)` would match whichever came first:
 * - `#item` (`DataViewItemTemplateContext`) renders one item; it is the simplest option and works in
 *   both layouts.
 * - `#list` and `#grid` (`DataViewPageTemplateContext`) render the whole current page for their
 *   layout and take priority over `#item` in that layout. Use them when the two layouts need
 *   different wrapper markup, such as list and grid loading skeletons. They render inside a plain
 *   wrapper that carries `class` and, in grid layout, `gridClass`, without the built-in list or grid
 *   classes, since the template owns its layout. At least one of `#item`, `#list` and `#grid` is
 *   needed.
 * - `#header` and `#footer` (`DataViewTemplateContext`) render around the items, unstyled, with the
 *   whole `value`, the current `layout` and a `changeLayout(layout)` callback, so a layout switcher
 *   can live in the header.
 * - `#empty` replaces the plain `emptyLabel` text; `#loadingIcon` replaces the loading icon.
 * - `#paginatorStart`, `#paginatorEnd` and `#paginatorDropdownItem` are forwarded to the embedded
 *   paginator as its `#start`, `#end` and `#rowsPerPageOption` templates.
 *
 * **No built-in layout or sort switcher.** DataView reacts to `layout`, `sortField`/`sortOrder` or
 * `sortComparator` from the consumer's own UI (for example a `med-select-button` in `#header`);
 * it does not draw one. That is also why there are no `listIcon`/`gridIcon` templates.
 *
 * **Sorting.** `sortField` names a property of the item and `sortOrder` gives the direction
 * (`1`/`-1`). Strings are compared with `localeCompare`, numbers and dates numerically, and
 * `null`/`undefined` always go last. Both are two-way and `sortChange` reports changes. For
 * nested values or a custom order, `sortComparator` takes priority. Sorting never mutates `value`.
 *
 * **Filtering.** `filterBy` lists property names; the search box then keeps items where one of them
 * contains the query, ignoring case through `toLocaleLowerCase(filterLocale)`. `filterPredicate`
 * takes priority for any other rule. Filtering runs before sorting and paging, and a new query
 * returns to the first page.
 *
 * **Pagination.** With `paginator`, an embedded `<med-paginator>` renders at `paginatorPosition`
 * (`'bottom'`, `'top'` or `'both'`; both instances share the same page). Its inputs are forwarded
 * under DataView names: `pageLinks`, `showPageLinks`, `showFirstLastIcon`,
 * `showJumpToPageDropdown`, `showCurrentPageReport`, `currentPageReportTemplate`,
 * `paginatorDropdownAppendTo`, `paginatorDropdownScrollHeight`, `paginatorClass` and the accessible
 * names `paginatorAriaLabel`/`topPaginatorAriaLabel`/`bottomPaginatorAriaLabel`. The paginator's
 * texts are forwarded too: `paginatorPreviousLabel`, `paginatorNextLabel`,
 * `paginatorFirstPageLabel`, `paginatorLastPageLabel`, `paginatorPageLabel`,
 * `paginatorRowsPerPageLabel`, `paginatorJumpToPageLabel` and `paginatorSummaryLabelTemplate`.
 *
 * **Loading and lazy mode.** `loading` replaces the items with a loading row. `lazy` treats `value`
 * as the current page, already sorted and filtered by the server: nothing is sorted, filtered or
 * sliced on the client, the paginator total comes from `totalRecords`, and `lazyLoad` emits a
 * `DataViewLazyLoadEvent` on init (unless `lazyLoadOnInit` is false) and whenever the page, page
 * size, sort or search text changes. A sort or search change returns to the first page and emits a
 * single event.
 */
@Component({
  selector: 'med-data-view',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  imports: [NgTemplateOutlet, PaginatorComponent, InputTextDirective, IconComponent],
  template: `
    @if (showSearch()) {
      <input
        medInputText
        type="search"
        class="mb-3 max-w-64"
        [placeholder]="filterPlaceholder()"
        [attr.aria-label]="filterPlaceholder()"
        [value]="filterText()"
        (input)="onSearch($any($event.target).value)"
      />
    }
    @if (headerTemplate(); as t) {
      <div class="mb-3">
        <ng-container [ngTemplateOutlet]="t" [ngTemplateOutletContext]="templateContext()" />
      </div>
    }
    @if (showPaginator() && paginatorPosition() !== 'bottom') {
      <ng-container [ngTemplateOutlet]="paginatorTpl" [ngTemplateOutletContext]="{ position: 'top' }" />
    }
    @if (loading()) {
      <div class="flex items-center justify-center gap-2 py-8 text-sm text-surface-400 dark:text-surface-500">
        @if (loadingIconTemplate(); as t) {
          <ng-container [ngTemplateOutlet]="t" />
        } @else {
          <med-icon [name]="loadingIcon()" variant="mini" class="size-5 shrink-0 animate-spin" />
        }
        <span>{{ loadingLabel() }}</span>
      </div>
    } @else if (pageTemplate(); as t) {
      @if (pagedItems().length) {
        <div [class]="pageWrapperClass()"><ng-container [ngTemplateOutlet]="t" [ngTemplateOutletContext]="pageContext()" /></div>
      } @else {
        <div [class]="containerClass()"><ng-container [ngTemplateOutlet]="emptyState" /></div>
      }
    } @else {
      <div [class]="containerClass()">
        @for (item of pagedItems(); track trackByFn(item, $index)) {
          <ng-container [ngTemplateOutlet]="itemTemplate() ?? null" [ngTemplateOutletContext]="{ $implicit: item }" />
        } @empty {
          <ng-container [ngTemplateOutlet]="emptyState" />
        }
      </div>
    }
    @if (showPaginator() && paginatorPosition() !== 'top') {
      <ng-container [ngTemplateOutlet]="paginatorTpl" [ngTemplateOutletContext]="{ position: 'bottom' }" />
    }
    @if (footerTemplate(); as t) {
      <div class="mt-3">
        <ng-container [ngTemplateOutlet]="t" [ngTemplateOutletContext]="templateContext()" />
      </div>
    }

    <ng-template #emptyState>
      @if (emptyTemplate(); as t) {
        <ng-container [ngTemplateOutlet]="t" />
      } @else {
        <p class="col-span-full py-8 text-center text-sm text-surface-500 dark:text-surface-400">{{ emptyLabel() }}</p>
      }
    </ng-template>

    <ng-template #paginatorTpl let-position="position">
      <med-paginator
        [class]="paginatorHostClass(position)"
        [ariaLabel]="paginatorLabel(position)"
        [totalRecords]="effectiveTotalRecords()"
        [(rows)]="pageSize"
        [(first)]="first"
        [rowsPerPageOptions]="rowsPerPageOptions()"
        [pageLinkCount]="pageLinks()"
        [showPageLinks]="showPageLinks()"
        [showFirstLastIcon]="showFirstLastIcon()"
        [showJumpToPageDropdown]="showJumpToPageDropdown()"
        [showSummary]="showCurrentPageReport()"
        [currentPageReportTemplate]="currentPageReportTemplate()"
        [appendTo]="paginatorDropdownAppendTo()"
        [dropdownScrollHeight]="paginatorDropdownScrollHeight()"
        [previousLabel]="paginatorPreviousLabel()"
        [nextLabel]="paginatorNextLabel()"
        [firstPageLabel]="paginatorFirstPageLabel()"
        [lastPageLabel]="paginatorLastPageLabel()"
        [pageLabel]="paginatorPageLabel()"
        [rowsPerPageLabel]="paginatorRowsPerPageLabel()"
        [jumpToPageLabel]="paginatorJumpToPageLabel()"
        [summaryLabelTemplate]="paginatorSummaryLabelTemplate()"
        (pageChange)="pageChange.emit($event)"
      >
        @if (paginatorStartTemplate(); as consumer) {
          <ng-template #start let-state>
            <ng-container [ngTemplateOutlet]="consumer" [ngTemplateOutletContext]="{ $implicit: state }" />
          </ng-template>
        }
        @if (paginatorEndTemplate(); as consumer) {
          <ng-template #end let-state>
            <ng-container [ngTemplateOutlet]="consumer" [ngTemplateOutletContext]="{ $implicit: state }" />
          </ng-template>
        }
        @if (paginatorDropdownItemTemplate(); as consumer) {
          <ng-template #rowsPerPageOption let-option>
            <ng-container [ngTemplateOutlet]="consumer" [ngTemplateOutletContext]="{ $implicit: option }" />
          </ng-template>
        }
      </med-paginator>
    </ng-template>
  `,
})
export class DataViewComponent<T> {
  readonly value = input<readonly T[]>([]);
  /** `'list'` (default) or `'grid'`; two-way, and `changeLayout` in `#header`/`#footer` writes to it. */
  readonly layout = model<DataViewLayout>('list');
  /** Extra classes merged onto the items container in grid layout only; with a `#grid` page template they go on its plain wrapper. */
  readonly gridClass = input('');
  readonly paginator = input(false, { transform: booleanAttribute });
  readonly rows = input(10, { transform: numberAttribute });
  /** The page size in effect: follows `rows()`, and the paginator's "rows per page" select writes to it, so the visible slice and `lazyLoad` follow the user's choice. */
  protected readonly pageSize = linkedSignal(() => this.rows());
  /** Page sizes offered by the paginator; a `{ showAll: label }` entry shows every record. */
  readonly rowsPerPageOptions = input<readonly PaginatorRowsPerPageOption[] | null>(null);
  /** Where the paginator renders: `'bottom'` (default), `'top'` or `'both'`. */
  readonly paginatorPosition = input<DataViewPaginatorPosition>('bottom');
  /** Extra classes for the paginator host element. */
  readonly paginatorClass = input('');
  /** `true` (default) keeps the paginator visible on a single page; `false` hides it when every item fits on one page both at `rows` and at the page size in effect, so a larger chosen size such as "All" keeps it. */
  readonly alwaysShowPaginator = input(true, { transform: booleanAttribute });
  /** Number of page-number buttons the paginator shows (default 5). */
  readonly pageLinks = input(5, { transform: numberAttribute });
  /** `false` keeps only the paginator's navigation buttons, report and dropdowns. */
  readonly showPageLinks = input(true, { transform: booleanAttribute });
  /** Shows First and Last page buttons in the paginator (default `false`). */
  readonly showFirstLastIcon = input(false, { transform: booleanAttribute });
  /** Shows the paginator's Go to page dropdown. */
  readonly showJumpToPageDropdown = input(false, { transform: booleanAttribute });
  /** Shows the paginator's page report (default `true`). */
  readonly showCurrentPageReport = input(true, { transform: booleanAttribute });
  /** Page report with `{first}`, `{last}`, `{totalRecords}`, `{currentPage}`, `{totalPages}` and `{rows}` placeholders; `null` keeps the default report. */
  readonly currentPageReportTemplate = input<string | null>(null);
  /** Where the paginator's dropdown panels attach: `'body'` (default), `'self'` or an element. */
  readonly paginatorDropdownAppendTo = input<'body' | 'self' | HTMLElement>('body');
  /** Largest height of the paginator's dropdown lists, as a pixel length such as `'160px'`. */
  readonly paginatorDropdownScrollHeight = input<string | null>(null);
  /** Accessible name of the paginator when there is one. */
  readonly paginatorAriaLabel = input('Pagination');
  /** Accessible name of the top paginator when `paginatorPosition` is `'both'`. */
  readonly topPaginatorAriaLabel = input('Pagination, top');
  /** Accessible name of the bottom paginator when `paginatorPosition` is `'both'`. */
  readonly bottomPaginatorAriaLabel = input('Pagination, bottom');
  /** Previous-page button label of the paginator. */
  readonly paginatorPreviousLabel = input('Previous page');
  /** Next-page button label of the paginator. */
  readonly paginatorNextLabel = input('Next page');
  /** First-page button label of the paginator. */
  readonly paginatorFirstPageLabel = input('First page');
  /** Last-page button label of the paginator. */
  readonly paginatorLastPageLabel = input('Last page');
  /** Word before the number in each page button's label ("Page 3"). */
  readonly paginatorPageLabel = input('Page');
  /** Label of the paginator's page-size dropdown. */
  readonly paginatorRowsPerPageLabel = input('Rows per page');
  /** Label of the paginator's Go to page control. */
  readonly paginatorJumpToPageLabel = input('Go to page');
  /** Builds the paginator's page report from the first and last shown positions and the total; the default renders "Showing X-Y of Z". */
  readonly paginatorSummaryLabelTemplate = input<(first: number, last: number, total: number) => string>(DEFAULT_SUMMARY_LABEL);
  /** Custom order; takes priority over `sortField`. `null` (default) keeps `value`'s order unless `sortField` is set. */
  readonly sortComparator = input<((a: T, b: T) => number) | null>(null);
  /** Property of the item to sort by; `null` (default) does not sort. Two-way. */
  readonly sortField = model<string | null>(null);
  /** `1` (default) ascending or `-1` descending, for `sortField`. Two-way. */
  readonly sortOrder = model<DataViewSortOrder>(1);
  /** Custom search rule; takes priority over `filterBy`. Setting it shows the search box. */
  readonly filterPredicate = input<((item: T, query: string) => boolean) | null>(null);
  /** Property names the search box looks in, as an array or a comma-separated string. Setting it shows the search box. */
  readonly filterBy = input<readonly string[] | string | null>(null);
  /** BCP 47 locale for the case-insensitive `filterBy` comparison; `null` uses the runtime default. */
  readonly filterLocale = input<string | null>(null);
  readonly filterPlaceholder = input('Search');
  readonly trackBy = input<(item: T, index: number) => unknown>((_item, index) => index);
  readonly loading = input(false, { transform: booleanAttribute });
  readonly loadingIcon = input('fa-solid fa-arrows-rotate');
  /** `value()` becomes "current page only, already filtered/sorted server-side" — see class doc. */
  readonly lazy = input(false, { transform: booleanAttribute });
  readonly lazyLoadOnInit = input(true, { transform: booleanAttribute });
  /** Only read when `lazy` is on — the paginator's total otherwise comes from `value().length`. */
  readonly totalRecords = input(0, { transform: numberAttribute });
  /** Default: `'No results found'` — same wording Select's panel already uses for its own empty state. */
  readonly emptyLabel = input('No results found');
  readonly loadingLabel = input('Loading...');
  readonly class = input('', { alias: 'class' });

  readonly first = model(0);
  readonly pageChange = output<PaginatorPageEvent>();
  /** Emits when `sortField` or `sortOrder` changes after the first render. */
  readonly sortChange = output<DataViewSortEvent>();
  readonly lazyLoad = output<DataViewLazyLoadEvent>();

  protected readonly itemTemplate = contentChild<TemplateRef<DataViewItemTemplateContext<T>>>('item');
  protected readonly listTemplate = contentChild<TemplateRef<DataViewPageTemplateContext<T>>>('list');
  protected readonly gridTemplate = contentChild<TemplateRef<DataViewPageTemplateContext<T>>>('grid');
  protected readonly headerTemplate = contentChild<TemplateRef<DataViewTemplateContext<T>>>('header');
  protected readonly footerTemplate = contentChild<TemplateRef<DataViewTemplateContext<T>>>('footer');
  protected readonly emptyTemplate = contentChild('empty', { read: TemplateRef });
  protected readonly loadingIconTemplate = contentChild('loadingIcon', { read: TemplateRef });
  protected readonly paginatorStartTemplate = contentChild<TemplateRef<PaginatorTemplateContext>>('paginatorStart');
  protected readonly paginatorEndTemplate = contentChild<TemplateRef<PaginatorTemplateContext>>('paginatorEnd');
  protected readonly paginatorDropdownItemTemplate = contentChild<TemplateRef<PaginatorDropdownOptionContext>>('paginatorDropdownItem');

  protected readonly filterText = signal('');

  private readonly filterFields = computed(() => {
    const fields = this.filterBy();
    const list = typeof fields === 'string' ? fields.split(',') : (fields ?? []);
    return list.map((field) => field.trim()).filter((field) => field.length > 0);
  });

  protected readonly showSearch = computed(() => !!this.filterPredicate() || this.filterFields().length > 0);

  protected readonly filteredItems = computed(() => {
    const query = this.filterText().trim();
    if (this.lazy() || !query) {
      return this.value();
    }
    const predicate = this.filterPredicate();
    if (predicate) {
      return this.value().filter((item) => predicate(item, query));
    }
    const fields = this.filterFields();
    if (!fields.length) {
      return this.value();
    }
    const locale = this.filterLocale() ?? undefined;
    const needle = query.toLocaleLowerCase(locale);
    return this.value().filter((item) =>
      fields.some((field) => {
        const fieldValue = readField(item, field);
        return fieldValue !== null && fieldValue !== undefined && String(fieldValue).toLocaleLowerCase(locale).includes(needle);
      }),
    );
  });

  protected readonly sortedItems = computed(() => {
    const items = this.filteredItems();
    if (this.lazy()) {
      return items;
    }
    const comparator = this.sortComparator();
    if (comparator) {
      return [...items].sort(comparator);
    }
    const field = this.sortField();
    if (!field) {
      return items;
    }
    const order = this.sortOrder();
    return [...items].sort((left, right) => {
      const a = readField(left, field);
      const b = readField(right, field);
      const aMissing = a === null || a === undefined;
      const bMissing = b === null || b === undefined;
      if (aMissing || bMissing) {
        return aMissing === bMissing ? 0 : aMissing ? 1 : -1;
      }
      return order * compareFieldValues(a, b);
    });
  });

  protected readonly pagedItems = computed(() => {
    if (this.lazy() || !this.paginator()) {
      return this.sortedItems();
    }
    const first = this.first();
    return this.sortedItems().slice(first, first + this.pageSize());
  });

  protected readonly effectiveTotalRecords = computed(() => (this.lazy() ? this.totalRecords() : this.sortedItems().length));

  protected readonly showPaginator = computed(() => {
    const total = this.effectiveTotalRecords();
    return this.paginator() && total > 0 && (this.alwaysShowPaginator() || total > Math.min(this.rows(), this.pageSize()));
  });

  /** The page template for the current layout, if any; when there is no `#item`, the other layout's page template is used. */
  protected readonly pageTemplate = computed(() => {
    const own = this.layout() === 'grid' ? this.gridTemplate() : this.listTemplate();
    const other = this.layout() === 'grid' ? this.listTemplate() : this.gridTemplate();
    return own ?? (this.itemTemplate() ? null : (other ?? null));
  });

  protected readonly pageContext = computed<DataViewPageTemplateContext<T>>(() => ({ $implicit: this.pagedItems() }));

  protected readonly changeLayout = (layout: DataViewLayout): void => this.layout.set(layout);

  protected readonly templateContext = computed<DataViewTemplateContext<T>>(() => ({
    $implicit: this.value(),
    layout: this.layout(),
    changeLayout: this.changeLayout,
  }));

  protected readonly containerClass = computed(() =>
    this.layout() === 'grid'
      ? mergeClasses('grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3', this.gridClass(), this.class())
      : mergeClasses('flex flex-col divide-y divide-surface-200 dark:divide-surface-700', this.class()),
  );

  /** Wrapper of a `#list`/`#grid` page template: only the consumer's classes, since the template owns its layout. */
  protected readonly pageWrapperClass = computed(() => mergeClasses(this.layout() === 'grid' ? this.gridClass() : '', this.class()));

  constructor() {
    let sortInitialized = false;
    effect(() => {
      const sortField = this.sortField();
      const sortOrder = this.sortOrder();
      if (!sortInitialized) {
        sortInitialized = true;
        return;
      }
      untracked(() => this.sortChange.emit({ sortField, sortOrder }));
    });

    let lazyInitialized = false;
    let lastQueryKey = '';
    effect(() => {
      const first = this.first();
      const rows = this.pageSize();
      const sortField = this.sortField();
      const sortOrder = this.sortOrder();
      const filter = this.filterText().trim();
      if (!this.lazy()) {
        return;
      }
      const queryKey = JSON.stringify([sortField, sortOrder, filter]);
      if (!lazyInitialized) {
        lazyInitialized = true;
        lastQueryKey = queryKey;
        if (untracked(this.lazyLoadOnInit)) {
          untracked(() => this.lazyLoad.emit({ first, rows, sortField, sortOrder, filter }));
        }
        return;
      }
      if (queryKey !== lastQueryKey) {
        lastQueryKey = queryKey;
        if (first !== 0) {
          // Back to the first page; the rerun this write causes emits the single event for this change.
          untracked(() => this.first.set(0));
          return;
        }
      }
      untracked(() => this.lazyLoad.emit({ first, rows, sortField, sortOrder, filter }));
    });
  }

  protected onSearch(text: string): void {
    this.filterText.set(text);
    this.first.set(0);
  }

  protected paginatorHostClass(position: 'top' | 'bottom'): string {
    return mergeClasses(position === 'top' ? 'mb-4 block' : 'mt-4 block', this.paginatorClass());
  }

  protected paginatorLabel(position: 'top' | 'bottom'): string {
    if (this.paginatorPosition() !== 'both') {
      return this.paginatorAriaLabel();
    }
    return position === 'top' ? this.topPaginatorAriaLabel() : this.bottomPaginatorAriaLabel();
  }

  protected trackByFn(item: T, index: number): unknown {
    return this.trackBy()(item, index);
  }
}
