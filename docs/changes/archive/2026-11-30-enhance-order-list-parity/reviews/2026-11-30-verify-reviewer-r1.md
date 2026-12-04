# Review: enhance-order-list-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 1 · minor 2
**Reviewer:** reviewer agent
**Date:** 2026-11-30

## Summary

All six requirements (SEL-022 modified, SEL-037 to SEL-041) are implemented in `order-list.component.ts` and covered by tests that exercise their Given/When/Then clauses. The tests also cover every new public input, output and method the plan's Test Strategy lists. The suite, coverage (24/24), TDD evidence and builds are green. The only test-file edits are one import line in the Jest spec and the user-authorized forced click in the E2E; no assertion was removed. The most important finding is that the SEL-041.S1 E2E checks the Accessibility section only with Ctrl+A, a select-all key, and never presses a range key, although the scenario's Then clause names "range keys".

## Findings

### F-01 [major] SEL-041.S1 E2E never presses a range key in the Accessibility section

**Where:** `e2e/site/order-list-docs.spec.ts:89` · SEL-041.S1, T002
**Problem:** The scenario's Then clause requires "the labelled list with range keys behave as each section describes" (Article XI: assert each Then clause). The Accessibility block checks the `aria-labelledby` name, the filter box name and `ControlOrMeta+a` only. The spec's own wording separates "range and select-all keys" (SEL-038), so Ctrl+A does not count as a range key. Shift+Space, Shift+Arrow and Ctrl+Shift+Home/End, which the section prose (`order-list-accessibility.txt`) describes, are never run in a real browser. The unit tests (SEL-039.S2–S5) do cover the behavior, so this is a gap in the E2E's clause coverage, not a missing feature.
**Fix:** After the Ctrl+A check, press Ctrl+A again to clear the selection. Then focus the second option, press `ControlOrMeta+Shift+End`, and assert that options 2 to 4 have `aria-selected="true"`, option 1 has `aria-selected="false"` and the last option is focused. Editing the locked E2E needs `--allow-test-edit` with the user's authorization, and the change only adds assertions.

### F-02 [minor] Drag now moves the first equal item when `value` holds duplicate primitives

**Where:** `projects/medra/ui/src/lib/order-list/order-list.component.ts:446` · SEL-022, D-01
**Problem:** `onDrop` resolves the dragged and target items with `findIndex(same)`. Without `dataKey`, `isSameOptionValue` compares by identity, so for `['x', 'y', 'x']` dragging the third row onto the second finds `fromPos = 0`. The result is `['y', 'x', 'x']` where the old index-based code gave `['x', 'x', 'y']`. This is a regression from the pre-change behavior when no query is active (`529ded5` used the indices directly). Duplicate primitives already trigger Angular's duplicate-track warning, so the impact is limited.
**Fix:** Keep the original positions of the visible items. Have `applyFilter` return (or a parallel computed hold) the `value` index of each visible row, and use `positions[from]` / `positions[index]` in `onDrop` instead of `findIndex`. As a smaller alternative, use `from`/`index` directly when `filteredValue() === value()`. Add a Jest case with duplicate primitives.

### F-03 [minor] No test covers the "track items by `dataKey`" clause

**Where:** `projects/medra/ui/src/lib/order-list/order-list.component.ts:110` · SEL-038
**Problem:** SEL-038 says "the list SHALL track items by it". The code does it (`track keyOf(item)`), but no test checks that a row's DOM node survives when `value` is replaced with new objects that have the same key. The SEL-038.S2 test checks selection membership and moves, not tracking. If the code went back to `track item`, every test would still pass.
**Fix:** Add a Jest case to the SEL-038 block. With `DataKeyHost`, capture the `<li>` elements, call `renew(fixture)`, and assert that `itemsIn(list(fixture))[i]` is the same node (`toBe`) for each row.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `SEL-022` | `order-list.component.spec.ts:431,442,452,462`, plus the existing `drag-and-drop reordering` and `selection/disabled` suites (unchanged and still green); T003 green; code: `onDrop` visible-to-value mapping, `[disabled]="disabled()"` on the filter box | met |
| `SEL-037` | `order-list.component.spec.ts:545–708` (S1–S6 plus array/comma `filterBy`, all six match modes, blank query, custom `emptyFilterLabel`, filter-name fallbacks); T003 green; code: `applyFilter` on the shared `matchesFilter`, `onFilterInput`, `resetFilter`, `emptyText` | met |
| `SEL-038` | `order-list.component.spec.ts:794–895` (S1–S4, a disabled item staying focusable, `dataKey` with all four move buttons, default `scrollHeight`/`controlsPosition`); T004 green; tracking clause implemented but untested (F-03) | met |
| `SEL-039` | `order-list.component.spec.ts:954–1085` (S1–S7, `header` fallback, ArrowUp/Home under a filter, disabled item skipped by Shift+Space and Ctrl+Shift+End); T005 green | met |
| `SEL-040` | `order-list.component.spec.ts:1119–1179` (S1–S3, no `reorder` on a move that cannot change the order, multi-item payload order, `FocusEvent` payloads); T006 green | met |
| `SEL-041` | `e2e/site/order-list-docs.spec.ts:6` (five `example-*` sections, TOC links, prose/demo/code counts, the behavior of each demo, no console or hydration errors); T007/T008 green; range-key clause not run in the browser (F-01) | met |
