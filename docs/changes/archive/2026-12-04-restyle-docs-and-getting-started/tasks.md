# Tasks: restyle-docs-and-getting-started

> In `tdd` mode: A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: DOC-001 Centered docs shell alignment

- [x] T001 [TEST] [DOC-001] Add Playwright assertion for `DOC-001.S1` (1440px centered docs container with symmetrical margins and zero horizontal overflow) in `e2e/site/foundations.spec.ts` — verify: test fails (red)
  - evidence red 2026-12-04: `npx playwright test --project=site --reporter=list -g 'DOC-001.S1' e2e/site/foundations.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' getByTestId('docs-shell') with timeout 5000ms | - waiting for getByTestId('docs-shell')"
- [x] T002 [DOC-001] after T001 Add `mx-auto w-full max-w-7xl` container alignment to `projects/site/src/app/pages/docs.page.ts`, `projects/site/src/app/shell/site-header.ts`, and `projects/site/src/app/app.ts` — verify: `DOC-001.S1` passes (green)
  - evidence green 2026-12-04: `npx playwright test --project=site --reporter=list e2e/site/foundations.spec.ts e2e/site/header.spec.ts` exit 0

## Phase 2: DOC-002 Restyled Foundations pages (Brand identity, Design tokens, Forms, Overlays, i18n)

- [x] T003 [TEST] [DOC-002] Add Playwright assertions for `DOC-002.S1` covering structured `h2` sections and visual/interactive elements on `brand-identity`, `design-tokens`, `forms`, `overlays`, and `i18n` in `e2e/site/foundations.spec.ts` — verify: tests fail (red)
  - evidence red 2026-12-04: `npx playwright test --project=site --reporter=list -g 'DOC-002.S1' e2e/site/foundations.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('#brand-mark') with timeout 5000ms | - waiting for locator('#brand-mark')"
- [x] T004 [DOC-002] after T003 Upgrade `brand-identity`, `design-tokens`, `forms`, `overlays`, and `i18n` with structured visual cards, token tables, TOC anchors, and live `@medra.dev/ui` examples in `projects/site/src/app/pages/docs/foundations/foundations-visual-pages.component.ts` — verify: `DOC-002.S1` passes (green)
  - evidence green 2026-12-04: `npx playwright test --project=site --reporter=list e2e/site/foundations.spec.ts` exit 0 [test-edited: e2e/site/foundations.spec.ts +2/-2 weakening (an assertion was removed or changed); reason "Scope brand-identity lockup selector to main article to avoid strict mode collision with site header lockup"]

## Phase 3: DOC-003 Restyled Getting Started pages

- [x] T005 [TEST] [DOC-003] Add Playwright assertions for `DOC-003.S1` covering structured layout, code blocks, and Prev/Next navigation across `introduction`, `installation`, `quick-start`, and `icons` in `e2e/site/getting-started.spec.ts` — verify: tests fail (red)
  - evidence red 2026-12-04: `npx playwright test --project=site --reporter=list -g 'DOC-003.S1' e2e/site/getting-started.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('main article h1') with timeout 5000ms | - waiting for locator('main article h1')"
- [x] T006 [DOC-003] after T005 Create a shared `GettingStartedLayoutComponent` and restyle `introduction.page.ts`, `installation.page.ts`, `quick-start.page.ts`, and `icons.page.ts` under `projects/site/src/app/pages/docs/getting-started/` — verify: `npm run build:site` and `DOC-003.S1` pass (green)
  - evidence green 2026-12-04: `npm run build:site && npx playwright test --project=site --reporter=list e2e/site/getting-started.spec.ts e2e/site/foundations.spec.ts e2e/site/header.spec.ts e2e/site/ssr.spec.ts` exit 0
