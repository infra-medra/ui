# Tasks: enhance-stepper-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [NAV-015] Write Jest tests for NAV-015.S1–S3 in the new `projects/medra/ui/src/lib/steps/steps-parity.spec.ts`, with the plan's untagged case — verify: `npx jest projects/medra/ui/src/lib/steps` tests fail (red)
  - evidence red 2026-12-01: `npx jest projects/medra/ui/src/lib/steps` exit 1 — "2. If 'med-steps' is a Web Component then add 'CUSTOM_ELEMENTS_SCHEMA' to the '@Component.schemas' of this component to suppress this message. | 3. To allow any property add 'NO_ERRORS_SCHEMA' to the '@Component.schemas' of this component. | at reportUnknownPropertyError (node_modules/@angular/core/"
- [x] T002 [TEST] [NAV-016] Write Jest tests for NAV-016.S1–S5 in the new `projects/medra/ui/src/lib/stepper/stepper-parity.spec.ts`, with the plan's untagged case — verify: `npx jest projects/medra/ui/src/lib/stepper/stepper-parity.spec.ts` tests fail (red)
  - evidence red 2026-12-01: `npx jest projects/medra/ui/src/lib/stepper/stepper-parity.spec.ts` exit 1 — "at directiveHostFirstCreatePass (node_modules/@angular/core/fesm2022/_debug_node-chunk.mjs:8089:5) | at ɵɵelementStart (node_modules/@angular/core/fesm2022/_debug_node-chunk.mjs:14192:41) | at PanelNavigationHostComponent_Template (ng:/PanelNavigationHostComponent.js:11:9)"
- [x] T003 [TEST] [NAV-017] Write Jest tests for NAV-017.S1–S2 in the new `projects/medra/ui/src/lib/stepper/stepper-vertical-parity.spec.ts`, with the plan's untagged cases — verify: `npx jest projects/medra/ui/src/lib/stepper/stepper-vertical-parity.spec.ts` tests fail (red)
  - evidence red 2026-12-01: `npx jest projects/medra/ui/src/lib/stepper/stepper-vertical-parity.spec.ts` exit 1 — "62 |     const fixture = create((host) => (host.profileDisabled = true)); | 63 |     const list = root(fixture).querySelector('nav ol')!; | > 64 |     expect(list.getAttribute('role')).toBe('toolbar');"
- [x] T004 [TEST] [NAV-036] Write `e2e/site/stepper-docs.spec.ts` for NAV-036.S1: the seven section ids in "On this page", each with prose, demo and code block; Basic advances with Next and jumps from a header step; Linear keeps later steps disabled until reached; Custom navigation moves with panel buttons and shows the completion message; Step template shows custom header content; Steps only changes the step without panels; Vertical moves with ArrowDown and Enter; Accessibility shows a header step whose `aria-controls` matches its panel's id — verify: `npx playwright test --reporter=list --project=site e2e/site/stepper-docs.spec.ts` tests fail (red)
  - evidence red 2026-12-01: `npx playwright test --reporter=list --project=site e2e/site/stepper-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"

## Phase 2: NAV-015 Steps template and controls

- [x] T005 [NAV-015] after T001 Add `controls` and `StepTemplateContext` in `projects/medra/ui/src/lib/steps/steps.types.ts` and `stepTemplate` with `aria-controls` and updated TSDoc in `projects/medra/ui/src/lib/steps/steps.component.ts`; add `.changeset/stepper-parity.md` (`minor`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/steps && npm run build:ui` passes (green)
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/steps && npm run build:ui` exit 0

## Phase 3: NAV-016 Public navigation, step template and panel links

- [x] T006 [NAV-016] after T002, T005 Add `panelId` in `projects/medra/ui/src/lib/stepper/step-panel.component.ts`; add `exportAs`, public `next()`/`back()`, the `#step` template in both orientations and `aria-controls` with updated TSDoc in `projects/medra/ui/src/lib/stepper/stepper.component.ts` — verify: `npx jest projects/medra/ui/src/lib/stepper/stepper-parity.spec.ts projects/medra/ui/src/lib/stepper/stepper.component.spec.ts && npm run build:ui` passes (green)
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/stepper/stepper-parity.spec.ts projects/medra/ui/src/lib/stepper/stepper.component.spec.ts && npm run build:ui` exit 0

## Phase 4: NAV-017 Vertical keyboard

- [x] T007 [NAV-017] after T003, T006 Make the vertical step column a vertical toolbar with a roving tabindex, ArrowUp/ArrowDown, Home/End and a focus ring, with updated TSDoc, in `projects/medra/ui/src/lib/stepper/stepper.component.ts` — verify: `npx jest projects/medra/ui/src/lib/stepper projects/medra/ui/src/lib/steps && npm run build:ui` passes (green)
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/stepper projects/medra/ui/src/lib/steps && npm run build:ui` exit 0

## Phase 5: NAV-036 Docs page

- [x] T008 [NAV-036] after T004, T007 Rewrite `projects/site/src/app/pages/docs/components/stepper.page.ts` with `EXAMPLES` and the seven sections, demos in `projects/site/src/app/pages/docs/components/demos/stepper-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/stepper-*.txt`, replacing the old demos and prose; add the pending vertical-layout item to `roadmap/roadmap-execucao.md` — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/stepper-docs.spec.ts` passes (green)
  - evidence green 2026-12-01: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/stepper-docs.spec.ts` exit 0

## Phase 6: Verify review fixes

- [x] T009 [NAV-016] after T008 Add characterization cases for behavior that already works, so they pass from the start rather than going red: an untagged Jest case in the new `projects/medra/ui/src/lib/stepper/stepper-review.spec.ts` (a back button inside the last panel, clicked, returns to the previous step) and the new `e2e/site/stepper-review.spec.ts` (the vertical demo's focused step has a non-`none` computed `box-shadow` after keyboard focus; the Linear demo's Review header step becomes a clickable button once reached); describe what the `#step` template replaces and its context in the `stepTemplate` TSDoc of `projects/medra/ui/src/lib/stepper/stepper.component.ts` — verify: `npx jest projects/medra/ui/src/lib/stepper projects/medra/ui/src/lib/steps && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/stepper-review.spec.ts e2e/site/stepper-docs.spec.ts` passes (green)
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/stepper projects/medra/ui/src/lib/steps && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/stepper-review.spec.ts e2e/site/stepper-docs.spec.ts` exit 0
