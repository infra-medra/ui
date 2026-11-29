# Review: enhance-toggle-button-parity — verify

**Stage:** verify
**Verdict:** fail
**Counts:** critical 1 · major 0 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-11-29

## Summary

The implementation of `checked = model(false)` on `ToggleButtonComponent`, the `.changeset/toggle-button-parity.md` changeset, the 10 PrimeNG parity documentation sections, and the Playwright E2E suite are complete and green. However, the scenario test `[CHO-101.S1]` does not assert the `styling` clause required by `CHO-101.S1` ("`aria-pressed`, label, styling, and the bound `checked` model stay synchronized"), violating Constitution Article XI without Complexity Tracking.

## Findings

### F-01 [critical] Scenario test `[CHO-101.S1]` omits the `styling` assertion

**Where:** `projects/medra/ui/src/lib/toggle-button/toggle-button.component.spec.ts:218-259` · `CHO-101.S1` / Article XI
**Problem:** Scenario `CHO-101.S1` specifies: "Then `aria-pressed`, label, styling, and the bound `checked` model stay synchronized." Test `[CHO-101.S1]` asserts `aria-pressed`, `textContent?.trim()` (label), `twoWay()`, and `currentActive()`, but never asserts button styling (`className` reflecting pressed `bg-brand-500` vs. unpressed `border-surface-300`), which violates Constitution Article XI without Complexity Tracking in `plan.md`.
**Fix:** In `projects/medra/ui/src/lib/toggle-button/toggle-button.component.spec.ts` inside `[CHO-101.S1]`, assert `buttons[0].className` and `buttons[1].className` contain `'bg-brand-500'` when checked and `'border-surface-300'` when unchecked across the initial, click-toggled, and programmatic-update checks, then re-run `npx jest projects/medra/ui/src/lib/toggle-button/toggle-button.component.spec.ts`.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `CHO-101` | `projects/medra/ui/src/lib/toggle-button/toggle-button.component.ts:75-111`, `projects/medra/ui/src/lib/toggle-button/toggle-button.component.spec.ts:218-259` (asserts `aria-pressed`, label, and bound model; missing `styling` assertion), `e2e/site/toggle-button-docs.spec.ts:146-148`, `tasks.md` (`T001`–`T004` green) | partial |
