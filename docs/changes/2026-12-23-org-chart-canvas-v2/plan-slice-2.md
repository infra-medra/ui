# Plan: org-chart-canvas-v2, slice 2 (org chart on the canvas)

Slice 1 (`med-canvas`) is in review (PR #31). This slice builds on it. Slices 3 to 5 get their own plans.

## Design

**Opt-in mode.** `viewport` input on `med-organization-chart`: `'native'` (default, today's behavior, untouched) or `'canvas'`. The new inputs below only apply in canvas mode, except `orientation` and `direction`, which also work in native mode through flex classes only if they stay cheap; if not, they are canvas-only and documented as such (decided in T008).

**Pure layout engine** (`org-chart-layout.ts`, no Angular, no DOM, so it can move to a worker later and scale to 50k nodes):
- Input: roots, `isExpanded(node)`, `nodeSize` (fixed `[w, h]` or `(node, level) => [w, h]`), `gap` `[h, v]`, `orientation`, `direction`.
- Algorithm: one post-order pass computes each subtree's extent on the cross axis (`max(node cross size, sum of child extents + gaps)`), one pre-order pass assigns positions (children centered under their parent, rows aligned by the tallest node of each level). Linear in the number of visible nodes.
- Output: `OrgChartLayout { boxes, edges, bounds }`. `boxes[i]` holds `node`, `level`, `parent` (index or -1), `x`, `y`, `width`, `height`, `childCount`, `hiddenCount` (descendants hidden by a collapse). `edges` are `{from, to}` index pairs with the elbow path computed by the view.
- `horizontal` swaps the axes; `rtl` mirrors the main or cross axis so roots sit on the right.

**Canvas view.** In canvas mode the chart renders inside `med-canvas`: nodes absolutely positioned from the layout (only boxes inside the visible rectangle plus a margin are rendered, which also serves slice 5), one SVG layer for the connectors, minimap items derived from the layout (`selected`, `match`, `dim` states). The node box visuals, templates (`#node`, `#togglerIcon`, `#collapseButton`, `#checkboxIcon`), selection modes, collapse state (`collapsedKeys`, `nodeExpand`, `nodeCollapse`) and tree ARIA are shared with the native mode through the existing `OrgChartHost`; a small flat node component renders one box at a layout position.

**Search and focus.** `searchQuery` input (model) plus a `searchFn` predicate input (default: case-insensitive label contains). Matches are highlighted, others dim; `Enter` in the toolbar search pill and next/previous buttons move through matches, expanding collapsed ancestors and calling `canvas.focus(box)`. A `nodeFocus` programmatic method `focusNode(node)` does the same.

**Path highlight.** The selected node (single mode) or the focused one highlights the edges from the root to it (teal accent), through a computed set of edge indexes.

**Collapsed counter.** A collapsed parent shows its `hiddenCount` badge; label is an input (`hiddenCountLabel`, default English).

**Toolbar.** The canvas toolbar slot gets the search pill, orientation toggle and expand/collapse all, with labelled inputs for every string.

**Keyboard and ARIA.** Same tree semantics as the native mode (`role="tree"`, `treeitem`, levels, `aria-expanded`, `aria-owns` is replaced by `aria-level`, `aria-setsize`, `aria-posinset`, since children are not DOM descendants). Arrow navigation moves along the layout (ArrowUp parent, ArrowDown first child, ArrowLeft/Right siblings, mirrored in RTL), and keyboard focus pans the canvas to the node.

## Constitution gates

| Article | How the plan satisfies it |
| --- | --- |
| I | Signals, `input()`/`model()`/`output()`, OnPush, no zone-dependent code |
| II | Tailwind/CVA tokens, `class` input, `dark:` variants |
| III | Reuses `med-canvas` and the icon wrapper |
| V | Layout engine tests first on plain data; pointer, culling, search focus and RTL verified in a real browser |
| VI | Tree roles, keyboard navigation along the layout, visible focus ring, matches announced through a polite live region (count of matches) |
| VIII | Every new label is an input with an English default |
| X | Ships in the next minor of the current Angular major |
| XI | Each test asserts every clause of its scenario |
