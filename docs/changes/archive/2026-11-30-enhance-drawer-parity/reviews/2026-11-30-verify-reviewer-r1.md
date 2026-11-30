# Review: enhance-drawer-parity — verify

**Stage:** verify
**Verdict:** fail
**Counts:** critical 1 · major 0 · minor 2
**Reviewer:** reviewer agent
**Date:** 2026-11-30

## Summary

The library changes (`dismissible`, `#closeIcon`, the headless `close` context, `maskClass` and `ariaLabel`) match OVL-013 and OVL-023 to OVL-025. Their Jest tests assert every Given and Then clause. The only flagged test file, `drawer.component.spec.ts`, renames three tests to add scenario IDs and leaves their assertions unchanged, so no test was weakened. The verdict is `fail` because of one clause in the OVL-026.S1 E2E test. The "Behavior's non-dismissible drawer stays open on a backdrop click" check clicks inside the right-hand panel, not on the backdrop. That assertion would pass even if the demo were dismissible, which breaks Article XI. The fix is one line.

## Findings

### F-01 [critical] The OVL-026.S1 Behavior check never clicks the backdrop

**Where:** `e2e/site/drawer-docs.spec.ts:140` · OVL-026.S1, T002, Article XI
**Problem:** The checkout drawer in the Behavior demo is `position="right"` (`projects/site/src/app/pages/docs/components/demos/drawer-behavior.demo.html:12`). At the test's 1280px viewport, the default `right` variant is `sm:w-96` (`drawer.styles.ts`), so the panel covers x = 896–1280. The test clicks at `page.mouse.click(viewport.width - 20, viewport.height / 2)`, which is x = 1260. That point is inside the panel, so the backdrop never receives the click. The next check, `expect(dialog).toBeVisible()`, would also pass with `[dismissible]="false"` removed from the demo. The scenario's Then clause therefore has no real evidence. Article XI requires each Then clause of a tagged scenario to be asserted. The unit test OVL-013.S4 covers the component mechanism, but it does not cover this demo wiring, which is what OVL-026.S1 asks for.
**Fix:** Click a point on the backdrop outside the panel, for example `page.mouse.click(20, viewport.height / 2)` or `page.locator('.cdk-overlay-backdrop').click({ position: { x: 20, y: 20 } })`. Keep the `waitForTimeout` and the `toBeVisible` check. This edits a test file locked at T002, so it needs `medra task done … --allow-test-edit --reason`.

### F-02 [minor] The `DEFAULT_BACKDROP_CLASS` location differs from the plan and T005, and nothing records it

**Where:** `projects/medra/ui/src/lib/overlay/overlay-defaults.ts:5`, `projects/medra/ui/src/lib/overlay/overlay.service.ts:2` · T005, plan Summary
**Problem:** The plan and T005 say to export `DEFAULT_BACKDROP_CLASS` from `overlay.service.ts` and keep it out of `public-api.ts`. `public-api.ts:8` does `export * from './lib/overlay/overlay.service'`, so following the plan literally would have made the constant public. Moving it to the internal `overlay-defaults.ts` keeps the plan's intent: `public-api.ts` does not export that file, and `drawer.component.ts` imports the constant but does not re-export it. The implementation is correct. The only problem is that `plan.md` and `tasks.md` still describe the old location.
**Fix:** Record the change in the plan, either by updating the Summary sentence and T005's text or by adding a short Decision (D-04). The reason to record is that `export *` would have leaked the constant through the public API.

### F-03 [minor] The Accessibility demo's `aria-controls` points at the content wrapper, not the dialog

**Where:** `projects/site/src/app/pages/docs/components/demos/drawer-accessibility.demo.html:5`, `:13` · OVL-026, plan "Accessibility"
**Problem:** The trigger's `aria-controls="drawer-accessibility-panel"` points at an inner `div` in the projected content. The element it opens is the `role="dialog"` panel, which has no `id` a consumer can set. The docs present this pattern as the one to copy (`drawer-accessibility.txt`). The E2E test only checks that the target element is visible.
**Fix:** Either keep the wrapper and have the prose say that `aria-controls` targets the drawer's content region, or drop `aria-controls` from the demo and the prose and keep `aria-expanded` alone. A later change could add a panel `id` input.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `OVL-013` | `drawer.component.ts` passes `dismissible` as `closeOnBackdropClick`/`closeOnOutsideClick`. Tests: OVL-013.S1 `drawer.component.spec.ts:148`, S2 `:187`, S3 `:321`, S4 `:532`, plus the untagged non-modal outside-click and close-button cases. T003 green | met |
| `OVL-023` | `#closeIcon` outlet inside the labelled button, and `headlessContext` `{ $implicit, close }` that sets `visible` to false. Tests: OVL-023.S1 `drawer.component.spec.ts:589`, S2 `:610`, plus the `$implicit` case. T004 green | met |
| `OVL-024` | `maskClass` merged with `DEFAULT_BACKDROP_CLASS` through `mergeClasses`; the option is left out when empty. Tests: OVL-024.S1 `drawer.component.spec.ts:639`, plus the default-classes case. T005 green | met |
| `OVL-025` | `[attr.aria-label]="ariaLabel()"` on the panel. Tests: OVL-025.S1 `drawer.component.spec.ts:657`, plus the header/no-label case. T005 green | met |
| `OVL-026` | `drawer.page.ts` has the nine sections, `EXAMPLES`, prose, demos, code blocks and the API table, and `drawer.json` lists the new inputs and templates. `e2e/site/drawer-docs.spec.ts:23` covers every clause except Behavior's backdrop click (F-01). T006 green | partial |
