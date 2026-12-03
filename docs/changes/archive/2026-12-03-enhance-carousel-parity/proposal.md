# Proposal: enhance-carousel-parity

## Why

`med-carousel` covers PrimeNG Carousel's classic API: `value`, `numVisible`, `numScroll`, `responsiveOptions`, `circular`, `orientation` with `verticalViewPortHeight`, `autoplayInterval` with a pause toggle, `showIndicators`, `showNavigators`, and the `item`, `header`, `footer`, `previousicon` and `nexticon` templates. These problems and gaps remain:

- Slides outside the visible window stay in the tab order and in the accessibility tree, so a keyboard user can focus a control on a hidden slide; slides have no `group` role or slide label.
- The polite live region announces "Page N of M" on every autoplay step, and that text is a fixed English string.
- When the last page is clamped (for example 7 items, 3 visible, scrolling by 3), the last indicator never becomes current and the last move emits no `pageChange`, because the current page is rounded from the first visible index.
- The focus rings of the navigation buttons, indicators and pause toggle use the untyped `ring-(--focus-ring-width)`.
- The TSDoc says there is no circular mode, while `circular` exists.
- The page cannot be set from outside (PrimeNG `page`).
- The indicators have no arrow-key, Home or End navigation.
- The carousel cannot be swiped with touch or a mouse drag.
- The item template context has no `index`.
- The content and indicators take no classes (PrimeNG `contentClass`, `indicatorsContentClass`, `indicatorStyleClass`).

The docs page has four demos, no "On this page" index and no E2E coverage. This change closes those gaps.

## What Changes

- Each slide is a `group` with `aria-roledescription="slide"` and a label from `slideLabel` (default `'{index} of {total}'`); slides outside the visible window are `inert` and `aria-hidden`.
- The live region is `aria-live="off"` while autoplay runs and `polite` otherwise, and its text comes from `pageStatusLabel` (default `'Page {page} of {total}'`).
- Navigation moves by whole pages and the last page is current whenever the last item is visible, so every indicator can become current and every page change emits `pageChange`.
- A `page` input joins the existing `pageChange` output, so `[(page)]` binds both; `pageChange` keeps emitting the new page only when it changes, as today.
- On an indicator, ArrowLeft and ArrowRight move focus to the previous and next indicator, Home and End to the first and last; only the current page's indicator is in the tab order.
- A swipe of at least 50 pixels along the carousel's axis, by touch or mouse, goes to the next or previous page; a click right after a swipe is suppressed.
- The `#item` context gains `index` (`CarouselItemTemplateContext<T>`).
- New `contentClass`, `indicatorsClass` and `indicatorClass` inputs, merged into the viewport, the indicator list and each indicator.
- Focus rings use the typed `ring-(length:--focus-ring-width)`.
- The TSDoc is rewritten.
- The docs page moves to the current pattern with eight sections (Basic, Circular, Autoplay, Responsive, Vertical, Templates, Controlled, Accessibility) and a new E2E spec.
- A future item in `roadmap/roadmap-execucao.md` records PrimeNG's composition API (scroll-snap, fractional `slidesPerPage`, `align`, `loop`, `spacing`, `autoSize`, `slide`).

## Scope

### In scope

- `projects/medra/ui/src/lib/carousel/carousel.component.ts`, with Jest tests first in a new spec file; `carousel.component.spec.ts` keeps its assertions.
- `.changeset/carousel-parity.md` (`minor`, `@medra.dev/ui`).
- `projects/site/src/app/pages/docs/components/carousel.page.ts`, demos `demos/carousel-*.demo.{ts,html}`, prose `content/docs/carousel-*.txt`, replacing the old demos and prose.
- New `e2e/site/carousel-docs.spec.ts`.
- The future item in `roadmap/roadmap-execucao.md`.

### Out of scope

- PrimeNG's composition API, recorded in the roadmap instead.
- `prevButtonProps`, `nextButtonProps`, indicator style objects, pass-through, design-token and unstyled options.

## Track

**Track:** full
**Rationale:** Changes navigation, accessibility and inputs of `med-carousel` in `@medra.dev/ui`, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** Pages through consumer items; no user data, URL, authentication, secret or dependency is involved.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `content-containers` | modified | CNT-014, CNT-015, CNT-109 |

## Impact

- **Code:** `projects/medra/ui/src/lib/carousel/**`, `.changeset/carousel-parity.md`, `projects/site/src/app/pages/docs/components/carousel.page.ts`, `demos/carousel-*`, `content/docs/carousel-*.txt`, `e2e/site/carousel-docs.spec.ts`, `roadmap/roadmap-execucao.md`.
- **Interfaces:** `CarouselComponent` gains the `page` input, `slideLabel`, `pageStatusLabel`, `contentClass`, `indicatorsClass`, `indicatorClass` and the `CarouselItemTemplateContext<T>` type; `pageChange` stays an output with the same payload; hidden slides become `inert`.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
