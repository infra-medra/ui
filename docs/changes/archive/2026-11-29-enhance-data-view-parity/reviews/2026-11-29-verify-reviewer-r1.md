# Review: enhance-data-view-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 5
**Reviewer:** reviewer agent
**Date:** 2026-11-29

## Summary

All seven touched requirements are implemented, and the tagged tests cover all 16 scenarios. The suite is green and TDD evidence is complete. The risky parts are correct: the lazy effect emits once per sort or search change (it resets `first`, returns, and emits on the rerun), the init path honours `lazyLoadOnInit`, `sortChange` skips the first run, `filterBy` string parsing trims and drops empty entries, and the paginator templates reach `med-paginator` through `@if`-wrapped `#start`/`#end`/`#rowsPerPageOption` (the DAT-072.S2 test proves `#start`). Widening the old exact `{ first, rows }` assertions to `expect.objectContaining` is acceptable: the proposal approves the payload as a superset, no key was dropped, and the tagged DAT-012.S1 test is unchanged. The new default fields are still asserted nowhere, though (F-02). The most important finding is F-01: `#list`/`#grid` page templates silently drop `class` and `gridClass`, and the Layout demo passes a `gridClass` that has no effect.

## Findings

### F-01 [minor] Page templates ignore `class`/`gridClass`; the Layout demo passes an inert `gridClass`

**Where:** `projects/medra/ui/src/lib/data-view/data-view.component.ts:138-140`, `projects/site/src/app/pages/docs/components/demos/data-view-layout.demo.html:1` · DAT-011, DAT-073
**Problem:** When `pageTemplate()` resolves, the page is rendered with a bare `ngTemplateOutlet` and no `containerClass()` wrapper, so the consumer `class` and `gridClass` are not applied (they are applied only in the `#item` path at line 145 and in the empty state at line 142). DAT-011 says the items render "using grid classes (plus `gridClass`) when `layout` is `grid`". `data-view-layout.txt` hints at the limitation ("without them, `#item` is used in both layouts and `gridClass` adds classes to the grid container"), but the Layout demo still sets `gridClass="lg:grid-cols-3"` while using `#grid`. That class never renders, so the example teaches an input that does nothing there. DAT-073 forbids demos from using unimplemented API, and this is the next thing to it.
**Fix:** Remove `gridClass` from `data-view-layout.demo.html`, or move it to the `#item` path of a demo where it takes effect. State in the `gridClass` and `class` TSDoc that `#list`/`#grid` page templates own their container and receive neither class. If the spec author wants the literal DAT-011 wording to hold, wrap the page template in `containerClass()` instead.

### F-02 [minor] The default `lazyLoad` payload (`sortField: null`, `sortOrder: 1`, `filter: ''`) is asserted nowhere

**Where:** `projects/medra/ui/src/lib/data-view/data-view.component.spec.ts:293`, `:314`, `:356` · DAT-074, DAT-012
**Problem:** The three existing lazy tests were widened from exact `{ first: 0, rows: 10 }` to `expect.objectContaining({ first, rows })`. The widening itself is legitimate, because the payload is an approved superset and no key was dropped. But the full new payload is known, and DAT-074 sets explicit defaults: `sortField` "`null` when unset" and `filter` "`''` when empty". With the widened matchers, no test checks those defaults. DAT-012.S2 asserts an exact object only for a populated sort and filter, and DAT-074.S1 also uses `objectContaining`. A regression that left `sortField` `undefined` or sent an untrimmed filter on init would pass.
**Fix:** In `emits lazyLoad on init by default`, assert the exact object `{ first: 0, rows: 10, sortField: null, sortOrder: 1, filter: '' }`. Keep `objectContaining` only where the other fields are irrelevant.

### F-03 [minor] Most DAT-072 forwarding clauses have no test

**Where:** `projects/medra/ui/src/lib/data-view/data-view.component.spec.ts:573-628` · DAT-072
**Problem:** The S1 to S3 tests cover `'both'`, the top and bottom labels, `showJumpToPageDropdown`, `showFirstLastIcon`, `pageLinks`, `showCurrentPageReport`, `#paginatorStart` and `alwaysShowPaginator`. A grep of the spec finds no test for these requirement clauses: `paginatorPosition` `'top'`, `paginatorClass`, `showPageLinks`, `currentPageReportTemplate`, `paginatorDropdownAppendTo`, `paginatorDropdownScrollHeight`, the default `paginatorAriaLabel` "Pagination", the `{ showAll }` entry, `#paginatorEnd` and `#paginatorDropdownItem`. The `@if`-wrapped forwarding of the last two is the same mechanism as `#start`, but nothing verifies it. A wrong ref name (for example `#rowsPerPageOption` versus the paginator's query name) would go unnoticed.
**Fix:** Add one or two Jest cases. Use `paginatorPosition="top"` with `paginatorClass`, and assert the order, the class and the "Pagination" label. Project `#paginatorEnd` and `#paginatorDropdownItem` with `[rowsPerPageOptions]`, and assert both contents render with the paginator's context. Optionally assert a `currentPageReportTemplate` string.

### F-04 [minor] With `alwaysShowPaginator` false, choosing the `{ showAll }` page size removes the paginator for good

**Where:** `projects/medra/ui/src/lib/data-view/data-view.component.ts:359-362` · DAT-072
**Problem:** `showPaginator` is `total > 0 && (alwaysShowPaginator || total > pageSize())`. The paginator's `{ showAll }` option sets `rows` to `totalRecords` (`paginator.component.ts:87`), and `pageSize` follows that value. So once the user picks "All", `total > pageSize` is false, the paginator unmounts, and its page-size select goes with it. The user has no control left to return to paged view. This matches the DAT-072 wording ("hides the paginator when everything fits on one page"), so it is not a violation. It is still a trap that the new pairing of the two options creates.
**Fix:** Keep the paginator visible while `pageSize()` exceeds `rows()` and `rowsPerPageOptions` holds a `showAll` entry, or compare against `rows()` instead of `pageSize()`. Otherwise, document the interaction in the `alwaysShowPaginator` TSDoc.

### F-05 [minor] Newly exposed paginator strings cannot be overridden through DataView

**Where:** `projects/medra/ui/src/lib/data-view/data-view.component.ts:170-187`; `plan.md` Constitution Check row VIII · Article VIII, DAT-072
**Problem:** This change lets DataView show the paginator's First/Last page buttons and the Go to page dropdown. Their strings ("First page", "Last page", "Go to page", plus the existing "Previous page", "Next page", "Rows per page", "Page" and the summary) are inputs on `med-paginator` (`paginator.component.ts:341-349`). DataView does not forward them, so a DataView consumer cannot localize them. The plan's Article VIII row lists only the three new `aria-label` inputs. The strings are overridable at the paginator level, and some of the gap predates this change, so this is not rated as a constitution failure.
**Fix:** Forward the paginator label inputs (for example `paginatorPreviousLabel`, `paginatorNextLabel`, `paginatorFirstPageLabel`, `paginatorLastPageLabel`, `paginatorJumpToPageLabel`, `paginatorRowsPerPageLabel`, `paginatorPageLabel`, `paginatorSummaryLabelTemplate`). Alternatively, record the gap in the plan's Article VIII row and open a follow-up backlog item.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `DAT-070` | `data-view.component.spec.ts:508` (S1), `:516` (S2), `:531` (S3); `sortedItems` at `data-view.component.ts:323-347`; `sortChange` effect at `:388-397` | met |
| `DAT-071` | `data-view.component.spec.ts:541` (S1), `:560` (S2); `filterFields`/`filteredItems` at `data-view.component.ts:292-321`; `onSearch` resets `first` | met |
| `DAT-072` | `data-view.component.spec.ts:573` (S1), `:595` (S2), `:622` (S3); paginator template at `data-view.component.ts:170-204` (see F-03, F-04) | met |
| `DAT-073` | `e2e/site/data-view-docs.spec.ts:16` (DAT-073.S1, passing per the implementer); `data-view.page.ts` `EXAMPLES` with nine `example-` ids; Layout demo uses a labelled `med-select-button` in `#header` (see F-01) | met |
| `DAT-074` | `data-view.component.spec.ts:630` (S1); `DataViewLazyLoadEvent` in `data-view.types.ts:17-24`; lazy effect at `data-view.component.ts:399-428` (see F-02) | met |
| `DAT-011` | `data-view.component.spec.ts:141` (S1), `:423` (S2), `:437` (S3); `layout` model, `changeLayout`, `pageTemplate` at `data-view.component.ts:210`, `:364-379` (see F-01) | met |
| `DAT-012` | `data-view.component.spec.ts:296` (S1), `:465` (S2), `:494` (S3); `#loadingIcon` at `data-view.component.ts:131-135`; lazy bypass in `filteredItems`/`sortedItems`/`pagedItems` | met |
