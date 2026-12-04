# Review: enhance-tooltip-parity — verify

**Stage:** verify
**Verdict:** pass
**Counts:** critical 0 · major 0 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-12-01

## Summary

T008 resolves the one finding from r2, and no new problem appears in the code that changed. The `autoHide` panel listeners are now attached for every tooltip not opened by touch that has `autoHide` false and `tooltipEvent !== 'focus'`, however it opened (`tooltip.directive.ts:290`). A tooltip opened by focus and then hovered can now be reached with the pointer. All three requirements are met, coverage stays at 11/11, and no test was weakened.

### r2 findings

- **r2 F-01 (minor), resolved.**
  - The `pointer` flag is gone. The attach condition is now `!touch && !this.autoHide() && this.tooltipEvent() !== 'focus'`, which is the condition suggested in r1 and r2.
  - The new `tooltip-focus-hover.spec.ts` focuses a host with `tooltipEvent: 'both'` and `[autoHide]="false"`, hovers it, leaves the host and enters the pane, then checks the tooltip is still open after 1000 ms. That covers the OVL-016 clause "moving the pointer from the host onto the tooltip within `hideDelay` SHALL keep it open" on the focus-then-hover path.
  - The r1 F-03 test in `tooltip-review.spec.ts` (`tooltipEvent: 'focus'`, pane `mouseleave` keeps the tooltip open) still holds, because `'focus'` is excluded from the attach condition.
  - The class TSDoc "autoHide" paragraph now describes both paths.

### Consistency checked

With `tooltipEvent: 'both'`, a pointer leaving the panel closes a tooltip that was opened by focus. This matches the existing behavior for a pointer leaving the host in the same mode (`onHoverHide()`), so it is not a new behavior and not a finding.

## Findings

None.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `OVL-016` | `tooltip-parity.spec.ts:95,110,120,142,157` (S1–S5) and the `tooltip-review.spec.ts` cases, carried from r2; `tooltip-focus-hover.spec.ts` (focus then hover onto the pane); T008 green (jest + build:site + E2E) | met |
| `OVL-017` | `tooltip-parity.spec.ts:169,178,188,203,214` (S1–S5) and the `tooltip-review.spec.ts` description-binding case, carried from r2; code not changed in r3 apart from the `aria-describedby` paragraph of the class TSDoc | met |
| `OVL-031` | `e2e/site/tooltip-docs.spec.ts:27` (S1), carried from r2; re-run green in T008 | met |
