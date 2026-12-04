# Review: enhance-block-ui-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 3 · minor 2
**Reviewer:** reviewer agent
**Date:** 2026-12-01

## Summary

Every scenario of OVL-022 and OVL-036 is covered by a test with real assertions. No test was weakened, the suite is green, and the TDD evidence is complete. Most prose, TSDoc and changeset claims match the code: the scroll lock (`block()` strategy, because `hasBackdrop`), Escape and backdrop clicks not unblocking, `restoreFocus`, `aria-busy` cleanup on destroy, and the `maskClass` merge onto the backdrop. The most important finding is that the full-screen focus trap does not hold focus with the default content. The panel is `tabindex="-1"`, so the CDK anchors have nothing tabbable to redirect to, and a second Tab or Shift+Tab reaches the page behind the backdrop, which is not inert. This contradicts "focus ... stays there" in the TSDoc, the docs prose and the plan. Three major findings must be fixed before archive.

## Findings

### F-01 [major] The full-screen focus trap lets keyboard focus escape to the page behind the backdrop

**Where:** `projects/medra/ui/src/lib/block-ui/block-ui.component.ts:86-97` (the `#fullScreenMask` panel, `tabindex="-1"`), `:50` (TSDoc "Focus moves into the mask and stays there") · OVL-022, OVL-022.S5
**Problem:** The CDK `FocusTrap` anchors only redirect to a *tabbable* element. In `node_modules/@angular/cdk/fesm2022/_a11y-module-chunk.mjs:161-162,269-281`, `startAnchorListener` and `endAnchorListener` call `focusLast/FirstTabbableElement()`, which do nothing when `_getRegionBoundary` finds no tabbable element. With the default spinner, the overlay holds no tabbable element: the panel is `tabindex="-1"` and `med-progress-spinner` is not focusable. The first Tab from the panel lands on the end anchor and stays there. The next Tab leaves the trap for the rest of the document, and Shift+Tab does the same through the start anchor. In full-screen mode nothing behind the backdrop is inert, because the wrapper's `inert` is explicitly turned off (`blocked() && !fullScreen()`). So a keyboard user can focus and activate page controls while the page is "blocked". The S5 unit test checks only the initial focus, not Tab, and its `checkerStub` treats every `tabindex` element as focusable. Several texts claim otherwise:
- the TSDoc (`:50`);
- `block-ui-full-screen.txt` ("moves focus into the mask, where it stays");
- `block-ui-accessibility.txt` ("a full-screen block keeps focus in its mask");
- the plan's Accessibility section ("trapped there").

**Fix:** Make the panel tabbable (`tabindex="0"`) so the trap's region boundary resolves to it and both anchors send focus back to it. Add a unit test that sends Tab and Shift+Tab from the panel, or focuses the end and start anchors, and asserts that `document.activeElement` stays inside the overlay. Alternatively, add a real-browser check in the E2E that presses Tab twice and asserts focus is still inside `.cdk-overlay-pane`.

### F-02 [major] Body `aria-busy` is removed, not restored, so concurrent full-screen blocks and consumer-set values are lost

**Where:** `projects/medra/ui/src/lib/block-ui/block-ui.component.ts:203-211` (`closeFullScreen`), `.changeset/block-ui-parity.md:5` · OVL-022
**Problem:** `closeFullScreen()` calls `document.body.removeAttribute('aria-busy')` unconditionally.
- **Two full-screen blocks:** when two full-screen BlockUIs are blocked at once, the first to unblock clears the body's `aria-busy` while the second is still blocking. The same overlap also breaks focus. A's `restoreFocus` sends focus to A's trigger, which sits behind B's still-open backdrop, because B captured A's panel as its `previouslyFocused`.
- **Consumer-set value:** an `aria-busy` that the app set on `body` before blocking is erased rather than restored.

The target path handles this correctly: it records `previousTargetBusy` and restores it. The changeset says the busy state of "wrapped content, `target` or `body`" is "restored on unblock or destroy", which is not true for `body`.

**Fix:** Keep a shared count of active full-screen blocks, for example a module-level counter or a small root service. Set `aria-busy="true"` when the count goes from 0 to 1. Restore the value recorded before the first block when the count returns to 0. Add a unit test with two full-screen BlockUIs that unblocks one and asserts that `body` is still `aria-busy="true"`. Otherwise, change the changeset wording to "removed" and document that full-screen blocks must not overlap.

### F-03 [major] A target with inline `position: static` is not made `relative`, contrary to the requirement; the S2 test clears the inline style to avoid the case

**Where:** `projects/medra/ui/src/lib/block-ui/block-ui.component.ts:151`, `projects/medra/ui/src/lib/block-ui/block-ui-parity.spec.ts:33,115` · OVL-022, OVL-022.S2
**Problem:** OVL-022 says the target gets `position: relative` "only if it was static". The code checks `!target.style.position`, so a target with an inline `position: static` counts as already positioned. It is left static, and the mask's `absolute inset-0` then anchors to some ancestor and covers the wrong area. The S2 fixture declares the card with `style="position: static"`, but the test clears it with `card.style.position = ''` before blocking. The test therefore never exercises the case the fixture was set up for. The TSDoc ("no inline `position` of its own") and `block-ui-target.txt` ("no inline position") describe the code, not the requirement.
**Fix:** Treat an empty inline position and an inline `static` the same way: `if (!target.style.position || target.style.position === 'static')`, recording the previous value as now. Drop the `card.style.position = ''` line from S2, so the test asserts `relative` while blocked and `static` after unblocking. Alternatively, reword OVL-022 to "only if it has no inline `position`" through a spec delta.

### F-04 [minor] Full-screen side effects run in a plain `effect`, which also runs on the server and during change detection

**Where:** `projects/medra/ui/src/lib/block-ui/block-ui.component.ts:166-170`, `:197` (`document.body.setAttribute`) · OVL-022
**Problem:** `document` is injected through `DOCUMENT`, so there is no bare global access. But a plain `effect` runs during SSR rendering. If a page renders with `fullScreen` and `blocked` initially true, which is the common "block until loaded" pattern, the server creates a CDK overlay, a focus trap and the scroll block, and serializes `aria-busy="true"` into the body. Drawer (`drawer/drawer.component.ts:231-243`) and Dialog (`dialog/dialog.component.ts:153`) both open their `openGlobalTemplate()` overlays from `afterRenderEffect`. Drawer documents why: view-structure side effects belong after change detection. The plan chose `effect`, so this does not contradict the plan, but it diverges from the established overlay pattern. The site demo starts unblocked, so the E2E hydration check does not cover this path. Not executed; this is a risk assessment.
**Fix:** Drive `openFullScreen`/`closeFullScreen` from `afterRenderEffect`, like Drawer and Dialog. It does not run on the server and runs after the view query has resolved. Alternatively, guard the body and overlay work with `isPlatformBrowser`.

### F-05 [minor] Changing `maskClass` while full-screen blocked does not update the backdrop

**Where:** `projects/medra/ui/src/lib/block-ui/block-ui.component.ts:166-170`, `:180-182` (`openFullScreen` returns early when a handle exists) · OVL-022
**Problem:** The effect tracks `maskClass()`, but `openFullScreen()` returns at once when `fullScreenHandle` is set. A `maskClass` change while blocked is therefore ignored for the backdrop, while the element mask (`maskClasses` computed) updates reactively. The TSDoc and the API entry describe `maskClass` as merged onto the backdrop with no such limit.
**Fix:** While open, replace the backdrop classes on `overlayRef.backdropElement`: remove the previously applied list and add the newly merged one. Alternatively, stop tracking `maskClass` in the effect and document that the backdrop classes apply when the block opens.

## Checks with no finding

- **Scroll lock:** `OverlayService.openWithStrategy` uses `scrollStrategies.block()` for a global overlay with a backdrop (`overlay/overlay.service.ts:322-326`). True.
- **Escape and backdrop clicks:** `closeOnEscape: false` and `closeOnBackdropClick: false` skip both subscriptions (`overlay.service.ts:369-377`). True, and S5 asserts it.
- **Focus returns afterwards:** `restoreFocus: true`. `previouslyFocused` is captured after `attach()` but before `panel.focus()`, so it is the trigger. True for a single block (see F-02 for overlapping blocks).
- **`aria-busy` cleanup on destroy:** `ngOnDestroy` calls `closeFullScreen()`, and a dedicated test covers it. True, within the limits of F-02.
- **`maskClass` merge onto the backdrop:** `mergeClasses(...DEFAULT_BACKDROP_CLASS, extraClass)`. tailwind-merge normalises whitespace, so `split(' ')` gives no empty tokens, even with an empty `maskClass`. True (see F-05 for later changes).
- **Toggling `fullScreen` while blocked:**
  - true → false closes the overlay, restores focus and removes the body attribute, then the element mask and the wrapper's `inert` take over.
  - false → true removes the element mask, so `maskRef` becomes null and `afterRenderEffect` calls `detachFromTarget()`, which restores a target. It then opens the overlay.
  - No leak found.
- **DataTable:** no use of `med-block-ui` or `BlockUiComponent` exists in `projects/medra/ui/src/lib` outside `block-ui/`. Only `projects/showcase` uses it, unchanged. The only API change there is that the `protected maskClass` property became a public input, which is additive.
- **Generated API JSON** (`projects/site/src/content/api/block-ui.json`, gitignored) lists `fullScreen` and `maskClass`.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `OVL-036` | `e2e/site/block-ui-docs.spec.ts:8-81` (OVL-036.S1): table of contents, prose, demo and code block per section, plus each section's behaviour; the full site E2E run is reported separately by the implementer | met |
| `OVL-022` | `projects/medra/ui/src/lib/block-ui/block-ui-parity.spec.ts:100-198` (S1–S6), plus tests for an inert target, destroy cleanup and the backdrop `maskClass`; suite green; findings F-01, F-02 and F-03 must be fixed before archive | met |
