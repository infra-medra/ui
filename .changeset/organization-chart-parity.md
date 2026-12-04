---
"@medra.dev/ui": minor
---

OrganizationChart: accept an array of roots in `value`, add `gap`, `collapsible`, the two-way `collapsedKeys` model (with `key` on `OrgChartNode` and the `OrgChartCollapsedKeys` type), a chart-wide `selectable` switch, and the `nodeSelect`/`nodeUnselect` outputs. `OrgChartNode` gains a typed `data` field. Nodes now use tree semantics: the chart is a `tree`, each node box a `treeitem` with `aria-level`, `aria-expanded`, `aria-owns` and `aria-selected` (or `aria-checked` in checkbox mode) instead of `role="button"` with `aria-pressed`. The expand and collapse labels now reach every node, not only the root.
