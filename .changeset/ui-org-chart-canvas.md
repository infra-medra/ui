---
'@medra.dev/ui': minor
---

`med-organization-chart` gains an opt-in canvas mode (`viewport="canvas"`): the layout is computed from the data (`nodeSize` fixed or per node), the chart renders inside `med-canvas` with pan, zoom, minimap and a floating toolbar, and only the boxes near the visible area are rendered. New inputs: `orientation` (two-way, `vertical` | `horizontal`), `direction` (`ltr` | `rtl`), `nodeSize`, `searchQuery` (two-way), `searchFn`, `showToolbar`, `showMinimap` and the toolbar labels; new methods `focusNode`, `nextMatch`, `previousMatch`, `expandAll` and `collapseAll`. Search marks matches and dims the rest, the path from the root to the selection is highlighted, collapsed boxes show how many nodes they hide, and arrow keys follow the layout. Without `viewport="canvas"` the component behaves as before. `med-canvas` also exposes `visibleArea()` and now captures the pointer only after a 4 px drag, so a click on content inside it is no longer swallowed.
