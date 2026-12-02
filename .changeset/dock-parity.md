---
"@medra.dev/ui": minor
---

Dock: `position` gains `left` and `right`, which stack the items in a column; the toolbar now has `aria-orientation`. Items honor `routerLink`, `url`, `target` and `visible`. New `ariaLabelledBy` and `tooltipPosition` inputs, `dockFocus` and `dockBlur` outputs, and an `index` in the `#item` template context (`DockItemTemplateContext`). Tooltips now open away from the dock's edge by default, so a `top` dock shows them below its items; set `tooltipPosition="top"` for the previous behavior.
