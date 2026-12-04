# Tasks: enhance-image-compare-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [CNT-021] Write Jest tests for CNT-021.S1–S10 in the new `projects/medra/ui/src/lib/image-compare/image-compare-parity.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/image-compare/image-compare-parity.spec.ts` tests fail (red)
  - evidence red 2026-12-03: `npx jest projects/medra/ui/src/lib/image-compare/image-compare-parity.spec.ts` exit 1 — "157 |     const root = host(fixture); | 158 |     const classes = Array.from(handle(root).classList); | > 159 |     expect(classes).toContain('focus-visible:ring-(length:--focus-ring-width)');"
- [x] T002 [TEST] [CNT-111] Write `e2e/site/image-compare-docs.spec.ts` for CNT-111.S1: the six section ids in "On this page", each with prose, demo and code block, and each demo's behavior as the scenario lists it — verify: `npx playwright test --reporter=list --project=site e2e/site/image-compare-docs.spec.ts` tests fail (red)
  - evidence red 2026-12-03: `npx playwright test --reporter=list --project=site e2e/site/image-compare-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"

## Phase 2: CNT-021 Ring, touch, focus, description, templates and handle inputs

- [x] T003 [CNT-021] after T001 Implement the typed ring, `touch-pan-y`, pointer focus, the alt description with `beforeLabel` and `afterLabel`, the templates, optional sources, `ariaLabelledby`, `tabindex`, `handleClass`, `valueText` and the page keys in `projects/medra/ui/src/lib/image-compare/image-compare.component.ts`; rewrite its TSDoc; add `.changeset/image-compare-parity.md` (`minor`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/image-compare && npm run build:ui` passes (green)
  - evidence green 2026-12-03: `npx jest projects/medra/ui/src/lib/image-compare && npm run build:ui` exit 0

## Phase 3: CNT-111 Docs page

- [x] T004 [CNT-111] after T002, T003 Rewrite `projects/site/src/app/pages/docs/components/image-compare.page.ts` with `EXAMPLES` and the six sections, demos in `projects/site/src/app/pages/docs/components/demos/image-compare-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/image-compare-*.txt`, replacing the old demo and prose — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/image-compare-docs.spec.ts` passes (green)
  - evidence green 2026-12-03: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/image-compare-docs.spec.ts` exit 0

## Phase 4: Review r1 fixes

- [x] T005 [TEST] [CNT-021] Write Jest tests for CNT-021.S11 in the new `projects/medra/ui/src/lib/image-compare/image-compare-touch.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/image-compare/image-compare-touch.spec.ts` tests fail (red)
  - evidence red 2026-12-03: `npx jest projects/medra/ui/src/lib/image-compare/image-compare-touch.spec.ts` exit 1 — "68 |     vertical.root.dispatchEvent(touch('pointercancel', 160, 80, 1)); | 69 |     vertical.fixture.detectChanges(); | > 70 |     expect(vertical.fixture.componentInstance.position).toBe(50);"
- [x] T006 [CNT-021] after T005 Wait for a horizontal move or a tap before a touch commits or focuses, with a separate `pointercancel` handler, in `projects/medra/ui/src/lib/image-compare/image-compare.component.ts` and its TSDoc; reword the changeset's touch sentence; add ArrowUp/ArrowDown to `projects/site/src/content/docs/image-compare-accessibility.txt` — verify: `npx jest projects/medra/ui/src/lib/image-compare && npm run build:ui` passes (green)
  - evidence green 2026-12-03: `npx jest projects/medra/ui/src/lib/image-compare && npm run build:ui` exit 0
- [x] T007 [CNT-111] after T002, T006 Strengthen the focus-ring check in `e2e/site/image-compare-docs.spec.ts` (no 1px-spread ring layer before focus, `:focus-visible` and a 1px-spread layer after ArrowRight) and assert the focused handle in CNT-021.S2 and S10 of `image-compare-parity.spec.ts`, both with the user's authorization (review r1, F-01 and F-04) — verify: `npm run build:site && npx jest projects/medra/ui/src/lib/image-compare && npx playwright test --reporter=list --project=site e2e/site/image-compare-docs.spec.ts` passes (green)
  - evidence green 2026-12-03: `npm run build:site && npx jest projects/medra/ui/src/lib/image-compare && npx playwright test --reporter=list --project=site e2e/site/image-compare-docs.spec.ts` exit 0 [test-edited: projects/medra/ui/src/lib/image-compare/image-compare-parity.spec.ts +3/-0 additive; reason "User authorized strengthening the focus-ring E2E check and asserting the focused handle in CNT-021.S2 and S10 (review r1, F-01 and F-04)"] [test-edited: e2e/site/image-compare-docs.spec.ts +7/-3 other (3 line(s) of the red version were removed or edited); reason "User authorized strengthening the focus-ring E2E check and asserting the focused handle in CNT-021.S2 and S10 (review r1, F-01 and F-04)"]

## Phase 5: Review r2 fix

- [x] T008 [TEST] [CNT-021] Write the new `e2e/site/image-compare-touch.spec.ts` for CNT-021.S11 in a real browser: on a touch screen, a tap on the Basic demo moves the position to where it tapped and leaves the handle focused — verify: `npx playwright test --reporter=list --project=site e2e/site/image-compare-touch.spec.ts` tests fail (red)
  - evidence red 2026-12-03: `npx playwright test --reporter=list --project=site e2e/site/image-compare-touch.spec.ts` exit 1 — "Call log: | - Expect 'toBeFocused' locator('app-image-compare-basic-demo').getByRole('slider') with timeout 5000ms | - waiting for locator('app-image-compare-basic-demo').getByRole('slider')"
- [x] T009 [CNT-021] after T008 Prevent the default of the host's `mousedown` unless disabled in `projects/medra/ui/src/lib/image-compare/image-compare.component.ts`, with its TSDoc — verify: `npx jest projects/medra/ui/src/lib/image-compare && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/image-compare-touch.spec.ts e2e/site/image-compare-docs.spec.ts` passes (green)
  - evidence green 2026-12-03: `npx jest projects/medra/ui/src/lib/image-compare && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/image-compare-touch.spec.ts e2e/site/image-compare-docs.spec.ts` exit 0

## Phase 6: Review r3 fix

- [x] T010 [CNT-021] after T008, T009 Make `e2e/site/image-compare-touch.spec.ts` wait for the emulated `mousedown` that follows the tap (a document listener counting it, polled above 0) before checking focus, and load the page with `networkidle`, with the user's authorization (review r3, F-01) — verify: `npx playwright test --reporter=list --project=site e2e/site/image-compare-touch.spec.ts` passes (green)
  - evidence green 2026-12-03: `npx playwright test --reporter=list --project=site e2e/site/image-compare-touch.spec.ts` exit 0 [test-edited: e2e/site/image-compare-touch.spec.ts +14/-3 other (3 line(s) of the red version were removed or edited); reason "User authorized waiting for the emulated mousedown and loading with networkidle in the touch E2E (review r3, F-01)"]
- [x] T011 [CNT-021] after T010 In `e2e/site/image-compare-touch.spec.ts`, poll the position until it is below 30 (the start value 50 already satisfies "above 10") and then assert it is above 10, with the user's authorization — verify: `npx playwright test --reporter=list --project=site e2e/site/image-compare-touch.spec.ts --repeat-each=10` passes (green)
  - evidence green 2026-12-03: `npx playwright test --reporter=list --project=site e2e/site/image-compare-touch.spec.ts --repeat-each=10` exit 0 [test-edited: e2e/site/image-compare-touch.spec.ts +2/-2 weakening (an assertion was removed or changed); reason "User authorized fixing the position poll race in the touch E2E"]
