# Review: enhance-galleria-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 1 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-11-28

## Summary

The implementation and tests satisfy all three scenarios (`CNT-100.S1`, `CNT-101.S1`, `CNT-102.S1`), TDD red/green evidence is intact, and the `component-toc.spec.ts` edit merely updates `NO_EXAMPLES_URL` to `/docs/components/carousel` now that Galleria lists examples. One major finding remains: `showIndicatorsOnItem="false"` hides indicators completely instead of rendering them outside the main item container, and one minor finding notes that `[CNT-100.S1]` does not explicitly assert `group-focus-within:opacity-100`.

## Findings

### F-01 [major] `showIndicatorsOnItem="false"` hides indicators instead of rendering them outside the item

**Where:** `projects/medra/ui/src/lib/galleria/galleria.component.ts:87` · `REQ CNT-101`
**Problem:** `REQ CNT-101` specifies support for `showIndicatorsOnItem`, and `GalleriaComponent` declares `showIndicatorsOnItem = input(true, { transform: booleanAttribute })`, but the template only renders indicators inside `@if (showIndicators() && items().length > 1 && showIndicatorsOnItem())`. When `showIndicators` is `true` and `showIndicatorsOnItem` is `false`, no indicators are rendered anywhere, and no test covers `showIndicatorsOnItem="false"`.
**Fix:** Render the indicator strip outside `[class]="mainAreaClass"` when `showIndicators() && items().length > 1 && !showIndicatorsOnItem()`, and add a unit test in `projects/medra/ui/src/lib/galleria/galleria.component.spec.ts` verifying indicators render outside the main item area when `showIndicatorsOnItem` is `false`.

### F-02 [minor] `[CNT-100.S1]` does not assert `group-focus-within:opacity-100`

**Where:** `projects/medra/ui/src/lib/galleria/galleria.component.spec.ts:360` · `CNT-100.S1`
**Problem:** `CNT-100.S1` requires `group-hover` / `group-focus-within` visibility classes on hover-only navigators, and Constitution Article XI requires scenario-tagged tests to assert every clause. The test asserts `group-hover:opacity-100` on `prevBtn.className` but omits `group-focus-within:opacity-100`.
**Fix:** Add `expect(prevBtn.className).toContain('group-focus-within:opacity-100');` in `[CNT-100.S1]`.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `CNT-100` | `projects/medra/ui/src/lib/galleria/galleria.component.spec.ts:349` (`[CNT-100.S1]`), `T001` (red), `T003` (green) | met |
| `CNT-101` | `projects/medra/ui/src/lib/galleria/galleria.component.spec.ts:368` (`[CNT-101.S1]`), `T001` (red), `T003` (green) | met |
| `CNT-102` | `projects/medra/ui/src/lib/galleria/galleria.component.spec.ts:397` (`[CNT-102.S1]`), `T001` (red), `T003` (green) | met |
