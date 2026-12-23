# Tasks: org-chart-canvas-v2, slice 1

- [x] T001 [TEST] [CNV-001, CNV-003, CNV-005, CNV-007] Write failing Jest tests for `canvas-math.ts` (clamp, zoom at origin keeps the point fixed, pan, fit, focus, visible rect, minimap mapping both ways).
  - evidence red 2026-12-23: `npx jest projects/medra/ui/src/lib/canvas` exit 1 — "Cannot find module './canvas-math'"
- [x] T002 [CNV-001, CNV-003, CNV-005, CNV-007] after T001 Implement `canvas-math.ts`.
  - evidence green 2026-12-23: `npx jest projects/medra/ui/src/lib/canvas` 16 passed
- [x] T003 [TEST] [CNV-001, CNV-002, CNV-003, CNV-004, CNV-005, CNV-008] after T002 Write failing component tests: transform model and `viewportChange`, drag pan, interactive-child exemption, wheel zoom/pan, pinch, double-click, keyboard, programmatic API, reduced motion, ARIA.
  - evidence red 2026-12-23: `npx jest projects/medra/ui/src/lib/canvas/canvas.component.spec.ts` exit 1 — "Cannot find module './canvas.component'"
- [x] T004 [CNV-001, CNV-002, CNV-003, CNV-004, CNV-005, CNV-008] after T003 Implement `CanvasComponent`, `index.ts`, barrel line, `package.json` export, regenerate `subpath-map.json`.
  - evidence green 2026-12-23: `npx tsc --noEmit -p projects/medra/ui/tsconfig.lib.json && npx jest projects/medra/ui/src/lib/canvas` 46 passed
- [x] T005 [TEST] [CNV-006] after T004 Write failing tests for the toolbar (labels, disabled at limits, host template slot).
  - evidence red 2026-12-23: `npx jest projects/medra/ui/src/lib/canvas/canvas-toolbar.spec.ts` exit 1 — "NG0303: Can't bind to 'zoomInLabel' since it isn't a known property of 'med-canvas'"
- [x] T006 [CNV-006] after T005 Implement the toolbar.
  - evidence green 2026-12-23: `npx tsc --noEmit -p projects/medra/ui/tsconfig.lib.json && npx jest projects/medra/ui/src/lib/canvas` 54 passed
- [ ] T007 [TEST] [CNV-007] after T006 Write failing tests for the minimap (paint call, overlay rectangle tracking, press and drag pan, `aria-hidden`).
- [ ] T008 [CNV-007] after T007 Implement the minimap (`paintMinimap`, overlay, interactions).
- [ ] T009 [TEST] [CNV-001..CNV-008] after T008 Write failing Playwright checks on the docs page: real drag, wheel, Ctrl+wheel, pinch via touch events, minimap drag, toolbar, focus ring.
- [ ] T010 [CNV-001..CNV-008] after T009 Add the `Canvas` docs page (demos, English prose, API table, nav entry) so the e2e checks pass.
- [ ] T011 after T010 Update `docs/specs/canvas/spec.md` from the change delta, add the `minor` changeset, run `npm test`, `npm run build:ui`, `npm run build:site` and the new e2e.
