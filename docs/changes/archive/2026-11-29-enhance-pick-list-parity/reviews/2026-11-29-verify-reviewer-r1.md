# Review: enhance-pick-list-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 4
**Reviewer:** reviewer agent
**Date:** 2026-11-29

## Summary

Every ADDED and MODIFIED requirement (SEL-024, SEL-028 to SEL-032) is implemented as the deltas describe. Each of the 21 scenarios has a tagged test that sets its Given and asserts every Then/And clause, the suite is green, TDD evidence is complete, and no test was weakened. The only test edit after the lock (`markForCheck()` in SEL-029.S3, spec line 766) is additive, was authorized, and changes no assertion. All four findings are minor. The most important one is that the plan and T001 say the existing SEL-024 tests were tagged, but new tests were written instead, so those documents no longer describe the test layout. The other three are tests that do not tell a correct implementation apart from a wrong one on a clause the requirement adds.

## Findings

### F-01 [minor] SEL-024 tests were rewritten instead of tagged, and the plan still says "existing, tagged"

**Where:** `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts:532`, `:546` (new) and `:329`, `:345` (old, untagged) · T001, SEL-024 · `docs/changes/enhance-pick-list-parity/plan.md:20`, `:34-35`
**Problem:** T001 and the plan's Test Strategy and Article XI row say the two existing tests were tagged SEL-024.S1/S2 "without changing their assertions". Instead, two new tests were added in a new `SEL-024` describe block, and the old tests at :329 and :345 stay as they were. The new tests match the scenarios exactly: five items, the filter shows two, only those two move, and a disabled click leaves the item unselected with `aria-disabled`. So coverage and Article XI hold, and the old assertions were not touched (the CLI classifies the spec as additive-only). What remains is two cases tested twice, and plan and task text that no longer match the code.
**Fix:** Pick one. (a) Remove the duplicated old tests at :329/:345, which needs a test-edit authorization because they live in a locked file. (b) Leave the tests as they are and add a note to the T001 evidence or the archive record that new tests replaced the tagging. Either way, update the "(existing, tagged)" cells in plan.md at archive.

### F-02 [minor] SEL-028.S1 does not show that matching uses "any listed field"

**Where:** `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts:618` · SEL-028
**Problem:** In this test, both matches ("Carrot", "Cabbage") come from `name`, and no `group` value starts with "ca". The test does catch a wrong split of `'name,group'`, because nothing would match. But an implementation that read only the first field would still pass. The rule that an item stays when any one listed property matches is not proven by any test.
**Fix:** Add one untagged test (or extend the host) where an item matches only through its second field. For example, `filterBy="name,group"` with the query "le" in `startsWith` mode should keep `{ name: 'Cabbage', group: 'Leaf' }`.

### F-03 [minor] The "every field" rule for negative match modes has no PickList test

**Where:** `projects/medra/ui/src/lib/pick-list/pick-list.component.ts:386-390` · SEL-028 (wording amended after the proposal gate)
**Problem:** The amended SEL-028 says `notContains` and `notEquals` keep an item only when every listed property satisfies the mode. The code does this (`candidates.every(...)`, the same rule as `select-panel.component.ts:371`). But no PickList test uses a negative mode, so the clause that was amended has no regression guard in this component. No scenario covers it, so this is a test gap, not missing coverage.
**Fix:** Add an untagged test. With `filterBy="name,group"` and `filterMatchMode="notContains"`, the query "root" should hide Carrot (its group is "Root") and keep the other two items.

### F-04 [minor] SEL-029.S1 "every button disabled" only tells two of the twelve buttons apart

**Where:** `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts:721-729` · SEL-029
**Problem:** The test asserts that every button is disabled, but nothing is selected. The two Move selected buttons and all eight reorder buttons are therefore disabled whatever the `disabled` input says. Only the two Move all buttons show that `disabled()` has an effect. The code does guard every button (`canMoveUp`/`canMoveDown` check `!this.disabled()`, and the template at :150 and nearby lines does too), but a regression in those guards would pass this test.
**Fix:** Add an untagged test. Select an item while the component is enabled, then set `disabled` through a host field (`markForCheck` + `detectChanges`). Assert that the Move selected and reorder buttons for that list are disabled, and that clicking them does not change `source`/`target`.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `SEL-024` | spec.ts:532 (S1), :546 (S2). The `isItemDisabled` helper is used in click, dblclick, keyboard, transfer, drag and `aria-disabled`. Filter box gated by `showFilter()`. T003 green | met |
| `SEL-028` | spec.ts:618, :628, :638, :649 (S1–S4). `applyFilter`, `onFilterInput`, `emptyText`. `matchesFilter` shared in `select-options.ts` and not exported from `public-api.ts`. T003 green | met |
| `SEL-029` | spec.ts:721, :748, :757, :779 (S1–S4). `disabled`, per-list predicates with fallback, `keyOf`/`isSameOptionValue` for tracking and selection, `scrollHeight` default `18rem` (equal to the old `max-h-72`), `sourceListClass`/`targetListClass` through `mergeClasses`. T004 green | met |
| `SEL-030` | spec.ts:842, :850, :864, :882, :894, :906 (S1–S6). Aria-label fallbacks. Shift+Arrow, Shift+Space anchor, Ctrl/Meta+Shift+Home/End, Ctrl/Meta+A skipping disabled items. T005 green | met |
| `SEL-031` | spec.ts:962, :977, :990, :1002 (S1–S4). `applyReorder` and same-list `onDrop` emit reorder events. `setSelection` is the only writer of both selections. `relatedTarget`-guarded `focusin`/`focusout`. T006 green, `build:ui` passes | met |
| `SEL-032` | e2e/site/pick-list-docs.spec.ts:6. `EXAMPLES` with 6 sections in pick-list.page.ts, 6 demos, English prose (no `.txt` starts with `## `), errors collected from console and pageerror. Old filter-disabled demo and .txt removed with no remaining reference. T007 green, `build:site` passes | met |
