# Proposal: enhance-virtual-scroller-loader

## Why

After `enhance-virtual-scroller-parity`, three common VirtualScroller scenarios still cannot be built. A list backed by a slow service cannot show that it is busy other than with a spinner row at its end, so a block that is reloading looks like stale data; there is no way to cover the list with a loader or to draw skeleton rows while a request is in flight. Fast scrolling through a lazy list fires a request for every range it passes, because nothing waits for scrolling to settle. And `orientation="both"` is accepted but behaves as a vertical list whose wide rows are cut off, so a large table-like grid cannot scroll sideways. This change closes those gaps and adds the Grid, Delay and Loading sections to the docs page.

## What Changes

- `showLoader`: while `loading` is true, the scroller covers the viewport with a loader overlay — the `#loaderIcon` template, or a spinner labelled `loadingLabel` — or, when a `#loader` template is projected, renders that template in every rendered row instead; either way the trailing spinner row does not render. Without `showLoader`, `loading` keeps today's trailing row. The viewport has `aria-busy="true"` while `loading` is true.
- `delay` (milliseconds, default `0`): the `lazyLoad` check of both lazy flavors waits until the rendered range has stayed the same for `delay` ms and then runs once on the latest range; while it waits, the loader shows as if `loading` were true when `showLoader` is set. `scrollIndexChange` is not delayed.
- Grid: with `orientation="both"`, `itemSize` may be `[rowHeight, cellWidth]`; rows are virtualized vertically, each row can be wider than the viewport and scrolls horizontally with it, and the templates receive `cellWidth`.
- The docs page gains Grid, Delay and Loading sections, and its E2E spec covers them.

## Scope

### In scope

- `VirtualScrollerComponent` changes above, with Jest tests first, TSDoc, the `cellWidth` field of `VirtualScrollerItemContext` and a `VirtualScrollerLoaderIconContext` type, and `.changeset/virtual-scroller-loader.md` (`minor`, `@medra.dev/ui`).
- `virtual-scroller.page.ts` with three new sections, `demos/virtual-scroller-{grid,delay,loading}.demo.{ts,html}` and `content/docs/virtual-scroller-{grid,delay,loading}.txt`.
- `e2e/site/virtual-scroller-docs.spec.ts` extended to the ten sections.

### Out of scope

- Virtualizing columns: the CDK virtualizes one axis, so a grid row renders all its cells. Grids with thousands of rows and tens of columns are the target, as agreed in the parity review.
- PrimeNG's `loaderDisabled`, `showSpacer`, `appendOnly`, `numToleratedItems`, `autoSize`, `resizeDelay`, `options` and `content` template — tied to PrimeNG's own scrolling engine.

## Track

**Track:** full
**Rationale:** Adds public inputs, templates and types to `VirtualScrollerComponent` in `@medra.dev/ui` and changes how `orientation="both"` renders, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** UI-only rendering, timers and range events over consumer-provided data in memory; no authentication, sensitive data, new external input, secrets, infrastructure or dependency change.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `data-display` | modified | DAT-090, DAT-091, DAT-092, DAT-093 |

## Impact

- **Code:** `projects/medra/ui/src/lib/virtual-scroller/**`, `.changeset/virtual-scroller-loader.md`, `projects/site/src/app/pages/docs/components/virtual-scroller.page.ts`, `demos/virtual-scroller-{grid,delay,loading}.*`, `content/docs/virtual-scroller-{grid,delay,loading}.txt`, `e2e/site/virtual-scroller-docs.spec.ts`.
- **Interfaces:** new inputs `showLoader`, `delay`; `itemSize` widened to `number | readonly [number, number]`; new templates `#loader` and `#loaderIcon`; `VirtualScrollerItemContext` gains `cellWidth`; new type `VirtualScrollerLoaderIconContext`. The viewport gains `aria-busy` while loading, and `orientation="both"` now scrolls horizontally too. Existing usage keeps its behavior.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
