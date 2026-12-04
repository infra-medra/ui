# Review: enhance-tooltip-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 1 · minor 3
**Reviewer:** reviewer agent
**Date:** 2026-12-01

## Summary

All three requirements are implemented. Every scenario is cited by a test that asserts its Given and Then clauses, the TDD evidence is complete and no test was weakened. The constitution gates hold. The most important finding (F-01) is in the `aria-describedby` save and restore: it takes a snapshot at open and writes it back at close. If the host's own description changes while the tooltip is open, for example when a validation error id gets bound on an input that has a focus tooltip, the close writes back the stale value and the new description is lost. Angular will not rewrite the binding afterwards, so it stays lost. The remaining findings are minor: a disabled tooltip can open briefly from a pending show, the hover listeners on the panel can close a focus-only tooltip, and the docs overstate what `tooltipClass` overrides.

## Findings

### F-01 [major] Restoring the snapshot at close discards a description the host changed while the tooltip was open

**Where:** `projects/medra/ui/src/lib/tooltip/tooltip.directive.ts:325-340` · OVL-017, plan D-01
**Problem:** `addDescribedBy()` saves `aria-describedby` when the tooltip opens. `restoreDescribedBy()` then writes that saved value back, or removes the attribute when it was `null`, without looking at what the attribute holds at close. Take a host whose description is bound, such as `<input medInputText medTooltip="…" tooltipEvent="focus" [attr.aria-describedby]="invalid() ? 'err' : null">`, which is the field-with-rules case shown in the Triggers demo:
1. On focus the directive saves `null` and sets the attribute to the tooltip id.
2. While the user types, `invalid()` becomes true and Angular writes `err`. This drops the tooltip id from the description while the tooltip is still open.
3. On blur, `restoreDescribedBy()` sees a saved value of `null` and removes the attribute.

Angular only writes an attribute binding when its value changes, so `err` is not written again. The error message stays disconnected from the field until `invalid()` flips again. D-01 says the host's description "must survive both while the tooltip is open and after it closes", and this sequence breaks the "after it closes" part for any dynamic description. Tests miss it because both OVL-017.S3 and the untagged test use a static attribute.
**Fix:** In `restoreDescribedBy()`, stop writing back the snapshot. Read the current attribute, remove only the `this.panelId` token, and remove the attribute only when no tokens are left. This still returns `"hint"` for OVL-017.S3 and leaves no attribute when the host had none. Optionally, re-append the panel id if the host rewrites the attribute while open (a `MutationObserver` that runs only while open), so the tooltip stays described. Add an untagged test in `tooltip-parity.spec.ts` that changes the host's bound `aria-describedby` while the tooltip is open and checks the new value after close. The spec file is locked, so this needs `--allow-test-edit`, or the test can go in a new file.

### F-02 [minor] A pending show still opens after `tooltipDisabled` turns true or the content empties

**Where:** `projects/medra/ui/src/lib/tooltip/tooltip.directive.ts:146-161`, `:254-258` · OVL-016
**Problem:** The sync effect returns early when the tooltip is not open, so it never cancels a `showTimeoutId` that is still waiting. `show()` also does not check `tooltipDisabled()` or the content again. If either changes during `showDelay` (700 ms in the Timing demo), the timeout still opens the overlay with a `true` disabled flag or `''` content. The panel is attached and `aria-describedby` is set, and the next change-detection pass runs the effect and closes it, so the user may see a brief flash. OVL-016 says it "SHALL NOT show when `tooltipDisabled` is true or content is empty".
**Fix:** In the effect, call `this.clearTimers()` whenever `disabled || !content`, whether or not the tooltip is open. Also add a guard at the top of `show()`: `if (this.handle || this.tooltipDisabled() || !this.medTooltip()) return;`.

### F-03 [minor] With `autoHide` false, the panel's `mouseleave` closes a tooltip opened only by focus

**Where:** `projects/medra/ui/src/lib/tooltip/tooltip.directive.ts:289`, `:310-322` · OVL-016
**Problem:** `keepOpenWhileHovered()` is attached for every tooltip not opened by touch, including keyboard-opened ones and those with `tooltipEvent: 'focus'`. With `tooltipEvent: 'focus'`, `onHoverHide()` deliberately ignores the host's `mouseleave`. Yet if the pointer crosses the panel and leaves it, the `leave` handler schedules `hide()`, so the tooltip closes while focus is still on the host. That contradicts the trigger restriction in OVL-016 ("`tooltipEvent` of `hover` or `focus` SHALL restrict the trigger").
**Fix:** Attach the panel listeners only when hover is an active trigger: `!touch && !this.autoHide() && this.tooltipEvent() !== 'focus'`. Add an untagged test that opens a `tooltipEvent="focus"` tooltip with `[autoHide]="false"`, dispatches `mouseenter` and `mouseleave` on the pane, and checks that it stays open.

### F-04 [minor] The docs say a consumer width or color "replaces the default", but `w-*` does not override `max-w-xs` and `bg-*` does not override `dark:bg-surface-700`

**Where:** `projects/site/src/content/docs/tooltip-custom.txt:1`, `projects/medra/ui/src/lib/tooltip/tooltip-panel.component.ts:10-12` (class TSDoc), `projects/medra/ui/src/lib/tooltip/tooltip.directive.ts:109` · OVL-017, plan D-04
**Problem:** `mergeClasses` (tailwind-merge) only drops base classes that belong to the same class group. `w-*` and `max-w-*` are different groups, so a `tooltipClass` of `w-96` (24rem) is still capped at 20rem by `max-w-xs`. That is why both demos also pass `max-w-none`, which the prose never explains. Likewise, `bg-primary-600` replaces `bg-surface-900` but not `dark:bg-surface-700`, so dark mode keeps the default background. The plan summary describes this accurately ("replaces the default `max-w-xs` cap only where Tailwind classes conflict"), but the user-facing prose ("a width, padding or color you pass replaces the default instead of competing with it") and the panel TSDoc ("a consumer width or color replaces the default") promise more than the code does.
**Fix:** Reword `tooltip-custom.txt` and the panel TSDoc. Say that classes in the same Tailwind group replace the default, that a width larger than `max-w-xs` also needs `max-w-none` (or a `max-w-*`), and that a background color also needs its `dark:` variant. Optionally, note `max-w-none` in the `tooltipClass` input TSDoc.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `OVL-016` | `tooltip-parity.spec.ts:95,110,120,142,157` (S1–S5); untagged empty-content and touch-lifecycle tests; T001 red, T004 green; the remaining clauses (delays, `tooltipEvent`, destroy) are covered by the unchanged `tooltip.directive.spec.ts` | met |
| `OVL-017` | `tooltip-parity.spec.ts:169,178,188,203,214` (S1–S5); untagged no-leftover `aria-describedby` and fallback offset tests; T001 red, T003 and T005 green; E2E checks real placement and width (`e2e/site/tooltip-docs.spec.ts`) | met |
| `OVL-031` | `e2e/site/tooltip-docs.spec.ts:27` (S1: eight anchors in "On this page", prose/demo/code counts, per-section behavior, no console errors); T002 red, T006 green | met |
