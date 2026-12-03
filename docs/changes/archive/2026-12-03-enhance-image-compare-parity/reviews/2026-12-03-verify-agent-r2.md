# Review: enhance-image-compare-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-12-03

## Summary

All five r1 findings are resolved, and the test edits are authorized and recorded on T007. The E2E focus-ring check can now fail: it takes a no-ring baseline after `blur()`, then checks `:focus-visible` and a ` 0px 0px 0px 1px` layer after ArrowRight. The new CNT-021.S11 passes with red evidence (T005) before its green task (T006). The verdict is `pass-with-findings` for one minor issue: in a real browser, the compatibility `mousedown` that follows a touch tap probably takes focus back off the handle that the tap just focused.

## Findings

### F-01 [minor] A touch tap focuses the handle, but the compatibility mousedown that follows probably blurs it

**Where:** `projects/medra/ui/src/lib/image-compare/image-compare.component.ts` `onPointerDown` (touch branch) and `onPointerUp` → `startDrag` · CNT-021 ("A touch SHALL move the divider and focus the handle only once it moves more horizontally than vertically, or lifts without moving")
**Problem:** For touch, `onPointerDown` deliberately leaves the default alone. On a tap, `onPointerUp` calls `startDrag`, which moves the divider and calls `handle.focus()`. Because neither the pointer nor the touch default was cancelled, browsers then dispatch the compatibility `mousedown`/`mouseup`/`click` for the tap on the tapped target, which is the host or an image. Neither is focusable. A `mousedown` on a non-focusable target clears focus, the same mechanism that closes the on-screen keyboard when a user taps outside an input. So after a tap the handle is most likely no longer focused. jsdom does not emulate compatibility mouse events, so `image-compare-touch.spec.ts:93` cannot catch this. CNT-021.S11 does not assert focus after a tap, so no scenario fails, but the delta text and the TSDoc describe the tap as focusing the handle. A real-touch run was not possible here, because no server could be started.
**Fix:** Stop the compatibility mouse events from moving focus. The simplest option is a host `(mousedown)` handler that calls `preventDefault()` when not disabled. The host is already `select-none`, and the mouse path already cancels `pointerdown`, so this changes nothing else. Another option is to call `preventDefault()` on the `touchend` of a recognised tap. Then add a Playwright case with `hasTouch: true` that calls `page.touchscreen.tap()` on the Basic demo and asserts both the jumped `aria-valuenow` and `toBeFocused()`. If tap focus is not wanted, reword the delta and the TSDoc to say a tap only moves the divider.

## Previous findings (r1)

| r1 finding | Status | Evidence |
|---|---|---|
| F-01 vacuous focus-ring E2E check | fixed | `e2e/site/image-compare-docs.spec.ts:71-84`: `ringLayer = / 0px 0px 0px 1px/`, negative baseline after `blur()`, then `:focus-visible` and the ring layer polled after ArrowRight. Only the ring layer can have a 1px spread (`calc(--focus-ring-width + --tw-ring-offset-width)`; the shadow layers are `0px 10px 15px -3px` and `0px 4px 6px -4px`). T007 records the authorized edit (`+7/-3`; the removed lines are the vacuous poll) and green evidence |
| F-02 touch scroll jumps the divider | fixed | `TOUCH_SLOP` 8px direction latch in `onPointerMove`, tap in `onPointerUp`, and a separate `onPointerCancel` that clears `touchStart`. CNT-021.S11 and D-03 were added; T005 is red and T006 green. The vertical case also proves that the latch holds after a later horizontal move (`touch spec:67`). See the new F-01 for the tap focus |
| F-03 Responsive plan drift | fixed | `plan.md:25` now describes `w-64` with `md` full width |
| F-04 unasserted focused-handle Given | fixed | `image-compare-parity.spec.ts`: S2 and S10 assert `document.activeElement` is the slider, and S10 also asserts the starting 50. The edit is additive (`+3/-0`), authorized on T007 |
| F-05 changeset and prose wording | fixed | `.changeset/image-compare-parity.md` no longer says "again" and describes vertical swipe, horizontal drag and tap; `image-compare-accessibility.txt` lists ArrowDown/ArrowUp |

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `CNT-021` | S1–S10 in `image-compare-parity.spec.ts:113-260` (S2/S10 strengthened, S1 and S3–S9 carried from r1 with no weakening); S11 in `image-compare-touch.spec.ts:59-94`; T001/T005 red, T003/T006 green; `image-compare.component.spec.ts` unchanged against 7d0fe1b; suite green; coverage 12/12. The tap-focus clause in a real browser is the minor F-01 | met |
| `CNT-111` | `e2e/site/image-compare-docs.spec.ts:29-125`, every Then clause asserted, including the now-discriminating focus-ring check; T002 red, T004 and T007 green. Demos and prose carried from r1, with the Responsive plan line reconciled | met |
