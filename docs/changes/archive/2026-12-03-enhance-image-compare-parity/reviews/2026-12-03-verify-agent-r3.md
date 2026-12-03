# Review: enhance-image-compare-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-12-03

## Summary

r2 F-01 is fixed. The host now prevents the default of `mousedown` unless disabled, so the mouse events a browser emulates after a tap can no longer move focus off the handle. The new real-browser test `e2e/site/image-compare-touch.spec.ts` covers the strengthened CNT-021.S11 clause, with red evidence (T008) before green (T009). One minor finding remains: the new E2E waits a fixed 300 ms instead of confirming that the emulated `mousedown` happened. That would explain the one red-state run that exited 0, since the test can pass before the event it guards against has arrived.

## Findings

### F-01 [minor] The touch E2E can pass before the emulated mousedown arrives

**Where:** `e2e/site/image-compare-touch.spec.ts:8`, `:22-24` · CNT-021.S11 ("…leaves the handle focused, in a real browser too"), T008
**Problem:** The test focuses on the "leaves the handle focused" clause, which only means something after the browser's emulated `mousedown` has run. It waits `page.waitForTimeout(300)` and then calls `toBeFocused()`. If the gesture's mouse events arrive later than 300 ms, or are not generated at all (for example, when the tap lands before hydration or the gesture is not recognised as a tap), the handle is still focused from `pointerup`, and the assertion passes without exercising the fix. The coordinator reports that one run in the red state (before T009) exited 0 and could not be reproduced. That run is direct evidence that the check can pass vacuously. The page is also loaded without `waitUntil: 'networkidle'`, unlike `image-compare-docs.spec.ts:41`, which leaves room for a tap before hydration. The test currently passes, so this is a reliability gap rather than a missing requirement.
**Fix:** With the user's authorization for the locked file, replace the fixed wait with a sentinel that proves the emulated event ran. Before the tap, register `await page.evaluate(() => { (window as any).__md = 0; document.addEventListener('mousedown', () => (window as any).__md++, true); })`. After the tap, call `await expect.poll(() => page.evaluate(() => (window as any).__md)).toBeGreaterThan(0)`, then `toBeFocused()`. Also load the page with `{ waitUntil: 'networkidle' }`. With both changes, a pass shows that focus survived the emulated `mousedown`, and a run without the event fails instead of passing.

## Previous findings (r2)

| r2 finding | Status | Evidence |
|---|---|---|
| F-01 tap focus lost to the emulated mousedown | fixed | `image-compare.component.ts:63` host `(mousedown)` → `onMouseDown`, which calls `preventDefault()` unless disabled (`:285-290`); TSDoc updated; delta and S11 Then now require it; D-03 extended; T008 red ("Expect 'toBeFocused' … waiting"), T009 green. The mouse path is unaffected: it already cancels `pointerdown`, which suppresses the compatibility `mousedown`, and the host is `select-none` |

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `CNT-021` | S1–S10 carried from r2 (`image-compare-parity.spec.ts`, unchanged since r2); S11 in `image-compare-touch.spec.ts:59-94` (unit, carried from r2) and `e2e/site/image-compare-touch.spec.ts:6-25` (real browser, new); T001/T005/T008 red, T003/T006/T009 green; `image-compare.component.spec.ts` unchanged against 7d0fe1b; suite green; `medra coverage` 12/12. F-01 is a reliability gap in the new E2E, not a missing clause | met |
| `CNT-111` | `e2e/site/image-compare-docs.spec.ts:29-125`, not changed since r2; T009 re-ran it green (carried from r2) | met |
