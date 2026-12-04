# Review: enhance-stepper-parity — verify

**Stage:** verify
**Verdict:** pass
**Counts:** critical 0 · major 0 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-12-01

## Summary

All four r1 findings are resolved. No new problems appear in the files changed since r1 (`stepper.component.ts`, `stepper-review.spec.ts` and `e2e/site/stepper-review.spec.ts`), so the verdict is pass. The suite is green, and coverage is 11/11 scenarios with valid TDD evidence. T009 is a characterization task with `green` evidence, and the CLI reports no weakened test file.

Resolution of r1 findings:
- **F-01, resolved.** `plan.md:94` now says that `med-steps` keeps the browser's default outline and that the vertical buttons get an explicit `ring-(length:--focus-ring-width)` ring with a `dark:` pair. It defers the horizontal ring to the Steps parity change. `e2e/site/stepper-review.spec.ts` focuses Account, presses ArrowDown and asserts that Profile is focused and that its computed `box-shadow` is not `none`. A ring with the r1 roadmap's malformed width syntax would produce no ring shadow, so this check catches it.
- **F-02, resolved.** `projects/medra/ui/src/lib/stepper/stepper-review.spec.ts` puts a `stepper.back()` button inside the last panel through `#stepper="medStepper"` with `showNavigation` false. It clicks the button and asserts `activeIndex` 1 and the visible Profile panel. That exercises the clause "a button calling `back()` returns to step 1" end to end. Because T002's file is locked, the case lives in a new untagged file, and the plan records it under "Review cases".
- **F-03, resolved.** The new E2E Linear case asserts that Review is not a button at first. After two Next presses it asserts that Review is a visible button with `aria-current="step"` and that Account stays clickable. The removed assertion (Review still clickable after jumping back to Account) was correctly dropped: NAV-016 linear disables every header step after the current one.
- **F-04, resolved.** The `stepTemplate` TSDoc (`stepper.component.ts:200-206`) now says the template replaces each header step's circle and label in both orientations. It also names the `StepTemplateContext` fields and the placement rule. The generated `#step` row in `projects/site/src/content/api/stepper.json` carries this text.

## Findings

None.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `NAV-015` | carried from r1: `steps-parity.spec.ts:41,52,71` (S1–S3); T001 red, T005 green | met |
| `NAV-016` | `stepper-parity.spec.ts:109,124,141,173,189` (S1–S5); T002 red, T006 green; plus the `back()` button case in `stepper-review.spec.ts` (T009 green) and the `#step` TSDoc fix | met |
| `NAV-017` | carried from r1: `stepper-vertical-parity.spec.ts:51,60` (S1–S2); T003 red, T007 green; vertical focus ring measured in a real browser in `e2e/site/stepper-review.spec.ts` (T009 green) | met |
| `NAV-036` | `e2e/site/stepper-docs.spec.ts:20` (S1); T004 red, T008 green; Linear "until reached" clause in `e2e/site/stepper-review.spec.ts` (T009 green) | met |
