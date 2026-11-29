# Delta: Menus and Navigation

**Capability:** `menus-and-navigation`

## ADDED Requirements

### REQ NAV-026: Paginator page links visibility and live report

With `showPageLinks` false, `med-paginator` SHALL NOT render page-number buttons, SHALL keep First, Previous, Next and Last (when enabled), the summary, the jump-to-page controls and the page-size select, and the roving toolbar SHALL contain only the remaining navigation buttons. `showPageLinks` SHALL default to true. The summary SHALL be a polite live region (`aria-live="polite"`) so a page change is announced.

#### Scenario NAV-026.S1: Report-only paginator

- **Given** 120 records, 10 rows, `showPageLinks` false and `currentPageReportTemplate` "{first} - {last} of {totalRecords}"
- **When** the user activates Next
- **Then** no page-number button is rendered
- **And** the summary reads "11 - 20 of 120"
- **And** ArrowRight from Previous moves focus to Next

#### Scenario NAV-026.S2: Report announced politely

- **Given** a paginator with the default summary
- **When** it renders
- **Then** the summary element has `aria-live="polite"`

### REQ NAV-027: Paginator start and end templates

`med-paginator` SHALL render a projected `<ng-template #start>` before its controls and `<ng-template #end>` after them, passing the current state `{ first, rows, page, pageCount }` as the template's implicit context and updating it on every page or page-size change. Without these templates nothing extra SHALL render.

#### Scenario NAV-027.S1: Template receives current state

- **Given** a paginator with 50 records, 10 rows and a `#start` template showing `page + 1` of `pageCount`
- **When** the user moves to page 3
- **Then** the start template shows "3 of 5"

### REQ NAV-028: Paginator navigation icons

`med-paginator` SHALL expose `firstPageIcon`, `previousPageIcon`, `nextPageIcon` and `lastPageIcon` inputs naming the icon rendered through the shared icon wrapper in each navigation button, defaulting to the current chevron icons; the buttons' accessible labels SHALL be unchanged.

#### Scenario NAV-028.S1: Custom next icon

- **Given** `nextPageIcon` set to "arrow-right"
- **When** the paginator renders
- **Then** the Next button renders the "arrow-right" icon
- **And** its accessible name is still "Next page"

### REQ NAV-029: Paginator jump-to-page dropdown

With `showJumpToPageDropdown`, `med-paginator` SHALL render a `med-select` with one option per page (1-based labels), labelled by `jumpToPageLabel`, whose value follows the current page and whose change navigates to the chosen page and emits `pageChange`. It SHALL default to false and SHALL be independent of `showJumpToPageInput`.

#### Scenario NAV-029.S1: Choose a page from the dropdown

- **Given** 12 records, 1 row and `showJumpToPageDropdown`
- **When** the user selects page 7
- **Then** `first` becomes 6 and `pageChange` is emitted with page 6

### REQ NAV-030: Paginator show-all page size

`rowsPerPageOptions` SHALL accept, besides numbers, an entry `{ showAll: label }` rendered as an option with that label. The page-size control SHALL be a `med-select` labelled by `rowsPerPageLabel`. Choosing the show-all entry SHALL set `rows` to `totalRecords`, reset `first` to 0 and emit `pageChange`, and the option SHALL stay selected while `rows` equals `totalRecords`.

#### Scenario NAV-030.S1: Show all records

- **Given** 97 records with options `[10, 20, { showAll: 'All' }]`
- **When** the user chooses "All"
- **Then** `rows` becomes 97, `first` becomes 0 and there is one page

### REQ NAV-031: Paginator locale number formatting

With `locale` set, `med-paginator` SHALL format page-button numbers and every number in the summary with `Intl.NumberFormat` for that locale; without it, numbers SHALL render exactly as today.

#### Scenario NAV-031.S1: Grouped numbers in the report

- **Given** 12500 records, 10 rows, `locale` "de-DE" and the default summary
- **When** the paginator is on its last page
- **Then** the summary reads "Showing 12.491-12.500 of 12.500"

### REQ NAV-032: Paginator documentation page

The Paginator documentation page SHALL declare an ordered `EXAMPLES` list feeding its "On this page" index, with entries Basic, Rows per page, First/last and jump to page, Page links, Current page report, Template, Icons, Images, Localization and Accessibility, each with an `example-` id resolving to a section that holds English prose, a live demo and a code block of that demo's template. A demo SHALL NOT use an input, output or template the component does not implement.

#### Scenario NAV-032.S1: Every example section is reachable

- **Given** the Paginator documentation page
- **When** the user follows each "On this page" link
- **Then** the matching section shows prose, a working demo and a code block
- **And** the page logs no console or hydration errors

### REQ NAV-033: Paginator dropdown customization

The page-size and jump-to-page dropdowns of `med-paginator` SHALL forward `dropdownScrollHeight`, a pixel length such as `'160px'` as `med-select` accepts, as the panel's largest list height, `appendTo` (default `'body'`) as the panel's attachment target and `dropdownIcon` (default `'chevron-down'`) as the trigger icon. A projected `<ng-template #rowsPerPageOption let-option>` SHALL render each page-size option and the selected value, and `<ng-template #jumpToPageOption let-option>` each page option, receiving `{ label, value }`; without them the default labels SHALL render.

#### Scenario NAV-033.S1: Custom page-size option template

- **Given** options `[10, 20]` and a `#rowsPerPageOption` template rendering "{value} per page"
- **When** the user opens the page-size dropdown
- **Then** the options read "10 per page" and "20 per page"
- **And** choosing "20 per page" sets `rows` to 20

#### Scenario NAV-033.S2: Dropdown icon and scroll height

- **Given** `dropdownIcon` "chevron-up-down" and `dropdownScrollHeight` "160px" and more options than fit in 160px
- **When** the paginator renders with page-size options
- **Then** the page-size trigger shows the "chevron-up-down" icon
- **And** its open panel's option list is 160px tall
