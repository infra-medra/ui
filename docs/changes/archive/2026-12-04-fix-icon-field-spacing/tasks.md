# Tasks: fix-icon-field-spacing

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: ICO-003 IconFieldIconDirective & Sizes Demo

- [x] T001 [TEST] [ICO-003] Add unit test for ICO-003.S1 in `projects/medra/ui/src/lib/icon-field/icon-field.component.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/icon-field/icon-field.component.spec.ts`
  - evidence red 2026-12-04: `npx jest projects/medra/ui/src/lib/icon-field/icon-field.component.spec.ts` exit 1 — "✓ is pointer-events-none by default (never steals a click meant for the input underneath) (9 ms) | ✓ a consumer class override can re-enable pointer events for a clickable icon (9 ms) | ✓ neither IconFieldComponent nor IconFieldIconDirective ever renders their own icon markup — `medIconFieldIcon` is"
- [x] T002 [ICO-003] after T001 Add `[--icon-size:1rem]` to `IconFieldIconDirective` in `projects/medra/ui/src/lib/icon-field/icon-field-icon.directive.ts` and proportional `size-3.5`/`size-5` classes in `projects/site/src/app/pages/docs/components/demos/icon-field-sizes.demo.html` — verify: `npx jest projects/medra/ui/src/lib/icon-field/icon-field.component.spec.ts`
  - evidence green 2026-12-04: `npx jest projects/medra/ui/src/lib/icon-field/icon-field.component.spec.ts` exit 0
- [x] T003 [ICO-003] after T002 Add real-browser Playwright clearance and proportional size assertions in `e2e/site/icon-field-docs.spec.ts`, rebuild site, and run Playwright — verify: `npx playwright test e2e/site/icon-field-docs.spec.ts --project=site --workers=1 --reporter=list`
  - evidence green 2026-12-04: `npx playwright test e2e/site/icon-field-docs.spec.ts --project=site --workers=1 --reporter=list` exit 0
