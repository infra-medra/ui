# Review: enhance-tooltip-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-12-01

## Summary

T007 resolves all four r1 findings, and each fix has a test in the new `tooltip-review.spec.ts`. No existing test file changed, so no test was weakened, and coverage stays at 11/11. A new minor edge case comes from the F-03 fix. The `autoHide` panel listeners are now attached only when the tooltip was opened by hover. With the default `tooltipEvent: 'both'`, a tooltip first opened by focus and then hovered can no longer be reached with the pointer: leaving the host still schedules a hide, and entering the panel does not cancel it.

### r1 findings

- **r1 F-01 (major), resolved.**
  - `restoreDescribedBy()` (`tooltip.directive.ts:325-346`) now removes only `panelId` from the value the attribute has at close, through `describedByIds()`.
  - The test "keeps a description the host bound while the tooltip was open" binds `email-error` while the tooltip is open and checks that it survives blur.
  - OVL-017.S3 still passes, and plan D-01 was updated to match.
  - One residual remains: a binding that rewrites the attribute while the tooltip is open drops the tooltip id until the next open. r1 marked fixing this as optional, and it is not a finding here.
- **r1 F-02 (minor), resolved.**
  - The sync effect now calls `clearTimers()` and `hide()` whenever the tooltip is disabled or empty, whether or not it is open.
  - `show()` also checks `tooltipDisabled()` and the content again before opening.
  - Two tests check that `openConnected` is never called when the tooltip turns disabled or empty during `showDelay`.
- **r1 F-03 (minor), resolved for the case it named.**
  - A tooltip with `tooltipEvent="focus"` and `[autoHide]="false"` no longer closes when the pointer leaves its panel, and a test covers it.
  - See F-01 below for the side effect of the fix.
- **r1 F-04 (minor), resolved.**
  - The panel TSDoc and `tooltip-custom.txt` now state which classes replace the base ones.
  - They also say a width needs `max-w-none` and a dark-mode background needs its own `dark:` class.

## Findings

### F-01 [minor] With `autoHide` false, a tooltip opened by focus and then hovered closes when the pointer moves onto it

**Where:** `projects/medra/ui/src/lib/tooltip/tooltip.directive.ts:287` (`pointer && !touch && !this.autoHide()`), `:166-180` · OVL-016, task T007
**Problem:** `pointer` is fixed when the tooltip opens. Suppose a host with the default `tooltipEvent: 'both'` and `[autoHide]="false"` is focused with Tab, so the tooltip opens with `pointer = false` and no panel listeners. The user then hovers the host. `onShowTrigger(true)` reaches `show()`, which returns early because `this.handle` exists, so no listeners are attached. When the pointer leaves the host towards the tooltip, `onHoverHide()` schedules `hide()` after `hideDelay`, and entering the panel does not cancel it. The tooltip closes while the host still has focus. Before the fix this path worked, because the listeners were attached for every tooltip not opened by touch. OVL-016 says "With `autoHide` false, moving the pointer from the host onto the tooltip within `hideDelay` SHALL keep it open", and the requirement does not depend on how the tooltip was opened.
**Fix:** Attach the panel listeners whenever hover can trigger the tooltip, instead of tying them to how it was opened: `!touch && !this.autoHide() && this.tooltipEvent() !== 'focus'`. This is the condition r1 suggested, and it still keeps the `tooltipEvent="focus"` case fixed. If the `pointer` flag stays, attach the listeners lazily in `onHoverShow()` when the tooltip is already open. Add an untagged test: focus a `tooltipEvent="both"`, `[autoHide]="false"` host, then fire `mouseenter` on it, `mouseleave` on the host and `mouseenter` on the pane, and check that the tooltip is still open after `hideDelay`.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `OVL-016` | `tooltip-parity.spec.ts:95,110,120,142,157` (S1–S5, carried from r1); `tooltip-review.spec.ts` covers disabled or empty during `showDelay` and the focus-opened pane `mouseleave`; T007 green (jest + build:site + E2E) | met |
| `OVL-017` | `tooltip-parity.spec.ts:169,178,188,203,214` (S1–S5, carried from r1); `tooltip-review.spec.ts` covers a description bound while open being kept on close; T007 green | met |
| `OVL-031` | `e2e/site/tooltip-docs.spec.ts:27` (S1), carried from r1; re-run green in T007 after the `tooltip-custom.txt` rewording | met |
