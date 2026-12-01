# Tasks: enhance-progress-bar-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [FBK-011] Write Jest tests for FBK-011.S1–S7 in the new `projects/medra/ui/src/lib/progress-bar/progress-bar-parity.spec.ts`, with the plan's untagged cases — verify: `npx jest projects/medra/ui/src/lib/progress-bar` tests fail (red)
  - evidence red 2026-12-01: `npx jest projects/medra/ui/src/lib/progress-bar` exit 1 — "2. If 'med-progress-bar' is a Web Component then add 'CUSTOM_ELEMENTS_SCHEMA' to the '@Component.schemas' of this component to suppress this message. | 3. To allow any property add 'NO_ERRORS_SCHEMA' to the '@Component.schemas' of this component. | at reportUnknownPropertyError (node_modules/@angula"
- [x] T002 [TEST] [FBK-018] Write `e2e/site/progress-bar-docs.spec.ts` for FBK-018.S1: the nine section ids in "On this page", each with prose, demo and code block; Basic shows its value inside the fill; Dynamic reaches 100 and restarts; Indeterminate has no value; Steps advances one step per click; Template shows a custom label; Severity shows five colored bars; Sizes shows three heights; Color shows a fill in a custom color; Accessibility shows a bar named by its visible heading — verify: `npx playwright test --reporter=list --project=site e2e/site/progress-bar-docs.spec.ts` tests fail (red)
  - evidence red 2026-12-01: `npx playwright test --reporter=list --project=site e2e/site/progress-bar-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"

## Phase 2: FBK-011 Label position, class, color and naming

- [x] T003 [FBK-011] after T001 Add `ProgressBarValuePosition` and the inside track heights in `projects/medra/ui/src/lib/progress-bar/progress-bar.styles.ts`, and `valuePosition`, `valueClass`, `color`, `ariaLabelledBy`, the typed `#content` query and the rewritten TSDoc in `projects/medra/ui/src/lib/progress-bar/progress-bar.component.ts`, and add `.changeset/progress-bar-parity.md` (`minor`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/progress-bar && npm run build:ui` passes (green)
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/progress-bar && npm run build:ui` exit 0

## Phase 3: FBK-018 Docs page

- [x] T004 [FBK-018] after T002, T003 Rewrite `projects/site/src/app/pages/docs/components/progress-bar.page.ts` with `EXAMPLES` and the nine sections, demos in `projects/site/src/app/pages/docs/components/demos/progress-bar-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/progress-bar-*.txt`, removing the old `progress-bar-content` and `progress-bar-unit` demos and prose — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/progress-bar-docs.spec.ts` passes (green)
  - evidence green 2026-12-01: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/progress-bar-docs.spec.ts` exit 0

## Phase 4: Review fixes (r1)

- [x] T005 [TEST] [FBK-011] after T004 Write Jest tests in the new `projects/medra/ui/src/lib/progress-bar/progress-bar-inside.spec.ts`: with `valuePosition="inside"` the fill has no padding class and the label carries `px-2`; each severity's inside label uses its `PROGRESS_BAR_INSIDE_TEXT_CLASS` entry, dark (`text-surface-950`) on `primary`, `info`, `success`, `warn`, `help` and `danger`, and `text-white dark:text-surface-950` on `secondary` and `contrast` — verify: `npx jest projects/medra/ui/src/lib/progress-bar/progress-bar-inside.spec.ts` tests fail (red)
  - evidence red 2026-12-01: `npx jest projects/medra/ui/src/lib/progress-bar/progress-bar-inside.spec.ts` exit 1 — "37 |   it('keeps padding off the fill, so it stays proportional, and puts it on the label', () => { | 38 |     const fixture = render('primary'); | > 39 |     expect([...fill(fixture).classList].some((c) => /^p[xlr]?-/.test(c))).toBe(false);"
- [x] T006 [FBK-011, FBK-018] after T005 Move `px-2` to the label and the label colors to an exported `PROGRESS_BAR_INSIDE_TEXT_CLASS` in `projects/medra/ui/src/lib/progress-bar/progress-bar.styles.ts`, update the TSDoc in `projects/medra/ui/src/lib/progress-bar/progress-bar.component.ts` and `.changeset/progress-bar-parity.md`, and fix the Basic, Color and Accessibility prose in `projects/site/src/content/docs/progress-bar-*.txt` and the Color demo's `valueClass` in `projects/site/src/app/pages/docs/components/demos/progress-bar-color.demo.html` — verify: `npx jest projects/medra/ui/src/lib/progress-bar && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/progress-bar-docs.spec.ts` passes (green)
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/progress-bar && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/progress-bar-docs.spec.ts` exit 0
