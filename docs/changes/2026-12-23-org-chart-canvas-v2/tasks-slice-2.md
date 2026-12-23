# Tasks: org-chart-canvas-v2, slice 2

- [x] T101 [TEST] [ORG-L01..ORG-L04] Write failing Jest tests for `org-chart-layout.ts` (fixed and per-node sizes, centering, collapsed branches, hidden counts, horizontal, RTL, forest of roots, edges, bounds, 36,000+ node timing guard, 30,000-deep chain).
  - evidence red 2026-12-23: `npx jest projects/medra/ui/src/lib/organization-chart/org-chart-layout.spec.ts` exit 1 — "Cannot find module './org-chart-layout'"
- [x] T102 [ORG-L01..ORG-L04] after T101 Implement `org-chart-layout.ts`.
  - evidence green 2026-12-23: `npx tsc --noEmit -p projects/medra/ui/tsconfig.lib.json && npx jest projects/medra/ui/src/lib/organization-chart/org-chart-layout.spec.ts` 16 passed
- [x] T103 [TEST] [ORG-C01..ORG-C03] after T102 Write failing component tests for `viewport="canvas"` (renders inside `med-canvas`, positions from layout, collapse toggle relayout, selection modes, templates, ARIA tree attributes, culling).
  - evidence red 2026-12-23: `npx jest projects/medra/ui/src/lib/organization-chart/organization-chart-canvas.spec.ts` exit 1 — "NG0303: Can't bind to 'viewport' since it isn't a known property of 'med-organization-chart'"
- [x] T104 [ORG-C01..ORG-C03] after T103 Implement the canvas view and the flat node box.
  - evidence green 2026-12-23: `npx tsc --noEmit -p projects/medra/ui/tsconfig.lib.json && npx jest projects/medra/ui/src/lib/organization-chart projects/medra/ui/src/lib/canvas` organization-chart 100 passed (existing 89 untouched), canvas 66 passed
- [x] T105 [TEST] [ORG-S01..ORG-S03] after T104 Write failing tests for search, match highlighting, next/previous, expanding ancestors and focusing the match.
  - evidence red 2026-12-23: `npx jest projects/medra/ui/src/lib/organization-chart/organization-chart-search.spec.ts` exit 1 — "NG0303: Can't bind to 'searchQuery' since it isn't a known property of 'med-organization-chart'"
- [x] T106 [ORG-S01..ORG-S03] after T105 Implement search and `focusNode`.
  - evidence green 2026-12-23: `npx tsc --noEmit -p projects/medra/ui/tsconfig.lib.json && npx jest projects/medra/ui/src/lib/organization-chart projects/medra/ui/src/lib/canvas` 176 passed
- [ ] T107 [TEST] [ORG-P01, ORG-K01] after T104 Write failing tests for path highlight, collapsed counter and layout-based keyboard navigation (including RTL mirroring).
- [ ] T108 [ORG-P01, ORG-K01] after T107 Implement them.
- [ ] T109 [TEST] [ORG-T01] after T108 Write failing tests for the toolbar (search pill, orientation toggle, expand/collapse all) and minimap items from the layout.
- [ ] T110 [ORG-T01] after T109 Implement the toolbar and minimap wiring.
- [ ] T111 [TEST] after T110 Write failing Playwright checks on the docs page (canvas mode, search focus, horizontal, RTL, culling with a large chart).
- [ ] T112 after T111 Docs: demos, prose, API table, spec delta into `docs/specs/data-display/spec.md`, `minor` changeset; run `npm test`, `npm run build:ui`, `npm run build:site` and the e2e.
