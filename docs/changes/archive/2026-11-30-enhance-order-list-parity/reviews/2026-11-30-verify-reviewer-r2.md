# Review: enhance-order-list-parity — verify

**Stage:** verify
**Verdict:** pass
**Counts:** critical 0 · major 0 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-11-30

## Summary

All three r1 findings are resolved, and the round-2 changes introduce no new problems. `onDrop` now moves by the original `value` index of each visible row (`visibleEntries`), which fixes the duplicate-primitive regression and keeps the drag-under-filter behavior. The new Jest tests fail on the r1 code, so they pin the fixes. The E2E now runs a range key (Ctrl+Shift+End) in a real browser, and no assertion was removed. The suite is green, coverage is 24/24, and every task has its TDD evidence line.

## Findings

None.

### Resolution of r1 findings

- **F-01 (major), resolved:** `e2e/site/order-list-docs.spec.ts:96–106`. After Ctrl+A selects every option, a second Ctrl+A clears the selection (every option asserts `aria-selected="false"`). Then Ctrl+Shift+End from the second option selects options 2 to last, leaves option 1 unselected, and focuses the last option (`toBeFocused`). This asserts the "range keys" clause of SEL-041.S1. The only other edit is the reworded comment at line 83; every r1 assertion is still present.
- **F-02 (minor), resolved:** In `projects/medra/ui/src/lib/order-list/order-list.component.ts`:
  - `applyFilter` (line 509) returns `{ item, index }` entries, and `filteredValue` (line 207) maps them to the items.
  - `onDrop` (line 441 onward) splices at `visible[from].index` and inserts at `visible[index].index`.
  - With no query, this is the same as the pre-change index logic. Under a query, SEL-037.S6 still gives Apple, Blueberry, Banana, Cherry.

  Two new tests, "drag with duplicate values" (`order-list.component.spec.ts:1099`), pin the fix. On `['x','y','x']`, dragging 3 onto 2 gives `['x','x','y']` and emits `reorder` `['x']`; dragging 1 onto 3 gives `['y','x','x']`. The r1 `findIndex` code fails both: the first gave `['y','x','x']`, and the second found both positions at 0 and left `value` unchanged.
- **F-03 (minor), resolved:** `order-list.component.spec.ts:866` captures the `<li>` nodes, replaces `value` with new objects that keep the same `id`s, and asserts that each row is the same node (`toBe`). Going back to `track item` would recreate the nodes and fail this test.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `SEL-022` | `order-list.component.spec.ts:431,442,452,462`. The `onDrop` change is re-checked against SEL-022.S1 (dragging to index 2 without a filter still gives Carrot, Cabbage, Avocado), and the new duplicate-value drag tests are at `:1099`. Suite green | met |
| `SEL-037` | `order-list.component.spec.ts:545–708`. S6 (drag under a filter) is re-checked against the new `visibleEntries` mapping. `filter` still emits `filteredValue()` | met |
| `SEL-038` | `order-list.component.spec.ts:794–906`, including the new tracking test at `:866` (closes F-03) | met |
| `SEL-039` | `order-list.component.spec.ts:965–1096`. Carried from r1; the code is unchanged apart from `filteredValue` now being derived from `visibleEntries` | met |
| `SEL-040` | `order-list.component.spec.ts:1165–1225`. The drag `reorder` payload is re-checked through `applyReorder`; otherwise carried from r1 | met |
| `SEL-041` | `e2e/site/order-list-docs.spec.ts:6`, now with the Ctrl+Shift+End range assertions at `:96–106` (closes F-01). T009 green | met |
