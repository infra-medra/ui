# Tasks: enhance-progress-spinner-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [FBK-012] Write Jest tests for FBK-012.S1–S8 in the new `projects/medra/ui/src/lib/progress-spinner/progress-spinner-parity.spec.ts`, with the plan's untagged cases — verify: `npx jest projects/medra/ui/src/lib/progress-spinner` tests fail (red)
  - evidence red 2026-12-01: `npx jest projects/medra/ui/src/lib/progress-spinner` exit 1 — "2. If 'med-progress-spinner' is a Web Component then add 'CUSTOM_ELEMENTS_SCHEMA' to the '@Component.schemas' of this component to suppress this message. | 3. To allow any property add 'NO_ERRORS_SCHEMA' to the '@Component.schemas' of this component. | at reportUnknownPropertyError (node_modules/@an"
- [x] T002 [TEST] [FBK-019] Write `e2e/site/progress-spinner-docs.spec.ts` for FBK-019.S1: the seven section ids in "On this page", each with prose, demo and code block; Basic shows a spinning status; Severity shows five colors; Sizes shows three sizes; Custom shows a thicker, faster spinner with a filled background; Determinate shows a still arc with its value in the center; Dynamic reaches 100 and restarts; Accessibility shows a spinner named by its visible text — verify: `npx playwright test --reporter=list --project=site e2e/site/progress-spinner-docs.spec.ts` tests fail (red)
  - evidence red 2026-12-01: `npx playwright test --reporter=list --project=site e2e/site/progress-spinner-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"

## Phase 2: FBK-012 Determinate mode and options

- [x] T003 [FBK-012] after T001 Add `value`, `min`, `max`, `showValue`, `unit`, `animationDuration`, `fill` and `ariaLabelledBy`, the determinate arc and roles, the duration variable with the reduced-motion speed, and the rewritten TSDoc in `projects/medra/ui/src/lib/progress-spinner/progress-spinner.component.ts`, and add `.changeset/progress-spinner-parity.md` (`minor`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/progress-spinner projects/medra/ui/src/lib/block-ui projects/medra/ui/src/lib/data-table && npm run build:ui` passes (green)
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/progress-spinner projects/medra/ui/src/lib/block-ui projects/medra/ui/src/lib/data-table && npm run build:ui` exit 0

## Phase 3: FBK-019 Docs page

- [x] T004 [FBK-019] after T002, T003 Rewrite `projects/site/src/app/pages/docs/components/progress-spinner.page.ts` with `EXAMPLES` and the seven sections, demos in `projects/site/src/app/pages/docs/components/demos/progress-spinner-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/progress-spinner-*.txt` — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/progress-spinner-docs.spec.ts` passes (green)
  - evidence green 2026-12-01: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/progress-spinner-docs.spec.ts` exit 0

## Phase 4: Review fixes (r1)

- [x] T005 [TEST] [FBK-012] after T004 Write Jest tests in the new `projects/medra/ui/src/lib/progress-spinner/progress-spinner-render.spec.ts`: a determinate arc uses `stroke-linecap="butt"` and an indeterminate one `round`; the centered value has the `fill-surface-900` and `dark:fill-surface-0` classes and no `fill="currentColor"` — verify: `npx jest projects/medra/ui/src/lib/progress-spinner/progress-spinner-render.spec.ts` tests fail (red)
  - evidence red 2026-12-01: `npx jest projects/medra/ui/src/lib/progress-spinner/progress-spinner-render.spec.ts` exit 1 — "38 |   it('uses butt caps on a determinate arc, so 0 paints nothing and the arc only closes at 100', () => { | 39 |     setValue(0); | > 40 |     expect(arc().getAttribute('stroke-linecap')).toBe('butt');"
- [x] T006 [FBK-012, FBK-019] after T005 Use `butt` caps in determinate mode and the neutral value fill in `projects/medra/ui/src/lib/progress-spinner/progress-spinner.component.ts`, state in its TSDoc and in `projects/site/src/content/docs/progress-spinner-determinate.txt` that the centered value needs `lg` or larger, reword `projects/site/src/content/docs/progress-spinner-basic.txt` and `progress-spinner-accessibility.txt` so they promise no announcement, and add `e2e/site/progress-spinner-motion.spec.ts` (FBK-012.S8 in Chromium with and without `reducedMotion: 'reduce'`) — verify: `npx jest projects/medra/ui/src/lib/progress-spinner && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/progress-spinner-docs.spec.ts e2e/site/progress-spinner-motion.spec.ts` passes (green)
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/progress-spinner && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/progress-spinner-docs.spec.ts e2e/site/progress-spinner-motion.spec.ts` exit 0
