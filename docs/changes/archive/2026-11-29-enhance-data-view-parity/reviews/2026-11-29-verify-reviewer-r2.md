# Review: enhance-data-view-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-11-29

## Summary

All five r1 findings (F-01 to F-05) are fixed against the re-approved deltas, and all seven requirements are met. The 21 tagged scenarios are covered, the suite is green, and T008 red and T009 green evidence is present. The edit to the T001-locked spec tightens the tests. Its only changed assertion moves from `objectContaining` to the exact default payload, and the other changes are added cases, so nothing was weakened. The one remaining finding is minor: the class TSDoc still lists the forwarded paginator inputs without the eight new label inputs, and it does not describe the page-template wrapper.

### r1 follow-up

- **F-01 fixed.** `#list`/`#grid` output renders in `<div [class]="pageWrapperClass()">` (`data-view.component.ts:141`). `pageWrapperClass` merges `gridClass` (grid only) and `class`, with no built-in classes (`:413`). The `gridClass` TSDoc states this (`:220`). The Layout demo no longer passes `gridClass` (`data-view-layout.demo.html:1`), and `data-view-layout.txt` describes the wrapper. DAT-011.S4 (`spec.ts:463`) asserts that the direct parent is a `DIV` carrying `gap-2` and `p-4` and none of `grid`, `grid-cols-1`, `sm:grid-cols-2` or `lg:grid-cols-3`. The built-in `gap-4` is not asserted, but `mergeClasses` would drop it in favour of `gap-2` anyway.
- **F-02 fixed.** `emits lazyLoad on init by default` (`spec.ts:293`) now asserts the exact `{ first: 0, rows: 10, sortField: null, sortOrder: 1, filter: '' }`. DAT-074.S2 (`spec.ts:743`) sets only `lazy` and `totalRecords`, then asserts one call with that exact payload.
- **F-03 fixed.** DAT-072.S6 (`spec.ts:691`) covers `'top'`: exactly one paginator, placed before the first item, with `pager-extra`, the default "Pagination" name, the `currentPageReportTemplate` output "Page 1 of 3", the `#paginatorEnd` content, and the `#paginatorDropdownItem` content inside the "Rows per page" combobox. This proves the `rowsPerPageOption` ref name reaches the paginator's query. DAT-072.S5 (`spec.ts:658`) covers all eight labels and the summary template.
- **F-04 fixed.** `showPaginator` is `paginator && total > 0 && (alwaysShowPaginator || total > Math.min(rows, pageSize))` (`data-view.component.ts:384-387`). It hides only when the total fits within both `rows` and `pageSize`, which is the DAT-072 wording and D-06. Edge cases:
  - A smaller chosen size (rows 10, total 8, size 5) shows the paginator.
  - "All" (rows 5, size 12, total 12) shows it.
  - An empty dataset still hides it, because of `total > 0`.
  - In lazy mode the total is `totalRecords`.

  DAT-072.S4 (`spec.ts:643`) chooses "All" through the real select and asserts 12 items, that the paginator is present, and that the 5 option is still offered. DAT-072.S3 still passes.
- **F-05 fixed.** The eight `paginator*Label`/`paginatorSummaryLabelTemplate` inputs are bound to `previousLabel` … `summaryLabelTemplate` (`data-view.component.ts:187-194`). Their defaults equal the paginator's (`paginator.component.ts:341-350`). `DEFAULT_SUMMARY_LABEL` moved, unchanged, to `paginator/paginator-defaults.ts`, and both components import the same function, so the identity check at `paginator.component.ts:431` still matches DataView's default. Paginator behaviour is unchanged: the function body is identical and only its module moved. There is no public API leak: `public-api.ts` adds only `data-view.types`, and `DEFAULT_SUMMARY_LABEL` appears in neither the `export { … }` list of `dist/medra/ui/fesm2022/medra.dev-ui.mjs` nor `dist/medra/ui/types/*.d.ts`. The Article VIII row in the plan now lists these inputs.
- **Docs.** `.changeset/data-view-parity.md` (`minor`) and `data-view-accessibility.txt` mention the new label inputs. All text added in the changed files is English. The only non-ASCII strings are the Turkish fixture values that DAT-071.S2 requires, and the `·` separator in demo markup.

## Findings

### F-01 [minor] Class TSDoc omits the new label inputs and the page-template wrapper

**Where:** `projects/medra/ui/src/lib/data-view/data-view.component.ts:65-68`, `:90-95` · DAT-011, DAT-072
**Problem:** The **Pagination** paragraph says "Its inputs are forwarded under DataView names:" and then lists `pageLinks` … `paginatorClass` and the three accessible names. It omits the eight inputs that T009 added: `paginatorPreviousLabel`, `paginatorNextLabel`, `paginatorFirstPageLabel`, `paginatorLastPageLabel`, `paginatorPageLabel`, `paginatorRowsPerPageLabel`, `paginatorJumpToPageLabel` and `paginatorSummaryLabelTemplate`. A reader of the class doc would conclude that the paginator's texts cannot be set through DataView, which is the gap r1 F-05 closed. The `#list`/`#grid` bullet also does not say that the page renders inside a wrapper that carries `class` and, in grid layout, `gridClass`, without the built-in classes. Only the `gridClass` member TSDoc says so.
**Fix:** Append the eight label inputs to the forwarded list in the Pagination paragraph, and note that they keep the paginator's English defaults. In the `#list`/`#grid` bullet, add that the page renders inside a plain wrapper carrying `class` and, in grid layout, `gridClass`.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `DAT-070` | Re-checked; the logic is unchanged since r1 (`sortedItems` at `data-view.component.ts:348-372`, `sortChange` effect at `:416-425`). `spec.ts:523` (S1), `:531` (S2), `:546` (S3); T003 green; focused Jest 43/43 passing | met |
| `DAT-071` | Re-checked; unchanged since r1 (`filterFields`/`filteredItems` at `:317-346`, `onSearch` at `:459-462`). `spec.ts:556` (S1), `:575` (S2); T003 green | met |
| `DAT-072` | `spec.ts:588` (S1), `:610` (S2), `:637` (S3), `:643` (S4), `:658` (S5), `:691` (S6); paginator template at `:171-213`; `showPaginator` at `:384-387`; T005 and T009 green; T008 red | met |
| `DAT-073` | `e2e/site/data-view-docs.spec.ts:16` (S1), passing per the implementer after the Layout demo change. The demo uses a labelled `med-select-button` in `#header` and no inert input (carried from r1 except the r1 F-01 fix) | met |
| `DAT-074` | `spec.ts:724` (S1), `:743` (S2); lazy effect at `:427-456`; T006 and T009 green | met |
| `DAT-011` | `spec.ts:141` (S1), `:423` (S2), `:437` (S3), `:463` (S4); `pageWrapperClass` at `:413`; T004 and T009 green | met |
| `DAT-012` | `spec.ts:296` (S1), `:480` (S2), `:509` (S3); lazy-init exact payload at `:293`; T006 green | met |
