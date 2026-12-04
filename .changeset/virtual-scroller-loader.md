---
"@medra.dev/ui": minor
---

VirtualScroller: new `showLoader` shows, while `loading`, either the new `#loader` template in every rendered row or an overlay over the viewport with the new `#loaderIcon` template or a spinner labelled `loadingLabel` (`VirtualScrollerLoaderIconContext`); the list has `aria-busy="true"` while `loading`. New `delay` waits for the rendered range to settle before the `lazyLoad` check, showing the loader meanwhile with `showLoader`. `orientation="both"` now renders a grid: `itemSize` accepts `[rowHeight, cellWidth]`, rows may be wider than the viewport and scroll sideways, and templates receive `cellWidth`.
