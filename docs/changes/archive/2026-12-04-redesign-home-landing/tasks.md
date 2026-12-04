# Tasks: redesign-home-landing

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: HOM-001 Home Page Redesign & E2E

- [x] T001 [TEST] [HOM-001] Write Playwright E2E tests for HOM-001.S1 and HOM-001.S2 in `e2e/site/home.spec.ts` — verify: tests run against `/`
  - evidence red 2026-12-04: `npx playwright test e2e/site/home.spec.ts --project=site --workers=1 --reporter=list` exit 1 — "Call log: | - Expect 'toContainText' getByRole('heading', { level: 1 }) with timeout 5000ms | - waiting for getByRole('heading', { level: 1 })"
- [x] T002 [HOM-001] after T001 Redesign `projects/site/src/app/pages/index.page.ts` with the 8-section landing layout, live `@medra.dev/ui` components, dark mode sync, and responsive styling — verify: `npm run build:site` succeeds and `npx playwright test e2e/site/home.spec.ts --project=site --workers=1 --reporter=list` passes
  - evidence green 2026-12-04: `npm run build:site` exit 0
