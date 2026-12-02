# Review: enhance-steps-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 2
**Reviewer:** reviewer agent
**Date:** 2026-12-01

## Summary

Every Then clause of NAV-015 (S1–S6) and NAV-037.S1 has both an implementation and a test that asserts it. The suite is green, coverage is 7/7, the T001/T002 red evidence comes before the T003/T004 green evidence, and the locked test files match their recorded hashes. The one locked-test edit (`markForCheck()` in NAV-015.S5) was authorized and adds a line without changing any assertion. Two minor findings remain. The more important one is that the E2E focus-ring check does not first confirm that the step has no ring before it gets focus.

## Findings

### F-01 [minor] Focus-ring E2E assertion has no unfocused baseline

**Where:** `e2e/site/steps-docs.spec.ts:84` · NAV-037.S1 / NAV-015 (focus ring under `focus-visible`)
**Problem:** The Accessibility block presses ArrowRight and then asserts only that the focused Shipping step's `box-shadow` is not `none`. It never checks that the same step has no shadow before it is focused. A step with an unconditional shadow, such as a `ring-*` or `shadow-*` class outside the `focus-visible:` variant, would pass. The test would then not show that the ring is tied to `focus-visible`, which is the clause the plan's Accessibility section assigns to this real-browser check. This is the same "assert absence before interaction" pattern as learning L-026.
**Fix:** Before `page.keyboard.press('ArrowRight')`, assert `expect(await shipping.evaluate((el) => getComputedStyle(el).boxShadow)).toBe('none')`. Keep the existing not-`none` assertion after the key press. The file is locked by T002, so the change needs `--allow-test-edit` with the user's authorization.

### F-02 [minor] A modified click on a router step still sets `activeIndex`, which the TSDoc implies it does not

**Where:** `projects/medra/ui/src/lib/steps/steps.component.ts:103` (`(click)="activeIndex.set(i)"`), `projects/medra/ui/src/lib/steps/steps.types.ts:12` · NAV-015
**Problem:** The `<a>` binds `(click)="activeIndex.set(i)"` with no check on the event. A Ctrl/Cmd/Shift/Alt click, or a click on a step with an explicit `target`, is left to the browser by `MenuRouterLinkDirective.onClick` and opens a new tab or window. The current page does not navigate, yet the step still becomes active in the current tab. The `StepItem.routerLink` TSDoc says "a plain click navigates without a page reload and sets `activeIndex`, and modified clicks are left to the browser". That reads as saying only a plain click selects the step. NAV-015 only requires that a click, Enter or Space navigate and set `activeIndex`, so the requirement is met, but the code and its documentation disagree.
**Fix:** Pick one behavior and make the code and the docs match. Either (a) set `activeIndex` only when the directive navigated in place, for example by checking `event.defaultPrevented` after the directive's handler runs, and add an untagged Jest case for a Ctrl-click; or (b) keep the behavior and reword the TSDoc in `steps.types.ts` and the prose in `projects/site/src/content/docs/steps-router.txt` to say that any click on the step selects it, while modified clicks and `target` still open where the browser decides.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `NAV-015` | `medra coverage` 7/7. S1–S3: `steps-parity.spec.ts:41,52,71`, unchanged from `0cc3ba9`. S4: `steps-links.spec.ts:83` (toolbar `ol`, `role="none"` items, read-only list and items with no role). S5: `steps-links.spec.ts:99` (Router `href`, disabled step not a link, `defaultPrevented`, `navigate('/payment')`, `activeIndex` 2, `aria-current="step"` and never `page` under an always-active strategy, Space navigates again). S6: `steps-links.spec.ts:137` (button, span and link classes). Focus ring: `e2e/site/steps-docs.spec.ts:84` (see F-01). T001 red evidence, then T003 green evidence (`jest` and `build:ui` exit 0). Suite green. | met |
| `NAV-037` | `e2e/site/steps-docs.spec.ts:15`: six `h2#example-*` anchors listed in "On this page" and reachable; prose, code-block and demo counts; Basic changes the step by step click and by Next; Read-only has no buttons; Step template captions; Item class `bg-brand-50`; Accessibility ArrowRight focus and ring; Router link `href` and navigation with the window marker preserved (no reload). T002 red evidence, then T004 green evidence (`build:site` and Playwright exit 0). | met |
