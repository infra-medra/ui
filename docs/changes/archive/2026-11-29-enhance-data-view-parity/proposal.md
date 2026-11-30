# Proposal: enhance-data-view-parity

## Why

Developers reading `/docs/components/data-view` see three unindexed demos with no `EXAMPLES` list, no "On this page" index and no E2E coverage, and several common DataView scenarios cannot be built. `DataViewComponent` cannot sort by a field name, filter by field names, place or configure its paginator beyond page size, give the grid its own classes, render a page with layout-specific markup (needed for list versus grid skeletons), swap its loading icon, or let header content switch the layout. In lazy mode its search box changes nothing on the server, because `lazyLoad` only carries the page. Closing these gaps brings the component and its page to the same coverage as the other parity-reviewed components.

## What Changes

- `sortField` (a property name of the item) and `sortOrder` (`1` ascending, `-1` descending), both two-way, sort the items; `sortChange` emits `{ sortField, sortOrder }` when either changes. `sortComparator` keeps priority when set.
- `filterBy` (property names) with `filterLocale` adds the search box and keeps items whose listed fields contain the query, ignoring case. `filterPredicate` keeps priority when set.
- Paginator forwarding: `paginatorPosition` (`'bottom'` default, `'top'`, `'both'`), `paginatorClass`, `alwaysShowPaginator`, `pageLinks`, `showPageLinks`, `showFirstLastIcon`, `showJumpToPageDropdown`, `showCurrentPageReport`, `currentPageReportTemplate`, `paginatorDropdownAppendTo`, `paginatorDropdownScrollHeight`, accessible names (`paginatorAriaLabel`, and `topPaginatorAriaLabel`/`bottomPaginatorAriaLabel` for `'both'`, so the two navigation landmarks are distinguishable), the paginator's strings (`paginatorPreviousLabel`, `paginatorNextLabel`, `paginatorFirstPageLabel`, `paginatorLastPageLabel`, `paginatorPageLabel`, `paginatorRowsPerPageLabel`, `paginatorJumpToPageLabel`, `paginatorSummaryLabelTemplate`), the `{ showAll }` entry in `rowsPerPageOptions` (with `alwaysShowPaginator` false, a page size larger than `rows` keeps the paginator so the user can return to paged view), and the templates `#paginatorStart`, `#paginatorEnd` and `#paginatorDropdownItem`.
- `layout` becomes two-way (`layoutChange`); `#header` and `#footer` receive the current `layout` and a `changeLayout(layout)` callback, so a switcher placed in the header drives it.
- `gridClass` adds classes to the grid container only.
- `<ng-template #list let-items>` and `<ng-template #grid let-items>` render the whole current page for their layout, inside a wrapper that carries `class` and, in grid layout, `gridClass`. `#item` stays supported but is no longer required: at least one of `#item`, `#list` and `#grid` is needed.
- `<ng-template #loadingIcon>` replaces the loading icon.
- In lazy mode, `lazyLoad` also emits when the sort or the search text changes, and carries `{ first, rows, sortField, sortOrder, filter }`.
- The docs page gains `EXAMPLES` with Basic, Pagination, Sorting, Layout, Loading, Templates, Filter, Lazy and Accessibility sections, each with English prose, a live demo and a code block.

## Scope

### In scope

- `DataViewComponent` changes above, with Jest tests first, TSDoc (the "no `list`/`grid` templates", "`sortComparator`, not a `sortField`" and "jump-to-page deliberately NOT added" notes are rewritten), exported event and context types in `public-api.ts`, and `.changeset/data-view-parity.md` (`minor`, `@medra.dev/ui`).
- `data-view.page.ts`, its `demos/data-view-*.demo.{ts,html}` and `content/docs/data-view-*.txt`, rewritten to the `EXAMPLES` pattern, with the existing demos re-homed under `example-*` IDs.
- `e2e/site/data-view-docs.spec.ts` covering every section, TOC links, interactions and zero console/hydration errors.

### Out of scope

- `listicon` and `gridicon` templates — they style PrimeNG's former built-in layout switcher, which MedraUi does not have; the Layout example builds its switcher with `med-select-button` and the docs say so.
- A built-in sort or layout switcher UI — DataView stays a primitive driven by consumer UI, as documented today.
- Nested property paths in `sortField`/`filterBy` (such as `'category.name'`) — plain property names only; `sortComparator`/`filterPredicate` cover the rest.
- Changing the paginator's own `showFirstLastIcon` default (`false`) — DataView forwards it unchanged so existing screens keep their look.
- Pass Through, Styled/Unstyled and design-token (`dt`) inputs — not applicable by nature.

## Track

**Track:** full
**Rationale:** Adds public inputs, outputs, content templates and event types to `DataViewComponent` in `@medra.dev/ui`, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** UI-only rendering, sorting and filtering of consumer-provided data in memory; no authentication, sensitive data, new external input beyond the existing search box, secrets, infrastructure or dependency change.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `data-display` | modified | DAT-011, DAT-012, DAT-070, DAT-071, DAT-072, DAT-073, DAT-074 |

## Impact

- **Code:** `projects/medra/ui/src/lib/data-view/**`, `projects/medra/ui/src/public-api.ts`, `.changeset/data-view-parity.md`, `projects/site/src/app/pages/docs/components/data-view.page.ts`, `demos/data-view-*`, `content/docs/data-view-*.txt`, `projects/site/src/app/app.config.ts` (icon registration if a demo needs one), `e2e/site/data-view-docs.spec.ts`.
- **Interfaces:** New `DataViewComponent` inputs (`sortField`, `sortOrder`, `filterBy`, `filterLocale`, `gridClass`, the paginator forwarding and label inputs), `layout` widened to a model, new outputs `sortChange` and `layoutChange`, a widened `lazyLoad` payload (`DataViewLazyLoadEvent`, a superset of today's `{ first, rows }`), widened `rowsPerPageOptions` type, new templates `#list`, `#grid`, `#loadingIcon`, `#paginatorStart`, `#paginatorEnd`, `#paginatorDropdownItem`, and a widened `#header`/`#footer` context; `#item` becomes optional.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
