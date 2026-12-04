# Tasks: document-accordion-parity

- [x] T001 [TEST] Add Playwright E2E spec `e2e/site/accordion-docs.spec.ts` — verify: `npx playwright test --reporter=list --project=site e2e/site/accordion-docs.spec.ts`
  - evidence red 2026-11-26: `npx playwright test --reporter=list --project=site e2e/site/accordion-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"
- [x] T002 [after T001] Update `projects/site/src/app/pages/docs/components/accordion.page.ts` with `EXAMPLES` (`example-*`) and all 8 sections, `.txt` prose files, and demo components — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/accordion-docs.spec.ts`
  - evidence green 2026-11-26: `npx playwright test --reporter=list --project=site e2e/site/accordion-docs.spec.ts` exit 0
