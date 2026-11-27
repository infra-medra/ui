# Tasks: document-split-button-parity

- [x] T001 [TEST] Add Playwright E2E spec `e2e/site/split-button-docs.spec.ts` — verify: `npx playwright test --reporter=list --project=site e2e/site/split-button-docs.spec.ts`
  - evidence red 2026-11-27: `npx playwright test --reporter=list --project=site e2e/site/split-button-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"
- [x] T002 [after T001] Update `projects/site/src/app/pages/docs/components/split-button.page.ts` with `EXAMPLES` (`example-*`) and all 11 sections, `.txt` prose files, and demo components — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/split-button-docs.spec.ts`
  - evidence green 2026-11-27: `npx playwright test --reporter=list --project=site e2e/site/split-button-docs.spec.ts` exit 0
