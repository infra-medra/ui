---
"@medra.dev/ui": minor
---

VirtualScroller: the viewport is now a focusable `list` (new `tabindex`, `ariaLabel` and `ariaLabelledBy` inputs) and every rendered row a `listitem` with `aria-setsize` and `aria-posinset`; the loading row's spinner label comes from the new `loadingLabel` input. The item template can be declared as `#item` and now also receives `count`, `first`, `last`, `even` and `odd` (typed as `VirtualScrollerItemContext<T>`); a new `#loadingItem` template renders for `null`/`undefined` items. New placeholder lazy loading: with `lazy`, `items` holds the whole list and `lazyLoad` asks for the rendered rows not requested yet, in `step`-sized blocks when `step` is set (`VirtualScrollerLazyLoadEvent`). Rows also render correctly when the rendered range changes without other change detection, and append-style `lazyLoad` now re-checks the current range when the item count grows. Horizontal lists now lay their items out in one row.
