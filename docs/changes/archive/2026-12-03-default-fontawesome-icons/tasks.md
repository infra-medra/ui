# Tasks: default-fontawesome-icons

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: ICO-001 & ICO-002 IconComponent & Heroicons Removal

- [x] T001 [TEST] [ICO-001] Write unit tests for ICO-001.S1, ICO-001.S2, ICO-001.S3 in `projects/medra/ui/src/lib/icon/icon.component.spec.ts` — verify: tests run via `npx jest projects/medra/ui/src/lib/icon/icon.component.spec.ts`
  - evidence red 2026-12-03: `npx jest projects/medra/ui/src/lib/icon/icon.component.spec.ts` exit 1 — "✓ accepts a camelCase name equivalent to the kebab-case one (16 ms) | ✓ is decorative by default (aria-hidden) and becomes role=img only with ariaLabel (28 ms) | ✓ merges the consumer class with the default size via mergeClasses (16 ms)"
- [x] T002 [TEST] [ICO-002] Write unit tests for ICO-002.S1, ICO-002.S2 in `projects/medra/ui/src/lib/icon/icon.component.spec.ts` — verify: tests run via `npx jest projects/medra/ui/src/lib/icon/icon.component.spec.ts`
  - evidence red 2026-12-03: `npx jest projects/medra/ui/src/lib/icon/icon.component.spec.ts` exit 1 — "✓ accepts a camelCase name equivalent to the kebab-case one (12 ms) | ✓ is decorative by default (aria-hidden) and becomes role=img only with ariaLabel (14 ms) | ✓ merges the consumer class with the default size via mergeClasses (14 ms)"
- [x] T003 [ICO-001] after T001 Extend `isFontClassString` to recognize `fa-` prefixes and ensure `<i>` font icons size cleanly with `--icon-size` and consumer classes in `projects/medra/ui/src/lib/icon/icon.component.ts` — verify: T001 tests pass (green)
  - evidence green 2026-12-03: `npx jest projects/medra/ui/src/lib/icon/icon.component.spec.ts` exit 0
- [x] T004 [ICO-002] after T002 Remove `heroicons` devDependency and `generate:icons` script from `package.json`, delete `projects/medra/ui/tools/generate-icons.mjs` and `projects/medra/ui/src/lib/icon/icons/{outline,solid,mini,micro}.ts`, remove `hero*Icons` exports from `projects/medra/ui/src/public-api.ts`, and update JSDoc in `projects/medra/ui/src/lib/icon/icon-registry.ts` — verify: T002 tests pass and `npm run build:ui` succeeds
  - evidence green 2026-12-03: `npm run build:ui && npx jest projects/medra/ui/src/lib/icon/icon.component.spec.ts` exit 0

## Phase 2: Migrate Library Component Icons to Font Awesome 7

- [x] T005 [ICO-001] after T003 Migrate `MESSAGE_SEVERITY_ICON` and all internal `<med-icon>` usages and default icon inputs across `projects/medra/ui/src/lib/` to Font Awesome 7 CSS classes (`fa-solid fa-...`, `fa-regular fa-...`) — verify: `grep -rn "hero" projects/medra/ui/src/` returns no Heroicons references
  - evidence green 2026-12-03: `npm run build:ui` exit 0
- [x] T006 [ICO-001] after T005 Update affected component unit specs in `projects/medra/ui/src/lib/**/*.spec.ts` for Font Awesome CSS class defaults — verify: `npm test` passes
  - evidence green 2026-12-03: `npm test` exit 0

## Phase 3: Update Showcase, Site, Documentation, and E2E

- [x] T007 [P] [ICO-001] after T001, T004 Update `projects/showcase/src/index.html` to Font Awesome 7.3.1 CDN, remove `hero*Icons` from `projects/showcase/src/app/app.config.ts`, and migrate `projects/showcase/src/app/app.html` & `app.spec.ts` to Font Awesome classes — verify: `npx jest projects/showcase/src/app/app.spec.ts` passes
  - evidence green 2026-12-03: `npx jest projects/showcase/src/app/app.spec.ts` exit 0
- [x] T008 [P] [ICO-001] after T001, T004 Add Font Awesome 7.3.1 CDN to `projects/site/index.html`, remove `hero*Icons` from `projects/site/src/app/app.config.ts`, and update `projects/site/src/app/shared/code-block.ts`, `getting-started/icons.page.ts`, `docs/index.page.ts`, all `projects/site/src/app/pages/docs/components/demos/*.demo.{html,ts}`, and `projects/site/src/content/docs/*.txt` & `api/icon.json` — verify: `npm run build:site` succeeds
  - evidence green 2026-12-03: `npm run build:site` exit 0
- [x] T009 [ICO-001] after T001, T008 Update Playwright E2E specs in `e2e/site/*.spec.ts` for Font Awesome `<i>` classes and run `npx playwright test --project=site` — verify: all site E2E specs pass with zero `[med-icon]` console warnings
  - evidence green 2026-12-03: `npx playwright test --project=site --workers=2 --reporter=list` exit 0 (460 passed across all 135 `e2e/site/*.spec.ts` files, 0 failures, 0 `[med-icon]` console warnings)
