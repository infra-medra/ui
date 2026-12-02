# Review: enhance-scroll-panel-parity — verify

**Stage:** verify
**Verdict:** pass
**Counts:** critical 0 · major 0 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-12-02

## Summary

All three round-1 findings are fixed, I found no new issues, and both requirements stay met.

- **F-01:** the TSDoc (`scroll-panel.component.ts:26-30`), the changeset and `scroll-panel-custom.txt` now tell consumers to pass the thumb as a class pair with a `dark:` partner, or to use `style`. `scroll-panel-review.spec.ts` asserts that such a pair replaces both surface defaults.
- **F-02:** the review spec checks that ArrowDown typed in an inner `<input>` is not default-prevented and does not scroll. The new `e2e/site/scroll-panel-focus.spec.ts` checks that `box-shadow` is `none` before focus and not `none` after Tab. That E2E catches a dropped ring: if `mergeClasses` drops the width class, `ring-brand-500` and `ring-inset` alone produce no box-shadow.
- **F-03:** `onKeydown` now returns early for default-prevented events and for Alt, Ctrl or Meta keys. A `toStep` transform maps `0`, negative values and `NaN` to `null`, and each case has a test that would have failed against the round-1 code. The default-prevented case also covers nested step panels, because the inner panel's `preventDefault` now stops the outer panel.

`plan.md` ("Scrollbar properties") still shows the single-class override example. It is an approved gate document and no code or docs follow it, so this is noted here and not raised as a finding.

## Findings

None.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `DAT-023` | `scroll-panel-parity.spec.ts` DAT-023.S1-S5 (carried from r1); new `scroll-panel-review.spec.ts` covers the editable target, modifier keys, default-prevented events, non-positive or non-finite `step` and the thumb override pair; T005 red, T006 green; suite green | met |
| `DAT-094` | `e2e/site/scroll-panel-docs.spec.ts` DAT-094.S1 (carried from r1); new `e2e/site/scroll-panel-focus.spec.ts` focus-ring guard; T006 green | met |
