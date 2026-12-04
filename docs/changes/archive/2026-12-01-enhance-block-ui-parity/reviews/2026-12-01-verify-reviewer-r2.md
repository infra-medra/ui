# Review: enhance-block-ui-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-12-01

## Summary

This round checked the six files changed since r1. All five r1 findings are fixed, each with a test, and no locked test was weakened. One minor issue remains in the new full-screen registry. When two full-screen blocks close in the order they opened, the second one sends focus back to the first block's panel, which no longer exists. Focus then ends up on `body` instead of the original trigger, contrary to "focus returns to where it was". The destroy path and the registry do not leak.

## Findings

### F-01 [minor] When full-screen blocks close oldest first, focus is lost instead of going back to the trigger

**Where:** `projects/medra/ui/src/lib/block-ui/block-ui.component.ts` (`openFullScreen`, `closeFullScreen`), `projects/medra/ui/src/lib/block-ui/block-ui-review.spec.ts` (the "keeps body busy and focus in the remaining mask" test) · OVL-022
**Problem:** `OverlayService` sets each overlay's `previouslyFocused` to `document.activeElement` right after `attach()`.
1. Block A opens. Its `previouslyFocused` is the trigger, and A then focuses its own panel.
2. Block B opens. Its `previouslyFocused` is A's panel.
3. A unblocks first. `close()` sends focus to the trigger, and the registry then moves it to B's panel. This part is correct.
4. B unblocks. `close()` calls `focus()` on A's panel, which `overlayRef.dispose()` has already removed from the DOM, so the call does nothing. B's panel has also just been removed, so `document.activeElement` falls back to `body`.

Keyboard and screen-reader users lose their place. The TSDoc ("focus returns to where it was"), `block-ui-full-screen.txt` and the changeset ("focus is restored afterwards") all claim otherwise. The new two-block test stops after `second.set(false)` with an `aria-busy` check and never asserts where focus went.
**Fix:**
- In `openFullScreen`, record the element focused before opening.
- Pass `restoreFocus: false`, and restore focus in `closeFullScreen` yourself.
- When the block that closes is not the top one, give its recorded element to the block opened right after it. That block then inherits A's trigger in place of A's panel.
- At the end of the two-block test, add `expect(document.activeElement).toBe(trigger)`.

## Verification of r1 findings

- **r1 F-01 (focus trap): fixed.**
  - The panel is `tabindex="0"`, so the CDK region boundary resolves to it and both anchors send focus back to it.
  - `e2e/site/block-ui-focus.spec.ts` presses Tab, Tab, Shift+Tab and Shift+Tab in a real browser and asserts after each key that focus is still inside the mask.
  - The unit test asserts `tabindex="0"`.
  - The TSDoc ("Tab and Shift+Tab keep it there") and `block-ui-accessibility.txt` now match the code.
- **r1 F-02 (body `aria-busy`): fixed, except for F-01 above.**
  - The `WeakMap<Document, FullScreenState>` records `previousBusy` on the first open, sets `true`, and restores the recorded value (or removes the attribute) on the last close.
  - The two-block test sets `aria-busy="false"` beforehand. It shows that the attribute stays `true` after the first unblock and returns to `false` after the last.
  - When a block that is not the top one closes, focus moves to the top panel, and the test asserts this.
  - The changeset now says "its earlier value comes back when the last one closes", which is accurate.
- **r1 F-03 (inline `static` target): fixed.**
  - `getComputedStyle(target).position` of `''` or `static` now triggers `position: relative`, and the previous inline value, `static` included, is restored.
  - The new test uses an inline `position: static` and asserts `relative` while blocked and `static` afterwards.
  - The TSDoc and `block-ui-target.txt` ("if it is not already positioned") match. A class-driven non-static position is left alone, as documented.
- **r1 F-04 (SSR): fixed.**
  - Opening and closing now run in `afterRenderEffect`, which never runs during server rendering, and `effect` was removed from the imports.
  - `this.document` comes through `DOCUMENT`.
  - The TSDoc "only opens in the browser" is accurate.
  - The view query `fullScreenMask` has resolved by the time the after-render callback runs.
- **r1 F-05 (`maskClass` while open): fixed.**
  - While open, `openFullScreen` removes the backdrop classes it applied last and adds the newly merged list. `filter(Boolean)` drops empty tokens.
  - The test switches `bg-surface-950/50` to `bg-primary-950/40` while blocked and asserts that the old class is gone and the new one present.

## Destroy path and registry leak check

- **Destroying a blocked full-screen block-ui:**
  - `ngOnDestroy` calls `closeFullScreen()`, which removes the instance from `state.open`. When no block is left, it deletes the `WeakMap` entry and restores `body`.
  - The r1 destroy test (`block-ui-parity.spec.ts`) still covers this and passes.
  - `closeFullScreen` does nothing without a handle, so a second call (unblock, then destroy) is harmless.
- **Across documents:** state is keyed by the `Document`, so another document (an iframe, or a fresh test environment) never shares an entry. The `WeakMap` lets a discarded document be garbage-collected along with its entry.
- **Across tests:**
  - jsdom keeps one `document` per spec file, so the entry would persist only while a block stays open.
  - Both spec files clear `aria-busy` and the overlay container in `afterEach`. TestBed's global teardown then destroys the fixtures, which closes any block still open and deletes the entry.
  - One effect of this order: for a test that ends while blocked, the teardown restores the `previousBusy` it recorded. It is `null` in every such test, so nothing is left behind.
  - No test leaves `state.open` non-empty after teardown.
  - The `open` array holds component instances strongly, but every instance removes itself on destroy, so nothing is retained once the components are gone.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `OVL-036` | carried from r1: `e2e/site/block-ui-docs.spec.ts:8-81` (OVL-036.S1). The prose changes in `block-ui-full-screen.txt` and `block-ui-target.txt` keep every section's prose present; the full site E2E run is reported separately by the implementer | met |
| `OVL-022` | `block-ui-parity.spec.ts:100-198` (S1–S6, unchanged), `block-ui-review.spec.ts` (tabbable panel, two full-screen blocks, inline `static` target, `maskClass` swap while open), `e2e/site/block-ui-focus.spec.ts` (real-browser Tab and Shift+Tab trap); suite green; TDD evidence complete for T005 (red) and T006 (green) | met |
