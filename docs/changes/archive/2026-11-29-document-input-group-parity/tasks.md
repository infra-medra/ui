# Tasks: document-input-group-parity

- [x] T001 [TEST] Add failing Playwright E2E spec `e2e/site/input-group-docs.spec.ts` covering all 7 `EXAMPLES` sections (`Basic`, `Multiple`, `Button`, `Checkbox & Radio`, `Float Label`, `Sizes`, `Accessibility`), TOC links, and interactive controls — verify: `npx playwright test --reporter=list --project=site e2e/site/input-group-docs.spec.ts`
  - evidence red 2026-11-29: `npx playwright test --reporter=list --project=site e2e/site/input-group-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"
- [x] T002 [after T001] Update `projects/site/src/app/pages/docs/components/input-group.page.ts` with all 7 `EXAMPLES` sections, `.txt` prose files, and interactive demos, and build the site — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/input-group-docs.spec.ts`
  - evidence green 2026-11-29: `npx playwright test --reporter=list --project=site e2e/site/input-group-docs.spec.ts` exit 0
