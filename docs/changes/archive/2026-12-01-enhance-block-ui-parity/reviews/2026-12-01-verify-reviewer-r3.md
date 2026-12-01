# Review: enhance-block-ui-parity — verify

**Stage:** verify
**Verdict:** pass
**Counts:** critical 0 · major 0 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-12-01

## Summary

This round checked the two files changed since r2: `block-ui.component.ts` and the new `block-ui-focus-order.spec.ts`. The r2 F-01 fix is correct. Focus now returns to the original trigger whichever order two full-screen blocks close in. Single-block focus restore (OVL-022.S5) and the destroy path are unchanged in effect. No new findings; every requirement is met.

## Findings

None.

## Verification of r2 F-01 (focus order across full-screen blocks): fixed

- **Opening:** `openFullScreen` saves `restoreFocusTo = document.activeElement` *before* `openGlobalTemplate()`, and opens with `restoreFocus: false`. `OverlayService` therefore no longer refocuses on close (`overlay/overlay.service.ts:355`), and the component handles focus on its own.
- **Closing oldest first (A, then B):**
  - Closing A removes it from `state.open`.
  - `state.open[index]` is then B, the block opened right after A. B's `restoreFocusTo` was A's panel and becomes A's origin, the trigger.
  - Focus goes to the top remaining panel, B's.
  - When B closes, the registry is empty, so the entry is deleted, focus goes to the trigger and `body` gets its earlier `aria-busy` back.
- **Closing newest first (B, then A):** B is last, so no newer block inherits from it. Focus goes to A's panel, and A then restores the trigger.
- **Three blocks:** with A, B and C, closing the middle block B hands B's origin (by then the trigger, or A's panel if A is still open) to C. Hand-offs chain correctly for any close order, because each block's saved origin always points either outside every overlay or at the panel of the block opened just before it.
- **Tests:** `block-ui-focus-order.spec.ts` covers both orders and ends each with `expect(document.activeElement).toBe(trigger)`. The reverse-order case also asserts that focus sits in the remaining panel in between. The TDD pre-check confirms T007 is `red` and T008 `green`.
- **Prose:** the TSDoc ("focus returns to where it was, or, while another full-screen block is still open, to that block's mask"), `block-ui-full-screen.txt` and the changeset now match the code in every close order.

## Regression checks

- **Single block (OVL-022.S5):** the origin is saved before attach, so it is the focused button. On close, the block is spliced out, no block remains, and `restoreFocusTo.focus()` runs. The locked S5 test in `block-ui-parity.spec.ts`, which asserts `document.activeElement === trigger`, is unchanged and the suite is green.
- **Destroy path:**
  - `ngOnDestroy` → `closeFullScreen()` takes the same path: the overlay is closed, the block leaves the registry, the next block inherits its origin, and `body` is restored when no block remains.
  - The r1 destroy test still asserts that the overlay and `aria-busy` are removed.
  - `restoreFocusTo` is cleared on close, so the component keeps no element reference after it is destroyed.
- **Fallback for a block missing from the registry:** it focuses its own origin and returns, so focus is never left stranded. Normal flow does not reach this branch.
- **Registry leaks:** the r2 analysis still applies. The entry is deleted when the last block closes, and both spec files' cleanup plus TestBed teardown leave `state.open` empty.
- **Earlier evidence:** the r1/r2 fixes in files this round did not change (tabbable panel, backdrop class swap, inline-static target, `afterRenderEffect`) are carried from r2.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `OVL-036` | carried from r2: `e2e/site/block-ui-docs.spec.ts:8-81` (OVL-036.S1); block-ui E2Es pass, and the full site E2E rerun is reported separately by the implementer | met |
| `OVL-022` | `block-ui-parity.spec.ts:100-198` (S1–S6, unchanged), `block-ui-review.spec.ts` (carried from r2), `block-ui-focus-order.spec.ts` (both close orders return focus to the trigger), `e2e/site/block-ui-focus.spec.ts` (carried from r2); suite green; TDD evidence complete (8 tasks) | met |
