# Review: enhance-stepper-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 4
**Reviewer:** reviewer agent
**Date:** 2026-12-01

## Summary

All four touched requirements (NAV-015, NAV-016, NAV-017, NAV-036) are implemented as the deltas describe. The suite is green and 11/11 scenarios are covered with red-then-green evidence, so nothing blocks. The vertical roving tabindex is correct under `linear` and `activeIndex` changes. `StepTemplateContext` reaches the public API through `export * from './lib/steps/steps.types'`, and the Prettier reformat changed no behavior. The most important finding is F-01: plan.md's focus-visibility line describes ring classes that `med-steps` does not have. The vertical header now has a different focus indicator from the horizontal one, and no browser check confirms that the new ring renders. The other three findings are two scenario clauses with weak assertions and an API-table description that never says what `#step` does.

## Findings

### F-01 [minor] Plan's focus-ring line does not match the code, and the new ring has no browser check

**Where:** `docs/changes/enhance-stepper-parity/plan.md:91` · `projects/medra/ui/src/lib/stepper/stepper.component.ts:214-215` · NAV-017, Article VI
**Problem:** The plan says the vertical buttons get "the focus ring classes `med-steps` buttons use". But the `med-steps` buttons have only `class="flex items-center gap-2"` (`projects/medra/ui/src/lib/steps/steps.component.ts`), so they rely on the browser's default outline. The implementation adds `focus-visible:outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-brand-500 dark:focus-visible:ring-brand-400` to the vertical buttons only. This matches the library's usual ring pattern, has a `dark:` pair and uses the corrected `length:` form, so the code is a sound choice. Still, there are three problems. (a) The plan, which is the approved contract, now describes something else. (b) Horizontal and vertical headers show different focus indicators. (c) The ring is checked by no test, even though Article VI asks for "a test or check" of focus visibility. `roadmap/roadmap-execucao.md` itself warns that only an E2E that measures the computed `box-shadow` catches a ring that silently fails to render, and `focus-visible:outline-none` removes the browser's fallback outline if it does.
**Fix:** Amend the plan's Focus visibility line to say what was built: "the vertical buttons get an explicit `focus-visible` brand ring (`ring-(length:--focus-ring-width)`, `ring-brand-500`/`dark:ring-brand-400`); the horizontal `med-steps` buttons keep the browser's default outline". In `e2e/site/stepper-docs.spec.ts`, after the vertical `ArrowDown`, add a check that the focused Profile button's computed `box-shadow` is not `none`. This file is locked by T004, so editing it needs `--allow-test-edit` with a reason. Record the missing explicit ring on the horizontal `med-steps` as a backlog item instead of widening this change.

### F-02 [minor] NAV-016.S3's "a button calling `back()` returns to step 1" is reached by a direct method call

**Where:** `projects/medra/ui/src/lib/stepper/stepper-parity.spec.ts:911-919` · NAV-016.S3, Article XI
**Problem:** The scenario's last clause is about a button that calls `back()` and returns the stepper to step 1. In the test, the Review panel has no back button. The helper `navigateBack` moves from step 2 to step 1 with `stepper.back()` called on the component instance, and only then clicks `.panel-back`, which moves from 1 to 0. So "a button returns to step 1" is never exercised as written. The behavior is still effectively covered, because `.panel-back` does call `back()` through the `medStepper` reference.
**Fix:** Add `<button type="button" class="panel-back" (click)="stepper.back()">Go back</button>` to the Review panel of `PanelNavigationHostComponent`. After the `completed` assertion, click it and assert `activeHeaderIndex(fixture) === 1`, then drop the direct `stepper.back()` call. The file is locked by T002, so this needs `--allow-test-edit` with a reason.

### F-03 [minor] NAV-036.S1's Linear check does not show a later step becoming selectable once reached

**Where:** `e2e/site/stepper-docs.spec.ts:62-66` · NAV-036.S1, Article XI
**Problem:** The clause is "Linear keeps later steps disabled *until they are reached*". The test checks that Review is not a button at first, then presses Next twice and checks the Review panel and that Account is still a button. It never checks that Review's header becomes a button once reached, which is the "until" half of the clause.
**Fix:** After reaching Review, add `await expect(linearHeader.getByRole('button', { name: /Review/ })).toHaveCount(1);`. The file is locked by T004, so this needs `--allow-test-edit`.

### F-04 [minor] The generated API table describes `#step` only by where it may be placed

**Where:** `projects/medra/ui/src/lib/stepper/stepper.component.ts:201` · NAV-016, NAV-036
**Problem:** The TSDoc on `stepTemplate` is "A `#step` template placed directly inside the stepper; one inside a panel is not a header template." This text becomes the `#step` row of the generated docs API table (`projects/site/src/content/api/stepper.json`). The row never says that the template replaces each header step's circle and label in both orientations, and never names its context type. The prose in `stepper-template.txt` explains it, but a reader of the API table learns only the placement rule.
**Fix:** Reword the TSDoc to: "Replaces each header step's circle and label in both orientations, with a `StepTemplateContext`. Only a `#step` placed directly inside the stepper is used; one inside a panel is ignored."

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `NAV-015` | `steps-parity.spec.ts:41,52,71` (S1–S3, plus untagged read-only template case); T001 red, T005 green; `stepTemplate` input, `aria-controls` binding and `StepTemplateContext` exported through `public-api.ts:153` | met |
| `NAV-016` | `stepper-parity.spec.ts:109,124,141,173,189` (S1–S5, plus the untagged `#step`-inside-a-panel case); T002 red, T006 green; `exportAs: 'medStepper'`, public `next()`/`back()`, `contentChild('step', { descendants: false })`, `panelId` and `controls` | met |
| `NAV-017` | `stepper-vertical-parity.spec.ts:51,60` (S1–S2, plus Home/ArrowUp, the tab stop starting at the active step, and a disabled span); T003 red, T007 green; vertical `role="toolbar"` with `aria-orientation="vertical"` and a roving tabindex | met |
| `NAV-036` | `e2e/site/stepper-docs.spec.ts:20` (S1); T004 red, T008 green; `stepper.page.ts` lists 7 `EXAMPLES`, with prose, demo and code block in each section | met |
