# Tasks: enhance-splitter-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [CNT-010] Write Jest tests for CNT-010.S1–S5 in the new `projects/medra/ui/src/lib/splitter/splitter-layout.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/splitter/splitter-layout.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx jest projects/medra/ui/src/lib/splitter/splitter-layout.spec.ts` exit 1 — "160 |     const innerFirst = el.querySelector<HTMLElement>('.inner-a')!; | > 161 |     expect(outerFirst.id).toBeTruthy(); | |                           ^"
- [x] T002 [TEST] [CNT-011] Write Jest tests for CNT-011.S1–S6 in the new `projects/medra/ui/src/lib/splitter/splitter-keyboard.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/splitter/splitter-keyboard.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx jest projects/medra/ui/src/lib/splitter/splitter-keyboard.spec.ts` exit 1 — "121 |     const fixture = render(DefaultStepHostComponent, (host) => (host.orientation = 'vertical')); | 122 |     const gutter = gutters(root(fixture))[0]; | > 123 |     expect(gutter.getAttribute('aria-orientation')).toBe('horizontal');"
- [x] T003 [TEST] [CNT-012] Write Jest tests for CNT-012.S1–S5 in the new `projects/medra/ui/src/lib/splitter/splitter-events.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/splitter/splitter-events.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx jest projects/medra/ui/src/lib/splitter/splitter-events.spec.ts` exit 1 — "Array [ | 'start:50,50', | -   'move:55,45',"
- [x] T004 [TEST] [CNT-106] Write `e2e/site/splitter-docs.spec.ts` for CNT-106.S1: the nine section ids in "On this page", each with prose, demo and code block, and each demo's behavior as the scenario lists it — verify: `npx playwright test --reporter=list --project=site e2e/site/splitter-docs.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx playwright test --reporter=list --project=site e2e/site/splitter-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"

## Phase 2: CNT-011 Separator semantics, keys and disabled splitter

- [x] T005 [CNT-011] after T002 Add the flipped `aria-orientation`, panel ids and `aria-controls`, `step`, Home and End through `SplitterHost.jumpResize`, and the splitter's `disabled` in `projects/medra/ui/src/lib/splitter/splitter.component.ts`, `splitter-gutter.component.ts`, `splitter-panel.component.ts` and `splitter.tokens.ts`; flip the two `aria-orientation` expectations in `projects/medra/ui/src/lib/splitter/splitter.component.spec.ts`; add `.changeset/splitter-parity.md` (`minor`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/splitter/splitter-keyboard.spec.ts projects/medra/ui/src/lib/splitter/splitter.component.spec.ts projects/medra/ui/src/lib/splitter/splitter-panel.component.spec.ts && npm run build:ui` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/splitter/splitter-keyboard.spec.ts projects/medra/ui/src/lib/splitter/splitter.component.spec.ts projects/medra/ui/src/lib/splitter/splitter-panel.component.spec.ts && npm run build:ui` exit 0

## Phase 3: CNT-010 Nested splitters

- [x] T006 [CNT-010] after T001, T005 Remove the nested-splitter scope cut and describe nesting in the TSDoc of `projects/medra/ui/src/lib/splitter/splitter.component.ts` — verify: `npx jest projects/medra/ui/src/lib/splitter/splitter-layout.spec.ts projects/medra/ui/src/lib/splitter/splitter-keyboard.spec.ts projects/medra/ui/src/lib/splitter/splitter.component.spec.ts && npm run build:ui` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/splitter/splitter-layout.spec.ts projects/medra/ui/src/lib/splitter/splitter-keyboard.spec.ts projects/medra/ui/src/lib/splitter/splitter.component.spec.ts && npm run build:ui` exit 0

## Phase 4: CNT-012 Resize and collapse events

- [x] T007 [CNT-012] after T003, T006 Add `resizeMove` and `panelCollapse` with `SplitterResizeMoveEvent` and `SplitterPanelCollapseEvent`, and the rewritten TSDoc of the splitter, panel and gutter, in `projects/medra/ui/src/lib/splitter/splitter.component.ts`, `splitter-panel.component.ts` and `splitter-gutter.component.ts` — verify: `npx jest projects/medra/ui/src/lib/splitter && npm run build:ui` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/splitter && npm run build:ui` exit 0

## Phase 5: CNT-106 Docs page

- [x] T008 [CNT-106] after T004, T007 Rewrite `projects/site/src/app/pages/docs/components/splitter.page.ts` with `EXAMPLES` and the nine sections, demos in `projects/site/src/app/pages/docs/components/demos/splitter-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/splitter-*.txt`, replacing the old demos and prose — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/splitter-docs.spec.ts` passes (green)
  - evidence green 2026-12-02: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/splitter-docs.spec.ts` exit 0

## Phase 6: Verify review fixes

- [x] T009 [TEST] [CNT-012] Write the plan's review cases in the new `projects/medra/ui/src/lib/splitter/splitter-review.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/splitter/splitter-review.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx jest projects/medra/ui/src/lib/splitter/splitter-review.spec.ts` exit 1 — "Array [ | Array [ | 20,"
- [x] T010 [CNT-012] after T009, T008 Fix change detection, clamping, the restore event, the panel `id` input and `step` sanitizing in `projects/medra/ui/src/lib/splitter/splitter.component.ts` and `splitter-panel.component.ts`; with the user's authorization, tighten the Stateful check and move the console-error check after the reload in `e2e/site/splitter-docs.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/splitter && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/splitter-docs.spec.ts` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/splitter && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/splitter-docs.spec.ts` exit 0 [test-edited: e2e/site/splitter-docs.spec.ts +4/-2 weakening (an assertion was removed or changed); reason "User authorized fixing review finding F-02: the Stateful check now asserts the size starts at 40 and that the drag changed it before the reload, and the console-error check moved after the reload; the rest of the test is unchanged"]
- [x] T011 [CNT-012] after T010 Mention the panel `id` input and that `resizeMove` fires only when the sizes change in `.changeset/splitter-parity.md`, and correct the `applyDelta` TSDoc in `projects/medra/ui/src/lib/splitter/splitter.component.ts` — verify: `npx jest projects/medra/ui/src/lib/splitter && npm run build:ui` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/splitter && npm run build:ui` exit 0
