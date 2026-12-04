# Tasks: enhance-avatar-group-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: FBK-024 AvatarGroup docs page

- [x] T001 [TEST] [FBK-024] Write Playwright E2E test for FBK-024.S1 verifying all five sections, TOC anchors, prose, demos, code blocks, API table, loaded images, and no missing icons in `e2e/site/avatar-group-docs.spec.ts` — verify: tests fail (red)
  - evidence red 2026-12-03: `npx playwright test e2e/site/avatar-group-docs.spec.ts --reporter=list` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"
- [x] T002 [FBK-024] after T001 Create prose files and demo components for Basic, Size, Overflow, Ring, and Accessibility in `projects/site/src/app/pages/docs/components/demos/avatar-group-basic.demo.ts` — verify: demo components compile cleanly
  - evidence green 2026-12-03: `npx ngc -p projects/site/tsconfig.app.json --noEmit` exit 0
- [x] T003 [FBK-024] after T002 Wire `EXAMPLES` and all five demo sections into `DocsAvatarGroup` in `projects/site/src/app/pages/docs/components/avatar-group.page.ts` — verify: T001 E2E test passes (green)
  - evidence green 2026-12-03: `npx playwright test e2e/site/avatar-group-docs.spec.ts --reporter=list` exit 0
