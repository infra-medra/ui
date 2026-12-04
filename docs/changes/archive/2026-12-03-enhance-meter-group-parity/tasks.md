# Tasks: enhance-meter-group-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: FBK-027 MeterGroup docs page

- [x] T001 [TEST] [FBK-027] Write Playwright E2E test for FBK-027.S1 verifying all nine sections, TOC anchors, prose, demos, code blocks, API table, segment proportions, vertical stacking, size thicknesses, templates, accessibility legend, and no missing icons in `e2e/site/meter-group-docs.spec.ts` — verify: tests fail (red)
  - evidence red 2026-12-03: `npx playwright test e2e/site/meter-group-docs.spec.ts --reporter=list` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"
- [x] T002 [FBK-027] after T001 Create prose files and demo components for Basic, Multiple, Icon, Label, Min and Max, Vertical, Size, Template, and Accessibility in `projects/site/src/app/pages/docs/components/demos/meter-group-basic.demo.ts` — verify: demo components compile cleanly
  - evidence green 2026-12-03: `npx ngc -p projects/site/tsconfig.app.json --noEmit` exit 0
- [x] T003 [FBK-027] after T002 Wire `EXAMPLES` and all nine demo sections into `DocsMeterGroup` in `projects/site/src/app/pages/docs/components/meter-group.page.ts` and remove `SITE-021.S4` from `e2e/site/component-toc.spec.ts` — verify: T001 E2E test and `component-toc.spec.ts` pass (green)
  - evidence green 2026-12-03: `npx playwright test e2e/site/meter-group-docs.spec.ts e2e/site/component-toc.spec.ts --reporter=list` exit 0
