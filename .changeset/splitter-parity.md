---
"@medra.dev/ui": minor
---

Splitter: a gutter's `aria-orientation` now describes the separator line itself, following the ARIA `separator` role: `vertical` in a horizontal splitter (side-by-side panels) and `horizontal` in a vertical one; it used to mirror the splitter's `orientation`. Each panel now has an `id` (a new `id` input, generated when unset), referenced by the `aria-controls` of the gutter after it. Gutters move to the preceding panel's limits with Home and End. New `step` input sets the arrow-key step (default 1), and new `disabled` input disables every gutter. New `resizeMove` output (`SplitterResizeMoveEvent`) emits the sizes whenever a drag move or key step changes them, and new `panelCollapse` output (`SplitterPanelCollapseEvent`) emits when a double-click collapses or restores a panel. Nested splitters are supported.
