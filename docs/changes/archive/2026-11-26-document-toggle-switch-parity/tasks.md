# Tasks: document-toggle-switch-parity

- [x] T002 [TEST] Add Playwright E2E spec `e2e/site/toggle-switch-docs.spec.ts` — verify: `npx playwright test --reporter=list --project=site e2e/site/toggle-switch-docs.spec.ts`
  - evidence red 2026-11-26: `npx playwright test --reporter=list --project=site e2e/site/toggle-switch-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"
- [x] T001 [after T002] Update `projects/site/src/app/pages/docs/components/toggle-switch.page.ts` with `EXAMPLES` and all 8 sections, prose `.txt` files, and demo components — verify: `npm run build:site`
  - evidence manual 2026-11-26: npm run build:site exited 0 and toggle-switch-docs.spec.ts passed
