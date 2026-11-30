# Review: enhance-pick-list-parity — verify

**Stage:** verify
**Verdict:** pass
**Counts:** critical 0 · major 0 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-11-29

## Summary

Round 2 fixes all four r1 findings, and nothing new turned up. The only file changed since r1 is `pick-list.component.spec.ts`. The CLI flags it as "weakening" because two test declarations were removed. Both removals were authorized and recorded on T008. Each was a duplicate of a tagged SEL-024 test that checks the same behavior with stronger data, so no behavior lost its test. The three new regression tests each fail on the wrong implementation that r1 described, so they genuinely tell correct code apart from incorrect code. Every requirement is met, the suite is green, and coverage is 21/21.

## Findings

None.

### r1 findings, re-checked

- **F-01 (fixed):** The duplicate test "Move All only moves the currently-filtered-visible items" is gone. It filtered with `startsWith` "Ba" on four items, and `spec.ts:512` (SEL-024.S1) now covers the same thing with the scenario's five items and checks both lists. The duplicate "a disabled item cannot be clicked to select" is gone too, and `spec.ts:526` (SEL-024.S2) checks the same `aria-selected="false"` and also `aria-disabled`. The test "a disabled item has aria-disabled and is not draggable" stays. `plan.md:15`, `:20` and `:34-35` and the T001 text (`tasks.md:7`) now describe new tests, not tagging. T008 (`tasks.md:39-40`) records the `--allow-test-edit` with the user's reason.
- **F-02 (fixed):** `spec.ts:638` searches "cab" with `startsWith` on `name,group`. Kale matches only through its group, "Cabbage family". Avocado matches neither field. An implementation that read only the first field would return an empty list and fail this test.
- **F-03 (fixed):** `spec.ts:663` searches "root" with `notContains` on `name,group`. Carrot passes on its name but fails on its group ("Root"), so the every-field rule drops it and the any-field rule would keep it. The expected result `['Avocado']` therefore shows that the amended SEL-028 rule is the one implemented.
- **F-04 (fixed):** `spec.ts:778` selects a middle item in each list. That enables all 12 buttons, which the test checks with `toHaveLength(12)` and every button enabled. The test then sets `disabled` through the host and checks that all 12 are disabled. A regression in the reorder or Move selected guards would now fail.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `SEL-024` | spec.ts:512 (S1) and :526 (S2), which replace the removed duplicates with stronger data. Implementation carried from r1. T001 red, T003 and T008 green | met |
| `SEL-028` | spec.ts:598, :608, :618, :629 (S1–S4). Regression tests at :638 (second field) and :663 (negative mode across fields). Implementation carried from r1. T003 and T008 green | met |
| `SEL-029` | spec.ts:736, :795, :804, :826 (S1–S4). Regression test at :778 (`disabled` over buttons a selection had enabled). Implementation carried from r1. T004 and T008 green | met |
| `SEL-030` | spec.ts:889, :897, :911, :929, :941, :953 (S1–S6). Carried from r1. T005 green | met |
| `SEL-031` | spec.ts:1009, :1024, :1037, :1049 (S1–S4). Carried from r1. T006 green | met |
| `SEL-032` | e2e/site/pick-list-docs.spec.ts:6. Carried from r1. T007 green | met |
