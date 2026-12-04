# Review: enhance-pick-list-templates — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 3
**Reviewer:** reviewer agent
**Date:** 2026-11-30

## Summary

SEL-032 through SEL-036 are implemented as the deltas describe. Each of the 14 scenarios has a test that asserts its Given and Then clauses. TDD evidence is complete, and the one test file the CLI flagged (`e2e/site/pick-list-docs.spec.ts`) only grows the `SECTION_IDS` list, so nothing was weakened. Plan D-01 holds: templates are compared by `elementRef.nativeElement`, and SEL-035.S4 would fail if they were compared by reference. Plan D-02 holds: `enabledVisible` filters `visibleOf`. The three findings are all minor test gaps. Some requirement clauses are implemented but never exercised by a test, and the most important is the select-all `disabled` path of SEL-033.

## Findings

### F-01 [minor] Select-all "pick-list disabled" and "no visible enabled option" paths are untested

**Where:** `projects/medra/ui/src/lib/pick-list/pick-list.component.ts:628` · SEL-033
**Problem:** SEL-033 says the control SHALL have `aria-disabled="true"` and ignore activation when the pick-list is `disabled` or the list has no visible enabled option. The code covers both cases because `selectAllUnavailable` uses `enabledVisible`, which goes through `isItemDisabled`, and `isItemDisabled` returns `true` when `disabled()` is set (line 685). The only test is SEL-033.S3 (`pick-list.component.spec.ts:1166`), which uses an empty list. Nothing tests a `disabled` pick-list, a list whose options are all disabled, or a list emptied by a filter. Nothing asserts that activation is ignored (no `sourceSelect`/`targetSelect` emission, no selection change).
**Fix:** Add a non-scenario Jest case: with `[disabled]="true"` and a non-empty source, the "Select all — Available" control has `aria-disabled="true"` and `tabindex="-1"`, and a click or Space leaves the selection empty and emits nothing. Optionally, add a filter query that hides every option and assert the same.

### F-02 [minor] Some template clauses of SEL-035/SEL-036 have no direct test

**Where:** `projects/medra/ui/src/lib/pick-list/pick-list.component.ts:607` · SEL-035, SEL-036
**Problem:** The scenario tests cover `index` and `selected` in the item context, `#sourceFilter`, `#emptySource`, `#emptyFilterTarget` and `#moveToTargetIcon`. These parts of the requirement text are untested: the `disabled` context field (`itemContext`, line 607), `#targetFilter`, `#emptyTarget`, `#emptyFilterSource`, and seven of the eight icon templates. Four of those icons (`#moveUpIcon`, `#moveTopIcon`, `#moveDownIcon`, `#moveBottomIcon`) render in both the source and target control groups. The code mirrors the tested paths, so the risk is low, but a wrong template-ref name in any one `contentChild('<name>')` would go unnoticed.
**Fix:** Add one table-driven Jest case that projects each untested named template and asserts its content renders in the expected place. For each reorder icon, check both control groups. In the same case, assert `disabled: true` reaches an item template for an `itemDisabled` option.

### F-03 [minor] E2E checks only part of what the Checkbox and Meta key sections describe

**Where:** `e2e/site/pick-list-docs.spec.ts:61`, `e2e/site/pick-list-docs.spec.ts:72` · SEL-032.S1
**Problem:** SEL-032.S1 asks that the select-all checkbox and meta key clicks "behave as each section describes". The Checkbox prose (`projects/site/src/content/docs/pick-list-checkbox.txt`) describes a partly-checked state and clearing when all rows are selected. The E2E checks only `false` → `true` after one click. The Meta key prose describes Shift+click ranges, which the E2E never exercises. The unit tests cover this behavior, so this only affects how complete the real-browser check is.
**Fix:** In the Checkbox block, click the control a second time and assert `aria-checked="false"` with every option `aria-selected="false"`. In the Meta key block, plain-click option 0, Shift-click option 2, and assert options 0–2 are selected and option 3 is not.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `SEL-032` | `e2e/site/pick-list-docs.spec.ts:16` (SEL-032.S1); nine `EXAMPLES` entries and sections in `pick-list.page.ts`; T002 red, T006 green (`build:site` + Playwright exit 0) | met |
| `SEL-033` | `pick-list.component.spec.ts:1132`, `:1153`, `:1166` (S1–S3); T001 red, T003 green | met |
| `SEL-034` | `pick-list.component.spec.ts:1207`, `:1228`, `:1239` (S1–S3); T001 red, T003 green | met |
| `SEL-035` | `pick-list.component.spec.ts:1307`, `:1317`, `:1328`, `:1335` (S1–S4); T001 red, T004 green | met |
| `SEL-036` | `pick-list.component.spec.ts:1400`, `:1419`, `:1434` (S1–S3); T001 red, T005 green (`build:ui` exit 0) | met |
