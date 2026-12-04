# Review: enhance-paginator-parity — verify

**Stage:** verify
**Verdict:** pass
**Counts:** critical 0 · major 0 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-11-29

## Summary

Both round 1 findings are resolved, and this round raises no new ones. For F-02, the duplicate `SelectComponent` import is gone from `data-table.component.spec.ts`. `npx tsc -p projects/medra/ui/tsconfig.spec.json --noEmit` now reports only the six `tree-table.component.spec.ts` errors that already exist at `3c9bf8c`. For F-01, the plan's Article V row no longer promises a Playwright check for NAV-033.S2. It states a Jest-only coverage with a justification that the code supports, and the user re-approved the plan gate (2026-11-29T22:02:41Z). All eight requirements are met.

## Findings

None.

Round 1 findings re-checked:

- **F-01 (resolved):** `docs/changes/enhance-paginator-parity/plan.md:15` now says NAV-033.S2 "is covered only in Jest ... because the pixel height is computed from `med-select`'s own row-height math rather than from CSS layout". The code confirms this. `projects/medra/ui/src/lib/select/select-panel.component.ts:411` computes `viewportHeightPx = min(rows × OPTION_ROW_HEIGHT, maxHeightPx())`, and `:209` binds it as the inline `[style.height.px]` of the viewport. So the 160px is set by the component's own logic, not produced by CSS layout. The jsdom assertion `viewport.style.height === '160px'` (`paginator.component.spec.ts:697`) therefore checks the value the component controls. The dropdown-icon clause is not layout-dependent. The plan's Test Strategy (`plan.md:42`) and T001 agree with the Article V row. The scenario is no longer layout- or CSS-dependent in the Article V sense, so the gate's real-browser clause does not apply to it, and the plan and the evidence are consistent.
- **F-02 (resolved):** `projects/medra/ui/src/lib/data-table/data-table.component.spec.ts` imports `SelectComponent` once (line 7), and the `SelectOption` import is kept (line 11). Spec typecheck errors, grouped by file, all come from `tree-table.component.spec.ts`. They are pre-existing at `3c9bf8c` (DAT-067/DAT-068), as noted in r1.

Test-weakening check on the flagged `data-table.component.spec.ts` (+23/-12): the removed lines drove the old native `<select>`. The replacements drive `med-select` and assert the same outcomes. The option values are still `[5, 10, 25]`, now typed as numbers. DAT-005.S4 still asserts 3 rows, `first` 0 and "Page 1" after choosing index 2 of `[1, 2, 3]`. The lazy test still asserts `lazyLoad` with `{ first: 0, rows: 10 }` after choosing index 1 of `[5, 10]`. No assertion was dropped or loosened, and no behavior under test is mocked.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `NAV-026` | carried from r1: `paginator.component.spec.ts:509` (S1), `:533` (S2); T001 red, T003 green | met |
| `NAV-027` | carried from r1: `paginator.component.spec.ts:541` (S1), plus the no-template test; T003 green | met |
| `NAV-028` | carried from r1: `paginator.component.spec.ts:572` (S1), plus the icon defaults/overrides test; T003 green | met |
| `NAV-029` | carried from r1: `paginator.component.spec.ts:606` (S1), plus the default-off, options and follow tests; E2E in `e2e/site/paginator-docs.spec.ts`; T004 green | met |
| `NAV-030` | carried from r1: `paginator.component.spec.ts:640` (S1); E2E show-all; T004 green | met |
| `NAV-031` | carried from r1: `paginator.component.spec.ts:663` (S1), plus the no-locale test; T006 green | met |
| `NAV-032` | carried from r1: `e2e/site/paginator-docs.spec.ts:24` (S1); T002 red, T007 green | met |
| `NAV-033` | `paginator.component.spec.ts:683` (S1), `:697` (S2: trigger icon `chevron-up-down`, viewport inline height 160px from `select-panel.component.ts:411`), plus the `appendTo` test; Jest-only S2 coverage now matches `plan.md:15` and `:42` (F-01 resolved); T004 green | met |
