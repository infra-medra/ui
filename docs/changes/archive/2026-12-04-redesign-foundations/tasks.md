# Tasks: redesign-foundations

> In `tdd` mode: A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: FND-001 Grouped Foundations navigation and prerendered pages

- [x] T001 [TEST] [FND-001] Write unit and e2e tests for `FND-001.S1` covering grouped `FOUNDATIONS_GROUPS` slugs (`overview`, `brand-identity`, `color`, `typography`, `spacing`, `shape-elevation`, `motion`, `iconography`, `design-tokens`, `theming`, `accessibility`, `forms`, `overlays`, `i18n`) and sidebar group rendering in `projects/site/src/app/nav/site-nav.spec.ts` and `e2e/site/foundations.spec.ts` — verify: tests fail (red)
  - evidence red 2026-12-04: `npx jest projects/site/src/app/nav/site-nav.spec.ts` exit 1 — "● site-nav FOUNDATIONS_GROUPS › FND-001.S1: organizes Foundations into the 5 expected groups and 14 slugs | expect(received).toEqual(expected) // deep equality | - Expected  - 29"
- [x] T002 [FND-001] after T001 Update `FOUNDATIONS_GROUPS`, `NavItem.badge`, and `SiteSidebar` `NEW` badge rendering in `projects/site/src/app/nav/site-nav.ts` and `projects/site/src/app/shell/site-sidebar.ts` — verify: `site-nav.spec.ts` passes (green)
  - evidence green 2026-12-04: `npx jest projects/site/src/app/nav/site-nav.spec.ts` exit 0
- [x] T003 [FND-001] after T002 Build the shared Foundations page layout shell (`FoundationsLayoutComponent`) and visual pages (`overview`, `brand-identity`, `typography`, `spacing`, `shape-elevation`, `motion`, `iconography`, `design-tokens`, `accessibility`, `forms`, `overlays`, `i18n`) under `projects/site/src/app/pages/docs/foundations/` and wire `[slug].page.ts` — verify: `npm run build:site` and `FND-001.S1` e2e pass (green)
  - evidence green 2026-12-04: `npx playwright test --project=site --reporter=list e2e/site/foundations.spec.ts` exit 0

## Phase 2: FND-002 Interactive Color ramp and token copy

- [x] T004 [TEST] [FND-002] Write Playwright e2e test for `FND-002.S1` (switching `Utility` / `CSS variable` / `Hex` and clicking the `500` brand swatch shows copied feedback) in `e2e/site/foundations-color.spec.ts` — verify: test fails (red)
  - evidence red 2026-12-04: `npx playwright test --project=site --reporter=list e2e/site/foundations-color.spec.ts` exit 1 — ">  9 |     await main.getByRole('button', { name: 'CSS variable', exact: true }).click(); | |                                                                           ^ | 10 |     await main.getByRole('button', { name: /500/ }).first().click();"
- [x] T005 [FND-002] after T004 Implement `FoundationsColorComponent` with 11-step brand ramp, format toggle, click-to-copy tooltip, severity previews using `@medra.dev/ui`, surface contrast cards, and Do/Don't section in `projects/site/src/app/pages/docs/foundations/foundations-color.component.ts` — verify: `e2e/site/foundations-color.spec.ts` passes (green)
  - evidence green 2026-12-04: `npx playwright test --project=site --reporter=list e2e/site/foundations-color.spec.ts` exit 0

## Phase 3: FND-003 Live brand-color theming playground and CSS generator

- [x] T006 [TEST] [FND-003] Write Jest unit tests for the 11-step brand ramp color generator and CSS output formatter, and Playwright e2e test for `FND-003.S1` in `projects/site/src/app/pages/docs/foundations/brand-color-generator.spec.ts` and `e2e/site/foundations-theming.spec.ts` — verify: tests fail (red)
  - evidence red 2026-12-04: `npx jest projects/site/src/app/pages/docs/foundations/brand-color-generator.spec.ts` exit 1 — "You might want to include a file extension in your import, or update your 'moduleFileExtensions', which is currently ['ts', 'mts', 'html', 'js', 'json', 'mjs']. | See https://jestjs.io/docs/configuration#modulefileextensions-arraystring | > 1 | import {"
- [x] T007 [FND-003] after T006 Implement `brand-color-generator.ts` (Tailwind preset ramps + HSL/luminance 50–950 scale derivation from any hex color + CSS variable formatter) and `FoundationsThemingComponent` (interactive playground with preset dots, custom color picker, radius/preview/scope controls, live `@medra.dev/ui` Light/Dark preview, copyable CSS block, 3-step dark mode, and scoped `.promo` example) in `projects/site/src/app/pages/docs/foundations/` — verify: `brand-color-generator.spec.ts` and `e2e/site/foundations-theming.spec.ts` pass (green)
  - evidence green 2026-12-04: `npx jest projects/site/src/app/pages/docs/foundations/brand-color-generator.spec.ts` exit 0
