# Delta: Data Display

**Capability:** `data-display`

## ADDED Requirements

### REQ DAT-070: Data view sort field and order

`med-data-view` SHALL sort the items by the `sortField` property when it is set and `sortComparator` is null: ascending for `sortOrder` `1` (default) and descending for `-1`, comparing strings with `localeCompare`, numbers and dates numerically, and placing `null`/`undefined` values last, without mutating `value`, before pagination. `sortField` and `sortOrder` SHALL be two-way, and `sortChange` SHALL emit `{ sortField, sortOrder }` when either input changes after the first render. When `sortComparator` is set it SHALL take priority over `sortField`.

#### Scenario DAT-070.S1: Descending by field

- **Given** items with titles "Bean stew", "Apple pie" and "Corn soup", `sortField` `'title'` and `sortOrder` `-1`
- **When** it renders
- **Then** the items render as "Corn soup", "Bean stew", "Apple pie"
- **And** `value` keeps its original order

#### Scenario DAT-070.S2: Sort change event

- **Given** a data view sorted by `'title'` ascending
- **When** the consumer sets `sortOrder` to `-1`
- **Then** `sortChange` emits `{ sortField: 'title', sortOrder: -1 }`

#### Scenario DAT-070.S3: Comparator priority

- **Given** a data view with both a `sortComparator` and a `sortField`
- **When** it renders
- **Then** the items follow the comparator

### REQ DAT-071: Data view field filter

When `filterBy` lists one or more property names and `filterPredicate` is null, `med-data-view` SHALL show the search box and keep only the items where at least one listed property, converted to text, contains the trimmed query, comparing in lower case with `filterLocale` (`toLocaleLowerCase`; the runtime default locale when unset). An empty query SHALL keep every item. Filtering SHALL apply before sorting and pagination, and SHALL reset `first` to 0 when the query changes. When `filterPredicate` is set it SHALL take priority over `filterBy`.

#### Scenario DAT-071.S1: Match on any listed field

- **Given** items `{ title: 'Corn soup', cuisine: 'Mexican' }` and `{ title: 'Apple pie', cuisine: 'American' }` with `filterBy` `['title', 'cuisine']`
- **When** the user types "MEX" in the search box
- **Then** only "Corn soup" renders

#### Scenario DAT-071.S2: Locale-aware case folding

- **Given** an item with the title "İzmir köfte", `filterBy` `['title']` and `filterLocale` `'tr'`
- **When** the user types "İZMİR"
- **Then** the item renders

### REQ DAT-072: Data view paginator options

With `paginator`, `med-data-view` SHALL render its paginator below the items for `paginatorPosition` `'bottom'` (default), above them for `'top'`, and in both places for `'both'`, sharing one `first`/`rows` state. It SHALL forward `paginatorClass` as the paginator's `class`, `alwaysShowPaginator` (default `true`; `false` hides the paginator only when every item fits on one page both at `rows` and at the page size in effect, so choosing a larger page size such as a `{ showAll }` entry keeps the paginator), `pageLinks` (default 5), `showPageLinks`, `showFirstLastIcon`, `showJumpToPageDropdown`, `showCurrentPageReport` (default `true`) as the page report's visibility, `currentPageReportTemplate`, `paginatorDropdownAppendTo` and `paginatorDropdownScrollHeight` to the paginator, and SHALL label the paginator with `paginatorAriaLabel` (default "Pagination"), or, with `'both'`, the top one with `topPaginatorAriaLabel` (default "Pagination, top") and the bottom one with `bottomPaginatorAriaLabel` (default "Pagination, bottom"). It SHALL render projected `#paginatorStart`, `#paginatorEnd` and `#paginatorDropdownItem` templates as the paginator's start, end and page-size option templates, with the paginator's context. It SHALL forward `paginatorPreviousLabel`, `paginatorNextLabel`, `paginatorFirstPageLabel`, `paginatorLastPageLabel`, `paginatorPageLabel`, `paginatorRowsPerPageLabel`, `paginatorJumpToPageLabel` and `paginatorSummaryLabelTemplate` as the paginator's `previousLabel`, `nextLabel`, `firstPageLabel`, `lastPageLabel`, `pageLabel`, `rowsPerPageLabel`, `jumpToPageLabel` and `summaryLabelTemplate`, keeping the paginator's English defaults when unset.

#### Scenario DAT-072.S1: Paginator on both sides

- **Given** a data view with 12 items, `rows` 5 and `paginatorPosition` `'both'`
- **When** the user clicks Next page on the top paginator
- **Then** the items of page 2 render
- **And** both paginators mark page 2 as current
- **And** the top paginator is labelled "Pagination, top" and the bottom one "Pagination, bottom"

#### Scenario DAT-072.S2: Forwarded paginator controls

- **Given** a data view with `showJumpToPageDropdown`, `showFirstLastIcon`, `showCurrentPageReport` false, `pageLinks` 3 and a `#paginatorStart` template
- **When** it renders
- **Then** the paginator shows a Go to page dropdown, First and Last page buttons, 3 page links and the start template content
- **And** it shows no page report

#### Scenario DAT-072.S3: Single page hidden

- **Given** a data view with 3 items, `rows` 5 and `alwaysShowPaginator` false
- **When** it renders
- **Then** no paginator renders

#### Scenario DAT-072.S4: Show all keeps the paginator

- **Given** a data view with 12 items, `rows` 5, `alwaysShowPaginator` false and `rowsPerPageOptions` `[5, { showAll: 'All' }]`
- **When** the user chooses "All" in the page-size dropdown
- **Then** all 12 items render
- **And** the paginator still renders, so the user can choose 5 again

#### Scenario DAT-072.S5: Overridable paginator strings

- **Given** a data view with `showFirstLastIcon`, `showJumpToPageDropdown`, `rowsPerPageOptions` and every `paginator*Label` input and `paginatorSummaryLabelTemplate` set
- **When** it renders
- **Then** the paginator's previous, next, first, last, page, rows-per-page and go-to-page controls carry those labels
- **And** the page summary uses `paginatorSummaryLabelTemplate`

#### Scenario DAT-072.S6: Single top paginator with class and templates

- **Given** a data view with `paginatorPosition` `'top'`, `paginatorClass`, `currentPageReportTemplate`, `rowsPerPageOptions`, a `#paginatorEnd` template and a `#paginatorDropdownItem` template
- **When** it renders
- **Then** one paginator renders above the items, labelled "Pagination" and carrying the `paginatorClass` classes
- **And** it shows the report from `currentPageReportTemplate`, the end template content, and the page-size dropdown through the `#paginatorDropdownItem` template

### REQ DAT-073: Data view documentation page

The DataView documentation page SHALL declare an ordered `EXAMPLES` list feeding its "On this page" index, with entries Basic, Pagination, Sorting, Layout, Loading, Templates, Filter, Lazy and Accessibility, each with an `example-` id resolving to a section that holds English prose, a live demo and a code block of that demo's template. The Layout example SHALL switch layouts with a labelled `med-select-button` placed in the `#header` template. A demo SHALL NOT use an input, output or template the component does not implement.

#### Scenario DAT-073.S1: Every example section is reachable

- **Given** the DataView documentation page
- **When** the user follows each "On this page" link
- **Then** the matching section shows prose, a working demo and a code block
- **And** the page logs no console or hydration errors

### REQ DAT-074: Data view lazy load event

The `lazyLoad` payload SHALL be a `DataViewLazyLoadEvent` with `first`, `rows`, `sortField` (`null` when unset), `sortOrder` and `filter` (the trimmed search text, `''` when empty). Changing the sort or the search text in lazy mode SHALL reset `first` to 0 and emit a single event for that change.

#### Scenario DAT-074.S1: One event per sort change

- **Given** a lazy data view on its third page
- **When** the consumer sets `sortField` to `'minutes'`
- **Then** `lazyLoad` emits exactly once, with `first` 0 and `sortField` `'minutes'`

#### Scenario DAT-074.S2: Default payload on init

- **Given** a lazy data view with only `lazy` and `totalRecords` set
- **When** it initializes
- **Then** `lazyLoad` emits exactly `{ first: 0, rows: 10, sortField: null, sortOrder: 1, filter: '' }`

## MODIFIED Requirements

### REQ DAT-011: Data view

`med-data-view` SHALL render the items of `value` in order, using grid classes (plus `gridClass`) when `layout` is `grid` and list classes otherwise, and the empty label (customizable, or a `#empty` template) when empty. Each item SHALL render through `#item`; when a `#list` (list layout) or `#grid` (grid layout) template is projected, it SHALL render the whole current page instead, receiving the page items as `$implicit`, inside a wrapper that carries `class` and, in grid layout, `gridClass`, without the built-in list or grid classes. A `sortComparator` SHALL reorder items without mutating the source and SHALL apply before pagination; a null comparator SHALL keep the given order. `#header` and `#footer` templates SHALL be rendered around the list, bound to `value` and receiving the current `layout` and a `changeLayout(layout)` callback. `layout` SHALL be two-way: `changeLayout` SHALL update it and emit `layoutChange`. A search box SHALL appear only when `filterPredicate` or `filterBy` is set and SHALL narrow the items as the user types.

#### Scenario DAT-011.S1: Sort before page

- **Given** a data view with a comparator and paginator on page 2
- **When** it renders
- **Then** page 2 reflects the sorted order

#### Scenario DAT-011.S2: Layout-specific page template

- **Given** a data view in grid layout with a `#grid` template and an `#item` template, and a paginator of 2 rows
- **When** it renders
- **Then** the `#grid` template renders once with the 2 items of the first page
- **And** the `#item` template does not render

#### Scenario DAT-011.S3: Header switches the layout

- **Given** a data view in list layout whose `#header` calls `changeLayout('grid')` on a button click
- **When** the user clicks that button
- **Then** the items render with grid classes and the `gridClass` classes
- **And** `layoutChange` emits `'grid'`

#### Scenario DAT-011.S4: Page template wrapper classes

- **Given** a data view in grid layout with a `#grid` template, `class` `'gap-2'` and `gridClass` `'p-4'`
- **When** it renders
- **Then** the `#grid` template renders inside an element carrying `gap-2` and `p-4`
- **And** that element carries none of the built-in grid classes

### REQ DAT-012: Data view paging, loading and lazy mode

With `paginator`, the data view SHALL show only `rows` items per page with an embedded paginator (`rowsPerPageOptions` forwarded, including a `{ showAll }` entry, `first` two-way, `pageChange` emitted) and SHALL hide the paginator for an empty dataset. With `loading` it SHALL replace the list with a loading row, whose icon a `#loadingIcon` template SHALL replace when projected. With `lazy` it SHALL NOT sort, filter or slice `value` on the client, SHALL use `totalRecords` for the paginator, SHALL emit `lazyLoad` with `{ first, rows, sortField, sortOrder, filter }` on init (unless `lazyLoadOnInit` is false) and whenever the page, page size, sort or search text changes, and SHALL NOT emit when not lazy.

#### Scenario DAT-012.S1: Lazy init skipped

- **Given** a lazy data view with `lazyLoadOnInit` false
- **When** it initializes
- **Then** no `lazyLoad` event is emitted

#### Scenario DAT-012.S2: Lazy search reaches the server

- **Given** a lazy data view with `filterBy` set, `sortField` `'title'` and `sortOrder` `-1`, on its second page
- **When** the user types "soup" in the search box
- **Then** `lazyLoad` emits `{ first: 0, rows, sortField: 'title', sortOrder: -1, filter: 'soup' }`
- **And** `value` is rendered as given, without client-side filtering

#### Scenario DAT-012.S3: Custom loading icon

- **Given** a loading data view with a `#loadingIcon` template
- **When** it renders
- **Then** the template content replaces the default spinning icon
- **And** the loading label is still shown
