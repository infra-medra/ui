# Proposal: org-chart-canvas-v2

## Why

`med-organization-chart` renders a static, natively scrolling tree. It has selection, collapse and templates, but a real organization chart (hundreds of people, several levels) also needs to be navigated like a map: pan and zoom, an overview, a horizontal layout, finding a person, rearranging the tree, and getting the result out as an image or a document. Those are the features users reach for in commercial suites and the ones missing from the community org chart libraries (for example, `ngx-interactive-org-chart` has pan/zoom, a minimap and drag-and-drop, but no documented search or export).

The pan/zoom/overview machinery is not specific to org charts. Extracting it as a reusable canvas primitive lets the org chart use it now and future diagram, image-viewer and PDF-viewer components reuse it later.

A visual prototype (light, dark and a states sheet) was approved on 2026-12-23: floating glass toolbar and search pill, dotted canvas, hairline cards with radius 14, teal brand accent for the active path, collapsed counters and a minimap.

## What Changes

1. A new `canvas` primitive (`@medra.dev/ui/canvas`, `med-canvas`): a pannable, zoomable viewport around projected content, with fit-to-content, programmatic pan/zoom/focus and an optional minimap.
2. `med-organization-chart` gains an opt-in canvas mode and a layout `orientation` (`vertical` | `horizontal`), RTL support, search with focus on the match, and a floating toolbar. Existing inputs, outputs and templates keep their meaning; without the new inputs the component behaves as today.
3. Export of the chart as SVG and PNG, and a print-ready layout for PDF.
4. Drag-and-drop reorganization that never mutates the consumer's data: it emits a move request and ships pure, immutable tree helpers.
5. Scale: rendering that stays smooth with thousands of nodes.

## Scope

### In scope
- Slice 1: `med-canvas` (pan with pointer and touch, wheel zoom, pinch zoom, double-click zoom, keyboard pan/zoom, `fit()`, `zoomTo()`, `panTo()`, `focus(element)`), the minimap with a draggable viewport, and the floating toolbar parts (zoom controls, fit). Jest tests plus real-browser (Playwright) checks for the layout- and pointer-dependent behavior.
- Slice 2: org chart on the canvas, `orientation`, RTL, search and focus, connector highlighting for the path to the selection, the collapsed counter, the toolbar and the docs-site examples.
- Slice 3: SVG and PNG export, print layout.
- Slice 4: drag-and-drop with `canDrag` / `canDrop` predicates, auto-pan near the edges, Esc to cancel, and tree helpers (`moveNode`, `findNode`, `removeNode`, `addNode`).
- Slice 5: virtualization and level-of-detail rendering, a flat-list (`id`/`parentId`) to tree adapter.
- Documentation (site examples, prose, API table), spec updates and a `minor` changeset per slice that ships.

### Out of scope
- Matrix (dotted-line) reporting relations and version comparison. They are good follow-ups, but they need a data-model decision and are not part of this change.
- A generic diagram/flow editor, a PDF viewer and Office-document viewers. The canvas is designed so they can reuse it, but they are separate proposals.
- Changing the default behavior of the current `med-organization-chart` when no new input is set.
- Any translation service: all new labels are inputs with English defaults (Constitution Article VIII).

## Track

**Track:** full
**Rationale:** adds a new public primitive and a large public API surface to an existing component, with pointer, touch and layout behavior that only a real browser can verify. It needs a technical plan, test-first tasks, change gates and phased delivery.

## Capabilities

| Capability | Status | Requirements |
| --- | --- | --- |
| canvas | new | to be assigned in the spec (`CNV-*`) |
| organization-chart | modified | to be assigned in the spec (existing `ORG-*` plus new) |

## Impact

- **Code:** new `projects/medra/ui/src/lib/canvas/` (own entry point), `projects/medra/ui/src/lib/organization-chart/`, `projects/site` docs pages, demos and prose, `e2e/site/`.
- **Interfaces:** new `@medra.dev/ui/canvas` entry point and `subpath-map.json` entries; new inputs, outputs and templates on `med-organization-chart`. No breaking change.
- **Data:** none.
- **Dependencies:** none planned. PNG and SVG export use the browser (serialize to SVG, rasterize on a canvas). PDF goes through the browser's print dialog instead of a bundled PDF library, to keep the package dependency-free (`tslib` only).

## Open Questions

1. **Canvas vs. native scroll.** Should the canvas mode be an explicit opt-in input on the org chart (`viewport="canvas"`), or a separate wrapper component the consumer composes (`<med-canvas><med-organization-chart/></med-canvas>`)? The proposal assumes both are possible and recommends the explicit input for discoverability, with the wrapper as the underlying mechanism.
2. **Minimap rendering.** Scaled-down DOM clone, a `<canvas>` drawing of node rectangles, or an SVG built from the layout model. The prototype uses simple rectangles, which suggests drawing from the layout model (cheapest and independent of node templates).
3. **PDF.** Is "print to PDF through the browser" acceptable for v1, or is a generated multi-page PDF a hard requirement? The latter needs a dependency (or a lot of own code) and would change the package's dependency-free posture.
4. **Scale target.** What is the largest organization the chart must handle smoothly (for example 500, 5,000 or 50,000 nodes)? It decides whether slice 5 is virtualization or only level-of-detail rendering.
5. **Delivery.** One release per slice (recommended: canvas first, then org chart on canvas) or a single release at the end.
