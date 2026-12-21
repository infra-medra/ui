---
'@medra.dev/ui': minor
---

Fix list semantics flagged by axe-core: `med-paginator` no longer renders `<ul role="toolbar">` with `<li>` children (the toolbar role removed the list semantics, so every `<li>` was orphaned); it is now a `role="toolbar"` `<div>` with `<div>` slots. `med-panel-menu` rendered its items through `<med-panel-menu-node>` wrapper elements between the `<ul>` and the `<li>`, which axe rejects as invalid list children; each node is now the `<li>` itself (`li[med-panel-menu-node]`, internal) and separators are a `role="separator"` element inside a regular list item.
