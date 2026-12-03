# Plan: enhance-carousel-parity

## Summary

**Paging.** Navigation becomes page-based. The component stores the page index (`pageIndex`), not the first visible index: `currentPage` is `pageIndex` clamped to the pages and the first visible index is `indexForPage(currentPage)`, with `indexForPage(p) = min(maxFirstIndex, p * numScroll)`. So a clamped last page is current whenever it is shown, and a page set before `value` loads, or kept across a responsive tier change, stays the page the host holds (review F-04). `prev()` and `next()` go to `currentPage ∓ 1` (wrapping when `circular`), `goToPage()` and autoplay use the same helper, so a clamped last page is reachable, becomes current and emits (CNT-014.S1–S3, S5).

**Controlled page.** A `page = input(0)` joins the existing `pageChange = output<number>()`, so `[(page)]` binds both and `pageChange` stays a class member that code can subscribe to. Internal moves emit `pageChange` only when the page changes. An effect reads `page()` and, when it differs from `currentPage()`, sets `pageIndex` to it without emitting; the shown page is that value clamped to the existing pages (CNT-014.S6). With a one-way `[page]`, writing the same value again does not move the carousel back, as with any Angular input; the TSDoc says so.

**Swipe.** `pointerdown` on the viewport records the start point for a primary pointer; `pointerup` compares the movement along the carousel's axis with the cross axis. At 50 pixels or more along the axis, a move toward the start calls `next()` and a move toward the end calls `prev()`, and a flag makes a capturing `click` listener on the viewport stop the click that follows. The viewport gets `touch-action: pan-y` (horizontal) or `pan-x` (vertical) so the page still scrolls the other way (CNT-014.S7, S10).

**Edges and focus.** The previous and next buttons stay removed at their edges, as today. When the carousel's own navigation (buttons, indicators, swipe or autoplay) removes the focused button, focus moves to the other navigation button after render (CNT-014.S9). A button hidden by a host write to `page` or by a change of `value` or tier is out of scope (review r2 F-07). A vertical track gets `h-full`, so `translateY` percentages are relative to the viewport height and the visible items stay inside it (CNT-014.S11, review F-01).

**Autoplay and focus.** A `focusin` inside the carousel region, outside the pause/play toggle, sets `paused`, following the WAI-ARIA carousel pattern; only the toggle resumes it. A focused control inside a slide therefore never becomes `inert` by autoplay (CNT-015.S9, review F-06).

**Indicators.** Each indicator has `tabindex` 0 when it is the current page's and -1 otherwise. A `keydown` handler on an indicator moves focus with ArrowLeft, ArrowRight, Home and End among the indicator buttons, clamped at the ends, and prevents the default; Enter and Space keep activating natively (CNT-014.S8).

**Slides.** Each item wrapper is `role="group"`, `aria-roledescription="slide"` and `aria-label` from `slideLabel` with `{index}` (1-based) and `{total}` replaced. Items outside the visible window `[indexForPage(currentPage), … + numVisible)` get `inert` and `aria-hidden="true"` (CNT-015.S5). The item context becomes `{ $implicit: item, index }`, typed `CarouselItemTemplateContext<T>` (CNT-015.S7).

**Live region.** Its text is `pageStatusLabel` with `{page}` and `{total}` replaced, and its `aria-live` is `off` while `autoplayInterval` is set and not paused, `polite` otherwise (CNT-015.S6).

**Classes.** `contentClass`, `indicatorsClass` and `indicatorClass` are merged with `mergeClasses` into the viewport, the indicator list (default `flex items-center gap-1.5`) and each indicator (default `block size-2 rounded-full`, plus its state color). Every button's ring becomes `focus-visible:ring-(length:--focus-ring-width)`, without the untyped offset, which draws nothing (CNT-015.S8).

The TSDoc is rewritten, removing the stale "no circular" text. CNT-015.S1–S4 keep their behavior.

**Docs.** `carousel.page.ts` is rewritten with `EXAMPLES` and eight sections; new demos and prose replace the four old ones:

- Basic: product cards, three visible, without autoplay.
- Circular: `circular` cards.
- Autoplay: `autoplayInterval` with the pause toggle.
- Responsive: `responsiveOptions` with a 640px tier of one item.
- Vertical: `orientation="vertical"`.
- Templates: header, footer and custom `#previousicon` and `#nexticon`.
- Controlled: buttons that set `[(page)]` and a text showing the current page.
- Accessibility: `ariaLabel`, `slideLabel` and keyboard prose.

A `minor` changeset records the API (CNT-109), and a future item records the composition API in `roadmap/roadmap-execucao.md`.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | `page` is an `input()` and `pageChange` an `output()`; new members are `input()`s, `computed()`s and an effect. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | Region classes go through `mergeClasses`; indicator states keep their `dark:` colors. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | Icons stay `med-icon`; no overlay. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | Not a form field. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | CNT-014 maps to the red task T001 before T004 and CNT-015 to the red task T002 before T005; CNT-109.S1, which checks real swiping, focus rings, responsive width and focus between indicators, maps to the red Playwright task T003 before T006. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; CNT-014.S8, CNT-015.S5, S6, S8 and CNT-109.S1 check them. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Demo content and prose are written from scratch in English; the roadmap item is in Portuguese. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | `slideLabel` and `pageStatusLabel` replace the fixed text, with English defaults. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/carousel-parity.md` is `minor`. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | CNT-015.S5 and S6 leave `slideLabel` and `pageStatusLabel` unbound; CNT-015.S2 leaves `autoplayInterval` unbound. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/carousel`. The full run is `npm test`. The E2E is `npx playwright test --reporter=list --project=site e2e/site/carousel-docs.spec.ts`.
- **Framework:** Jest with Angular TestBed, fake timers for autoplay, `window.innerWidth` stubs for tiers, and plain `MouseEvent`s named `pointerdown`/`pointerup` for swipes; Playwright against the built site for mouse swipes, focus rings, the responsive viewport and keyboard focus.
- **Existing tests:** `carousel.component.spec.ts` keeps its assertions; if the page-based navigation changes an outcome one of them asserts, that case is reported to the user before any edit. It has no scenario tags, so CNT-014.S1–S4 are repeated as tagged cases in the new `carousel-paging.spec.ts` and CNT-015.S1–S4 in the new `carousel-a11y.spec.ts`, next to the new scenarios.
- **Task checks:** each task's verify command runs only the spec files that task writes or turns green, plus the existing carousel spec.
- **E2E locators:** a locator is never held across a state change that would stop it matching; buttons are found by name before each click.
- **Defaults:** CNT-015.S2, S5 and S6 leave `autoplayInterval`, `slideLabel` and `pageStatusLabel` unbound where they rely on defaults.
- **Public surface checklist:** `page`, `pageChange`, `slideLabel`, `pageStatusLabel`, `contentClass`, `indicatorsClass`, `indicatorClass`, `CarouselItemTemplateContext`, swipe, indicator keys, inert slides, live region politeness.

| Scenario | Level | Test location |
|---|---|---|
| `CNT-014.S1` | unit | `projects/medra/ui/src/lib/carousel/carousel-paging.spec.ts` |
| `CNT-014.S2` | unit | `projects/medra/ui/src/lib/carousel/carousel-paging.spec.ts` |
| `CNT-014.S3` | unit | `projects/medra/ui/src/lib/carousel/carousel-paging.spec.ts` |
| `CNT-014.S4` | unit | `projects/medra/ui/src/lib/carousel/carousel-paging.spec.ts` |
| `CNT-014.S5` | unit | `projects/medra/ui/src/lib/carousel/carousel-paging.spec.ts` |
| `CNT-014.S6` | unit | `projects/medra/ui/src/lib/carousel/carousel-paging.spec.ts` |
| `CNT-014.S7` | unit | `projects/medra/ui/src/lib/carousel/carousel-paging.spec.ts` |
| `CNT-014.S8` | unit | `projects/medra/ui/src/lib/carousel/carousel-paging.spec.ts` |
| `CNT-015.S1` | unit | `projects/medra/ui/src/lib/carousel/carousel-a11y.spec.ts` |
| `CNT-015.S2` | unit | `projects/medra/ui/src/lib/carousel/carousel-a11y.spec.ts` |
| `CNT-015.S3` | unit | `projects/medra/ui/src/lib/carousel/carousel-a11y.spec.ts` |
| `CNT-015.S4` | unit | `projects/medra/ui/src/lib/carousel/carousel-a11y.spec.ts` |
| `CNT-015.S5` | unit | `projects/medra/ui/src/lib/carousel/carousel-a11y.spec.ts` |
| `CNT-015.S6` | unit | `projects/medra/ui/src/lib/carousel/carousel-a11y.spec.ts` |
| `CNT-015.S7` | unit | `projects/medra/ui/src/lib/carousel/carousel-a11y.spec.ts` |
| `CNT-015.S8` | unit | `projects/medra/ui/src/lib/carousel/carousel-a11y.spec.ts` |
| `CNT-014.S9` | unit | `projects/medra/ui/src/lib/carousel/carousel-review.spec.ts` |
| `CNT-014.S10` | unit | `projects/medra/ui/src/lib/carousel/carousel-review.spec.ts` |
| `CNT-014.S11` | e2e | `e2e/site/carousel-review.spec.ts` |
| `CNT-015.S9` | unit | `projects/medra/ui/src/lib/carousel/carousel-autoplay-focus.spec.ts` |
| `CNT-109.S1` | e2e | `e2e/site/carousel-docs.spec.ts` |

## Accessibility

- **Roles:** the root is a `region` with `aria-roledescription="carousel"` and `aria-label`; each item is a `group` with `aria-roledescription="slide"` and a "N of M" label; navigation, indicators and the pause toggle are native `button`s with labels from inputs; the current indicator has `aria-current`.
- **Keyboard:** Tab reaches the navigation buttons, the current indicator and the pause toggle; ArrowLeft, ArrowRight, Home and End move between indicators; Enter and Space activate; hidden slides are `inert`, so their controls are not reachable.
- **Focus visibility:** every button shows the library's focus ring with the typed width.
- **Live region:** polite page announcements, off while autoplay runs, so rotation is not read out every few seconds.
- **Contrast:** indicator colors are unchanged; the current indicator keeps the brand color against the surface.

## Decisions

### D-01: Keep the classic API; defer the composition API

**Choice:** Extend the existing paging carousel.
**Alternatives:** Also add PrimeNG v21's scroll-snap composition API.
**Rationale:** The composition API is a different component (scroll-snap track, sub-components, fractional slides, slide sync); it is recorded in the roadmap for its own change.

### D-02: `page` input next to the existing `pageChange` output

**Choice:** `page = input(0)` and the existing `pageChange = output<number>()`.
**Alternatives:** `page = model(0)`, whose generated output is also named `pageChange`.
**Rationale:** The pair gives `[(page)]` and keeps `pageChange` as a class member, so code that calls `carousel.pageChange.subscribe(...)` keeps working; a model removes that member. The cost is that a one-way `[page]` written again with the same value does not move the carousel back.

### D-03: Swipe without drag-follow

**Choice:** Decide the page at pointer up, past a 50-pixel threshold.
**Alternatives:** Moving the track with the pointer while dragging.
**Rationale:** It covers touch and mouse paging with little code and no conflict with the transform transition; drag-follow can be added later.
