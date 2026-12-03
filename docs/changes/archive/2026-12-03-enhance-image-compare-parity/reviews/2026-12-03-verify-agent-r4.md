# Review: enhance-image-compare-parity — verify

**Stage:** verify
**Verdict:** pass
**Counts:** critical 0 · major 0 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-12-03

## Summary

The only file changed since r3 is `e2e/site/image-compare-touch.spec.ts`, and both edits are authorized and recorded on T010 and T011. r3 F-01 is fixed. The test now loads with `networkidle` and waits for a counted emulated `mousedown` before it asserts focus, so a pass shows that focus survived that event. The CLI marks T011 as `weakening`, but it is a strengthening: both position bounds are still asserted, and the poll now waits on the bound that the start value 50 does not already satisfy. No findings remain, and every requirement is met.

## Findings

None.

## Previous findings (r3)

| r3 finding | Status | Evidence |
|---|---|---|
| F-01 touch E2E could pass before the emulated mousedown | fixed | `e2e/site/image-compare-touch.spec.ts:8`: `waitUntil: 'networkidle'`. `:15-20`: a capture-phase `document` listener counts `mousedown`. The host's `preventDefault()` does not stop propagation, so the emulated event is still counted. `:28-35`: the test polls the count above 0, then calls `toBeFocused()`. Focus changes in the `mousedown` default action, synchronously after dispatch, so it has already happened when the poll's evaluate returns. T010 green; the coordinator reports a 3/3 failure with the host handler removed |

## Test edits audit

| Task | CLI classification | Assessment |
|---|---|---|
| T010 | other (+14/-3) | The 3 removed lines are the fixed `waitForTimeout(300)` wait and the plain `goto`. They are replaced by the sentinel and `networkidle`, so nothing was loosened |
| T011 | weakening (+2/-2) | Before: poll `> 10`, then `expect < 30`. After: poll `< 30` (`:24-26`), then `expect > 10` (`:27`). Both bounds remain. The old poll was satisfied by the start value 50 and so did not wait for the tap; the new one does. This is not a weakening. T011 is green with `--repeat-each=10` |

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `CNT-021` | S1–S10 in `image-compare-parity.spec.ts` (carried from r3); S11 in `image-compare-touch.spec.ts:59-94` (unit, carried from r3) and `e2e/site/image-compare-touch.spec.ts:6-36` (real browser; the emulated `mousedown` is confirmed before the focus check); host `mousedown` handler carried from r3; T001/T005/T008 red, T003/T006/T009/T010/T011 green; suite green; coverage 12/12 | met |
| `CNT-111` | `e2e/site/image-compare-docs.spec.ts:29-125` (carried from r3; not changed since r2) | met |
