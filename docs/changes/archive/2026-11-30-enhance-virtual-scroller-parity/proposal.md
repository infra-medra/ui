# Proposal: enhance-virtual-scroller-parity

## Why

Developers reading `/docs/components/virtual-scroller` see three unindexed demos with no `EXAMPLES` list, no "On this page" index and no E2E coverage. The component only supports "append the next page" lazy loading, so a list whose total size is known up front — a 10,000-row log fetched in chunks as the user jumps around — cannot show placeholders for rows not fetched yet or ask for exactly the chunk on screen. The item template only receives the item and its index. Assistive technology hears a generic scrolling box: the rows have no list semantics, the list cannot be named, and, because only a handful of rows exist in the DOM, a screen reader cannot tell where a row sits in the full list. Closing these gaps brings the component and its page to the coverage of the other parity-reviewed components. The delay, loader overlay, loader templates and grid orientation follow in a separate change, `enhance-virtual-scroller-loader`.

## What Changes

- List semantics: the viewport is a `list` with each rendered row a `listitem` carrying `aria-setsize` (the item count) and `aria-posinset` (its position); new `ariaLabel` and `ariaLabelledBy` inputs name the list, and a `tabindex` input (default `0`) keeps the scrolling region reachable from the keyboard. The trailing loading row is a `listitem` whose spinner label comes from a new `loadingLabel` input (default `'Loading'`).
- The item template also receives `count`, `first`, `last`, `even` and `odd`, typed as `VirtualScrollerItemContext<T>`, and can be declared as `#item` as well as unnamed.
- A `#loadingItem` template renders, with the same context, for items that are `null` or `undefined`.
- Placeholder lazy loading: with the new `lazy` input, `items` holds the full list (with `null`/`undefined` for rows not fetched yet) and `lazyLoad` emits `{ first, last }` for rows that enter the rendered range and were not requested before — one event per `step`-sized block when `step` (new, default `0`) is set, else one event for the unrequested span. Without `lazy`, the current append-style `lazyLoad` is unchanged.
- The docs page gains `EXAMPLES` with Basic, Horizontal, Lazy, Infinite scroll, Programmatic, Template and Accessibility sections, each with English prose, a live demo and a code block, and an E2E spec.

## Scope

### In scope

- `VirtualScrollerComponent` changes above, with Jest tests first, TSDoc, the exported `VirtualScrollerItemContext` and `VirtualScrollerLazyLoadEvent` types, and `.changeset/virtual-scroller-parity.md` (`minor`, `@medra.dev/ui`).
- `virtual-scroller.page.ts`, its `demos/virtual-scroller-*.demo.{ts,html}` and `content/docs/virtual-scroller-*.txt`, rewritten to the `EXAMPLES` pattern; the existing lazy-load and scroll-to-index demos are re-homed under `example-infinite-scroll` and `example-programmatic`.
- `e2e/site/virtual-scroller-docs.spec.ts` covering every section, TOC links, scrolling, placeholder loading, programmatic scrolling, the list semantics and zero console/hydration errors.

### Out of scope

- `delay`, `showLoader`, the `#loader`/`#loaderIcon` templates and the Delay and Loading docs sections, and `orientation="both"` with an `[height, width]` `itemSize` (rows virtualized, columns rendered) — the follow-up change `enhance-virtual-scroller-loader`.
- `scrollHeight`/`scrollWidth` — the consumer sizes the viewport with `class`, as documented today.
- `appendOnly`, `numToleratedItems`, `autoSize`, `resizeDelay`, `inline`, `disabled`, `columns`, `showSpacer`, `options` and the `content` template — tied to PrimeNG's own scrolling engine; the CDK viewport owns buffering and sizing here.
- Pass Through, Styled/Unstyled and design-token (`dt`) inputs — not applicable by nature; `class` covers styling.

## Track

**Track:** full
**Rationale:** Adds public inputs, templates and types to `VirtualScrollerComponent` in `@medra.dev/ui` and changes its accessibility semantics, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** UI-only rendering and range events over consumer-provided data in memory; no authentication, sensitive data, new external input, secrets, infrastructure or dependency change.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `data-display` | modified | DAT-018, DAT-087, DAT-088, DAT-089, DAT-090 |

## Impact

- **Code:** `projects/medra/ui/src/lib/virtual-scroller/**`, `.changeset/virtual-scroller-parity.md`, `projects/site/src/app/pages/docs/components/virtual-scroller.page.ts`, `demos/virtual-scroller-*`, `content/docs/virtual-scroller-*.txt`, `e2e/site/virtual-scroller-docs.spec.ts`.
- **Interfaces:** new inputs `ariaLabel`, `ariaLabelledBy`, `tabindex`, `loadingLabel`, `lazy`, `step`; new templates `#item` (alias of the unnamed one) and `#loadingItem`; new types `VirtualScrollerItemContext<T>` and `VirtualScrollerLazyLoadEvent`; the item context gains `count`, `first`, `last`, `even`, `odd`. The viewport gains `role="list"` and `tabindex="0"`, rows gain `role="listitem"`. Existing inputs and outputs keep their behavior.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
