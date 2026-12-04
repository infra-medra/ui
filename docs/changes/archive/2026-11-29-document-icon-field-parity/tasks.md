# Tasks: document-icon-field-parity

- [x] T001 [TEST] Add failing Playwright E2E spec `e2e/site/icon-field-docs.spec.ts` covering all 4 `EXAMPLES` sections (`Basic`, `Sizes`, `Float Label`, `Accessibility`), TOC links, and interactive input focus/value — verify: `npx playwright test --reporter=list --project=site e2e/site/icon-field-docs.spec.ts`
  - evidence red 2026-11-29: `npx playwright test --reporter=list --project=site e2e/site/icon-field-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"
- [x] T002 [after T001] Update `projects/site/src/app/pages/docs/components/icon-field.page.ts` with all 4 `EXAMPLES` sections, `.txt` prose files, and interactive demos, and build the site — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/icon-field-docs.spec.ts`
  - evidence green 2026-11-29: `npx playwright test --reporter=list --project=site e2e/site/icon-field-docs.spec.ts` exit 0
