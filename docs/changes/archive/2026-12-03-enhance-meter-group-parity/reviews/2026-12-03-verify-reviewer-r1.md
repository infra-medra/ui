# Review: enhance-meter-group-parity — verify

**Stage:** verify
**Verdict:** fail
**Counts:** critical 1 · major 1 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-12-03

## Summary

The MeterGroup documentation page (`meter-group.page.ts`), all nine demo components, heading-free section prose files, API reference, registered `mini` icons in `app.config.ts`, and authorized removal of `SITE-021.S4` from `e2e/site/component-toc.spec.ts` implement `FBK-027`, with CLI pre-checks reporting `suite: green`, `1/1` scenario coverage, and valid TDD evidence (`T001`–`T003`). Verification still fails because `e2e/site/meter-group-docs.spec.ts` omits required `FBK-027.S1` clause assertions (proportional segment widths in Multiple, and `verticalHeight`/three-segment stacking in Vertical) in violation of Constitution Article XI, while `meter-group-template.demo.html` uses undefined `text-primary-*` classes that emit zero CSS in the compiled site stylesheet (`text-primary-600`/`text-primary-400`) alongside raw Tailwind palette colors without dark-mode variants. Note that `git diff abb0287` also contains uncommitted working-tree changes from six previously archived changes (`enhance-avatar-parity`, `enhance-avatar-group-parity`, `enhance-badge-parity`, `enhance-chip-parity`, `enhance-overlay-badge-parity`, and `enhance-tag-parity`).

## Findings

### F-01 [critical] `e2e/site/meter-group-docs.spec.ts` omits proportional-width and `verticalHeight`/three-segment stacking assertions for `FBK-027.S1`

**Where:** `e2e/site/meter-group-docs.spec.ts:84-100,128-136` · FBK-027.S1 / Constitution Article XI
**Problem:** Constitution Article XI requires every test tagged `// @scenario FBK-027.S1` (`e2e/site/meter-group-docs.spec.ts:18-19`) to assert each clause of the scenario, yet two clauses lack assertions:
1. **Multiple (`lines 84-100`):** Scenario `FBK-027.S1` requires *"Multiple shows multiple severity segments with proportional widths and default palette rotation"* (`docs/changes/enhance-meter-group-parity/specs/feedback-and-status/spec.md:16`). Lines 84–100 assert segment counts (`4` and `3`) and distinct computed `backgroundColor` values (`new Set(firstColors).size` = `4`, `new Set(rotatedColors).size` = `3`), but never measure or assert segment widths or proportions against each track (`42%`/`28%`/`11%`/`6%` and `30%`/`25%`/`15%`), so equal-width or zero-width segments would still pass.
2. **Vertical (`lines 128-136`):** Scenario `FBK-027.S1` requires *"Vertical shows `orientation="vertical"` with `verticalHeight` stacking"*. `projects/site/src/app/pages/docs/components/demos/meter-group-vertical.demo.html:1` sets `verticalHeight="10rem"` (`160px`, distinct from the `'12rem'`/`192px` default) and `meter-group-vertical.demo.ts:10-14` renders three segments (`42`, `28`, `11`). Lines 131–135 check only `verticalTrackBox!.height > verticalTrackBox!.width` and `vSeg0!.y < vSeg1!.y`, omitting any assertion for `verticalTrackBox!.height` matching `10rem`, the third segment stacking (`vSeg1!.y < vSeg2!.y`), or proportional segment heights.
**Fix:** With user authorization (`--allow-test-edit`) or updated test coverage in `e2e/site/meter-group-docs.spec.ts`, assert proportional segment `boundingBox().width / trackBox.width` ratios (`[0.42, 0.28, 0.11, 0.06]` and `[0.30, 0.25, 0.15]`) for both meters in `app-meter-group-multiple-demo`, and in `app-meter-group-vertical-demo` assert `verticalTrackBox!.height` matches `10rem` (`~160px`), all three segments stack vertically (`vSeg0!.y < vSeg1!.y && vSeg1!.y < vSeg2!.y`), and their heights match `[0.42, 0.28, 0.11]` of `verticalTrackBox!.height`.

### F-02 [major] `meter-group-template.demo.html` uses undefined `text-primary-*` tokens and raw Tailwind colors without dark variants

**Where:** `projects/site/src/app/pages/docs/components/demos/meter-group-template.demo.html:10-11,27` · FBK-027 / Constitution Article II
**Problem:**
1. Line 27 styles the `#icon` template wrapper with `text-primary-600 dark:text-primary-400`. `projects/medra/ui/src/styles/tailwind-theme-medraui.css:18-28` defines `--color-brand-50` through `--color-brand-950` as the primary color ramp (not `primary-*`), and `docs/learnings.md` L-008 records that unknown Tailwind color classes emit zero CSS. Inspecting the compiled site CSS (`projects/site/dist/analog/public/assets/*.css`) confirms `text-primary-600` and `text-primary-400` produce `0` rules (while `text-brand-600` and `text-brand-400` are emitted), leaving the custom `#icon` template unstyled in both light and dark modes.
2. Lines 10–11 style the `#meter` segments with raw Tailwind palette utilities `[class.bg-sky-500]` and `[class.bg-emerald-500]` with no `.dark` variants instead of MedraUi semantic design tokens (`bg-info-500 dark:bg-info-400`, `bg-success-500 dark:bg-success-400`, or `bg-brand-500 dark:bg-brand-400`).
**Fix:** Replace `text-primary-600 dark:text-primary-400` on line 27 with `text-brand-600 dark:text-brand-400`, replace `bg-sky-500` / `bg-emerald-500` on lines 10–11 with MedraUi tokens including `.dark` variants (`bg-info-500 dark:bg-info-400` and `bg-success-500 dark:bg-success-400`), and rebuild `projects/site`.

### F-03 [minor] `Min and Max` proportion tolerance is too wide and `Icon` omits a `mini` variant check

**Where:** `e2e/site/meter-group-docs.spec.ts:104-105,125` · FBK-027.S1 / Constitution Article XI
**Problem:**
1. **Min and Max (`line 125`):** `expect(minmaxSegBox!.width / minmaxTrackBox!.width).toBeCloseTo(0.5, 1)` allows a `±0.05` window (`[0.45, 0.55)`). For `value=120`, `min=20`, `max=220` (`meter-group-minmax.demo.ts:10`, `meter-group-minmax.demo.html:1`), the expected ratio is `0.50`, whereas an unshifted `min=0` calculation (`Math.round((120 / 220) * 100) = 55%`) sits at the `0.55` boundary (`~0.5488 < 0.55` on a `512px` track) and can pass even if `min` is ignored.
2. **Icon (`lines 104-105`):** Checks `iconDemo.locator('med-icon svg')` has count `4` without asserting `variant="mini"` (or `viewBox="0 0 20 20"` inside legend `li` items) for *"Icon shows legend items with `mini` icons"*.
**Fix:** Tighten line 125 to `toBeCloseTo(0.5, 2)` and assert `iconDemo.locator('li med-icon[variant="mini"] svg[viewBox="0 0 20 20"]')` has count `4`.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `FBK-027` | Page wiring in `projects/site/src/app/pages/docs/components/meter-group.page.ts:40-181`, demos in `projects/site/src/app/pages/docs/components/demos/meter-group-*.demo.*`, prose in `projects/site/src/content/docs/meter-group-*.txt`, API table in `projects/site/src/content/api/meter-group.json:1-107`, registered `mini` icons in `projects/site/src/app/app.config.ts:108,121,134-137`, authorized `SITE-021.S4` removal in `e2e/site/component-toc.spec.ts:1-71` (with all 86 component pages passing `[examples]`), tasks `T001`–`T003` (`docs/changes/enhance-meter-group-parity/tasks.md:7-12`), and CLI pre-checks (`suite: green`, `1/1` scenario coverage); fails Constitution Article XI and Article II in `e2e/site/meter-group-docs.spec.ts:84-100,125,128-136` and `projects/site/src/app/pages/docs/components/demos/meter-group-template.demo.html:10-11,27` (`F-01`–`F-03`) | partial |
