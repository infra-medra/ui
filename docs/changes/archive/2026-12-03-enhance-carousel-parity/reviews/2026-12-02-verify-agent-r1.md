# Review: enhance-carousel-parity — verify

**Stage:** verify
**Verdict:** fail
**Counts:** critical 1 · major 2 · minor 3
**Reviewer:** reviewer agent
**Date:** 2026-12-02

## Summary

The paging, swipe, indicator keyboard, `[(page)]`, slide group, live region and class merging logic matches CNT-014 and CNT-015 for horizontal carousels, and the 17 scenarios have tagged tests that assert their clauses. The change still fails, for one main reason. A vertical carousel slides its whole track out of view: after one press of next, the Vertical demo on the built docs site shows an empty viewport. The E2E check for that scenario only matches the transform string, so it passes anyway. Two more problems must be fixed before archive. First, the existing SITE-021.S4 E2E still uses the Carousel page as its page with no examples, and that test now fails. Second, keyboard focus drops to `<body>` when a navigation button disappears at an edge, while the requirement text says the button SHALL be disabled.

## Findings

### F-01 [critical] Vertical carousel translates by the track's height, so pages after the first are empty

**Where:** `projects/medra/ui/src/lib/carousel/carousel.component.ts:355-364` (`trackClass`, `trackTransform`), `projects/site/src/app/pages/docs/components/demos/carousel-vertical.demo.html` · REQ CNT-014 ("show `numVisible` at a time", "slide vertically within `verticalViewPortHeight`"), CNT-109.S1 (Vertical), CNT-015 (inert window)
**Problem:** In a CSS transform, a `translateY` percentage is measured against the element's own height. A horizontal track is as wide as the viewport, so `translateX(-100%)` moves it by exactly one viewport. A vertical `flex-col` track has no height set, so it is as tall as all its items together. Its items' `flex: 0 0 50%` basis also resolves against that indefinite height and falls back to their content height. I probed the built site (`projects/site/dist/analog/public`) with Chromium at 1280x800:
- Vertical demo, page 0: track 612px tall, viewport 288px. Slides 0, 1 and 2 intersect the viewport, but only 0 and 1 are non-`inert`. Slide 2 is visible yet `inert`/`aria-hidden`.
- After next (`translateY(-100%)`): **no slide intersects the viewport**. The track moved 612px, its own height, instead of one viewport.

A standalone repro shows the same thing: 6 items in a 288px viewport, `translateY(-100%)`, and zero visible items. The defect predates this change, but this change MODIFIES CNT-014 and ships a Vertical demo under CNT-109, and that demo is broken. The E2E (`e2e/site/carousel-docs.spec.ts:113-117`) only asserts that `style.transform` matches `/^translateY\(-[1-9]/`, so it passes while the viewport is empty. Under Article V, a layout-dependent scenario needs a real-browser check that observes the layout.
**Fix:** In vertical orientation, give the track the viewport's height, for example by adding `h-full` to `trackClass` when `isVertical()`. Each item's `flex-basis: {100/numVisible}%` then resolves against `verticalViewPortHeight`, and `translateY(-{offset}%)` pages by whole viewports. Then strengthen the Vertical E2E step. After next, assert that the first non-`inert` slide's bounding box lies inside the viewport's box, and that no `inert` slide does. Add a vertical-orientation case to the showcase check, since `projects/showcase/src/app/app.html:673` uses the same mode.

### F-02 [major] Existing SITE-021.S4 E2E now fails: the Carousel page is no longer a page without examples

**Where:** `e2e/site/component-toc.spec.ts:5` (`NO_EXAMPLES_URL = '/docs/components/carousel'`), `:76-81` · SITE-021.S4, side effect of T006 / CNT-109
**Problem:** SITE-021.S4 expects the "On this page" links of `/docs/components/carousel` to equal `['Examples', 'API reference', 'Accessibility', 'Theming']`. On the built site the carousel TOC now reads `["Examples","Basic","Circular","Autoplay","Responsive","Vertical","Templates","Controlled","Accessibility","API reference","Accessibility","Theming"]`, so that test fails. The "suite: green" signal covers only `npm test` (Jest), and the change's E2E run was limited to `carousel-docs.spec.ts`, so this regression went unnoticed.
**Fix:** Point `NO_EXAMPLES_URL` at a component page that still has no `EXAMPLES`. This is an edit to another capability's test and needs the user's explicit approval. Then run `npx playwright test --project=site e2e/site/component-toc.spec.ts` alongside the carousel E2E.

### F-03 [major] Navigation buttons are removed at the edges, not disabled, and keyboard focus falls to `<body>`

**Where:** `projects/medra/ui/src/lib/carousel/carousel.component.ts:148,166` (`@if (showNavigators() && canPrev())` / `canNext()`), `carousel-paging.spec.ts:150,189`, `projects/site/src/content/docs/carousel-circular.txt` · REQ CNT-014 ("At the first page previous SHALL be disabled, and at the last next SHALL be disabled unless `circular`")
**Problem:** The MODIFIED requirement says "disabled", but the implementation removes the button from the DOM. The S2 and S5 tests assert `toBeNull()`, and the TSDoc and the Circular prose both say "hidden". On the built site, I focused Next in the Controlled demo and pressed Enter twice to reach the last page. `document.activeElement` was then `BODY`: a keyboard or switch user loses their place (WCAG 2.4.3). The change reworked keyboard and accessibility behavior under Article VI, and the plan's Accessibility section does not cover this case.
**Fix:** Choose one of these:
- (a) Keep the buttons rendered at the edges with `disabled` or `aria-disabled="true"` and a no-op click. `aria-disabled` keeps focus where it is. Update S2/S5 so they assert the disabled state instead of absence, which needs `--allow-test-edit` with the user's approval, and update the TSDoc and the Circular prose.
- (b) Keep hiding the buttons, move focus to the opposite navigation button (or the current indicator) when the focused button is about to disappear, and amend the delta from "disabled" to "hidden" with the user's re-approval.

### F-04 [minor] `page` input is applied only when it changes, so it goes stale when the pages change under it

**Where:** `projects/medra/ui/src/lib/carousel/carousel.component.ts:411-419` · REQ CNT-014 (`page` two-way bindable, clamped to existing pages)
**Problem:** The effect tracks only `page()`. It reads `pageCount()` and `currentPage()` untracked, so the clamp uses whatever pages exist at the moment of the write. The bound value then drifts in three cases:
- **Value arrives later.** A host binds `[(page)]="2"` while `value` is still empty, which is common with data loaded over HTTP. The effect clamps to 0. When the items arrive, it does not run again, so the carousel shows page 0 while the host still holds 2.
- **Responsive tier changes.** The carousel keeps its first item index and reinterprets the page. On the built site, the Responsive demo moved from "Page 3 of 3" at 1280px to "Page 4 of 5" at 900px and "Page 7 of 9" at 600px, and emitted no `pageChange`.
- **`value` shrinks.** The same drift happens.

The spec only requires emits from navigation, so this is not a violation. The TSDoc and the Controlled prose ("setting it shows that page") do not mention these cases. The raw `firstIndex` is also kept when `value` shrinks, so the carousel jumps back to the old position if `value` grows again.
**Fix:** Document the behavior in the `page` TSDoc. Alternatively, re-apply `page()` when `pageCount()` changes while the host's value differs from the shown page, and normalize `firstIndex` to `shownFirstIndex` when the clamp kicks in.

### F-05 [minor] Swipe does not compare the movement along the axis with the movement across it, as the plan states

**Where:** `projects/medra/ui/src/lib/carousel/carousel.component.ts:513-529` · REQ CNT-014 (swipe), plan "Swipe"
**Problem:** The plan says `pointerup` "compares the movement along the carousel's axis with the cross axis". The code checks only `|delta| >= 50` along the axis. A diagonal mouse drag (60px horizontal, 200px vertical) therefore changes the page and swallows the click. With touch, `touch-action: pan-y` lets the browser take vertical scrolls through `pointercancel`, so this matters mainly for mouse and pen input.
**Fix:** Require `Math.abs(delta) > Math.abs(crossDelta)` as well as the threshold, or remove that sentence from the plan.

### F-06 [minor] A focused control inside a slide loses focus when autoplay or a swipe makes that slide `inert`

**Where:** `projects/medra/ui/src/lib/carousel/carousel.component.ts:135-136,535-538` · REQ CNT-015 (inert slides, autoplay)
**Problem:** Take an autoplaying carousel whose slides contain buttons, such as the Accessibility demo pattern combined with `autoplayInterval`. Focus sits on a button in a visible slide. When autoplay advances, that slide becomes `inert`, and the browser moves focus to `<body>`. The spec does not require pausing on focus, but the pause toggle (WCAG 2.2.2) does not prevent the focus loss.
**Fix:** Pause autoplay while focus is within the viewport (`focusin`/`focusout`), which is the common carousel pattern. Alternatively, record it as a roadmap item if it is out of scope.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `CNT-014` | `carousel-paging.spec.ts:137-264` (S1–S8, all clauses asserted, defaults unbound); T001 red / T004 green evidence; horizontal behavior confirmed on the built site. Vertical paging is broken (F-01); edge buttons are hidden, not disabled (F-03) | partial |
| `CNT-015` | `carousel-a11y.spec.ts:154-280` (S1–S8; S2/S5/S6 leave `autoplayInterval`, `slideLabel`, `pageStatusLabel` unbound); T002 red / T005 green evidence; focus ring confirmed by E2E box-shadow check. Inert window wrong only in vertical layout, tracked by F-01 | met |
| `CNT-109` | `e2e/site/carousel-docs.spec.ts:25-165`; T003 red / T006 green evidence. Eight sections, prose, demos and code blocks confirmed on the built site; the Vertical demo shows an empty viewport after next (F-01) | partial |
