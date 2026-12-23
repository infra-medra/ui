# Delta: organization-chart (slice 2)

## ADDED Requirements

### REQ ORG-L01: Layout from the data model
In canvas mode the chart SHALL position nodes from a pure layout computed from the data, not from DOM measurement: each parent centered over its visible children, siblings separated by `gap[0]`, levels separated by `gap[1]`, rows aligned by the tallest node of the level. `nodeSize` accepts a fixed `[width, height]` or a function of `(node, level)`.

#### Scenario ORG-L01.S1: Parent centered over children
- **Given** a parent with two children of width 100 and `gap` `[20, 40]`
- **When** the layout is computed
- **Then** the children are 120 apart on the cross axis and the parent center equals the midpoint of the children centers

### REQ ORG-L02: Collapsed branches
Collapsed nodes SHALL lay out as leaves and report the number of hidden descendants.

### REQ ORG-L03: Orientation and direction
`orientation="horizontal"` SHALL swap main and cross axes; RTL SHALL mirror the main axis (horizontal) or the cross axis (vertical).

### REQ ORG-L04: Linear cost
Layout of 50,000 visible nodes SHALL complete in a single linear pass pair (guarded by a timing test with a generous bound).

### REQ ORG-C01: Canvas mode
`viewport="canvas"` SHALL render the chart inside `med-canvas`; without it behavior is unchanged.

### REQ ORG-C02: Shared behavior
Selection modes, collapse state, outputs and node templates SHALL behave in canvas mode as in native mode.

### REQ ORG-C03: Culling
Only nodes intersecting the visible rectangle plus a margin SHALL be in the DOM.

### REQ ORG-S01: Search
`searchQuery` SHALL mark matching nodes and dim the others; the match count SHALL be announced politely.

### REQ ORG-S02: Navigate matches
Next/previous SHALL expand collapsed ancestors of the target match and focus it in the canvas.

### REQ ORG-S03: Focus a node
`focusNode(node)` SHALL do the same for any node.

### REQ ORG-P01: Path highlight and counter
The edges from the root to the selected node SHALL be highlighted; collapsed parents SHALL show their hidden descendant count.

### REQ ORG-K01: Keyboard along the layout
Arrow keys SHALL move along the layout (mirrored in RTL) and pan the canvas to the focused node.

### REQ ORG-T01: Toolbar and minimap
The toolbar SHALL offer search, orientation toggle and expand/collapse all; the minimap SHALL show layout boxes with selected/match/dim states.

### REQ CNV-009: Visible area (canvas, added in slice 2)
`med-canvas` SHALL expose `visibleArea()`, the part of the content inside the viewport in content space, so content can render only what is visible.
