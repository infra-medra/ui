# Tasks: enhance-order-list-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [SEL-022, SEL-037, SEL-038, SEL-039, SEL-040] Write Jest tests for SEL-022.S1, SEL-022.S2, SEL-022.S3, SEL-037.S1, SEL-037.S2, SEL-037.S3, SEL-037.S4, SEL-037.S5, SEL-037.S6, SEL-038.S1, SEL-038.S2, SEL-038.S3, SEL-038.S4, SEL-039.S1, SEL-039.S2, SEL-039.S3, SEL-039.S4, SEL-039.S5, SEL-039.S6, SEL-039.S7, SEL-040.S1, SEL-040.S2 and SEL-040.S3 in `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts`, plus the untagged cases listed under the plan's Test Strategy (comma-string and array `filterBy`; the `contains`, `endsWith`, `equals` and `notEquals` modes; empty query; custom `emptyFilterLabel`; filter name and listbox name fallbacks; default `scrollHeight` and `controlsPosition`; `dataKey` with Move up, Move down and Move to bottom; a disabled item skipped by Shift+Space and Ctrl+Shift+End; ArrowUp and Home under a filter; `reorder` silent on a move that cannot change the order; `FocusEvent` payloads) — verify: `npx jest projects/medra/ui/src/lib/order-list` tests fail (red)
  - evidence red 2026-11-30: `npx jest projects/medra/ui/src/lib/order-list` exit 1 — "457 | | 458 |       expect(filterBox(fixture)).not.toBeNull(); | > 459 |       expect(filterBox(fixture).disabled).toBe(true);"
- [x] T002 [TEST] [SEL-041] Write `e2e/site/order-list-docs.spec.ts` for SEL-041.S1: five sections reachable from "On this page" with prose, demo and code block; Basic moves a selected step; Drag drop reorders by dragging and shows the reorder log; Filter narrows the list, shows "No results found" and the reset button restores it; Disabled locks and unlocks the list and shows a disabled item; Accessibility names the list and filter box and Ctrl+A selects every option; no console or hydration error — verify: `npx playwright test --reporter=list --project=site e2e/site/order-list-docs.spec.ts` tests fail (red)
  - evidence red 2026-11-30: `npx playwright test --reporter=list --project=site e2e/site/order-list-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"

## Phase 2: SEL-037 SEL-022 Filtering

- [x] T003 [SEL-037, SEL-022] after T001 Rework the filter in `projects/medra/ui/src/lib/order-list/order-list.component.ts` on the shared `matchesFilter` with `filterBy` fields, `filterMatchMode`, `filterLocale`, `emptyFilterLabel`, `filterAriaLabel`, the `filter` output, `resetFilter()`, the disabled filter box and visible-index drag mapping, and add `OrderListFilterEvent` in `projects/medra/ui/src/lib/order-list/order-list.types.ts` exported from `projects/medra/ui/src/public-api.ts` — verify: `npx jest projects/medra/ui/src/lib/order-list -t 'SEL-037|SEL-022'` passes (green)
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/order-list -t 'SEL-037|SEL-022'` exit 0

## Phase 3: SEL-038 Items, data key and layout

- [x] T004 [SEL-038] after T003 Add `itemDisabled`, `dataKey`, `scrollHeight`, `listClass` and `controlsPosition` in `projects/medra/ui/src/lib/order-list/order-list.component.ts` — verify: `npx jest projects/medra/ui/src/lib/order-list -t 'SEL-038'` passes (green)
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/order-list -t 'SEL-038'` exit 0

## Phase 4: SEL-039 SEL-040 Keyboard, names and events

- [x] T005 [SEL-039] after T004 Add `ariaLabel`, `ariaLabelledBy`, visible-option roving keys and the Shift, Ctrl/Meta range and select-all keys in `projects/medra/ui/src/lib/order-list/order-list.component.ts` — verify: `npx jest projects/medra/ui/src/lib/order-list -t 'SEL-039'` passes (green)
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/order-list -t 'SEL-039'` exit 0
- [x] T006 [SEL-040] after T005 Add the `reorder`, `listFocus` and `listBlur` outputs, rewrite the class TSDoc and add `.changeset/order-list-parity.md` (`minor`, `@medra.dev/ui`), in `projects/medra/ui/src/lib/order-list/order-list.component.ts` — verify: `npx jest projects/medra/ui/src/lib/order-list` all T001 tests pass (green) and `npm run build:ui` succeeds
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/order-list && npm run build:ui` exit 0

## Phase 5: SEL-041 OrderList documentation page

- [x] T007 [SEL-041] after T002, T006 Rebuild `projects/site/src/app/pages/docs/components/order-list.page.ts` to the `EXAMPLES` pattern with Basic, Drag drop, Filter, Disabled and Accessibility sections, demos in `projects/site/src/app/pages/docs/components/demos/order-list-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/order-list-*.txt` — verify: `npm run build:site` succeeds and T002 tests pass (green)
  - evidence green 2026-11-30: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/order-list-docs.spec.ts` exit 0

## Phase 6: E2E fix

- [x] T008 [SEL-041] after T002 Force the click on the disabled "Opening remarks" option in `e2e/site/order-list-docs.spec.ts`, since Playwright refuses to click an `aria-disabled` element; the next assertion still checks it stays unselected — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/order-list-docs.spec.ts` passes (green)
  - evidence green 2026-11-30: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/order-list-docs.spec.ts` exit 0 [test-edited: e2e/site/order-list-docs.spec.ts +2/-1 other (1 line(s) of the red version were removed or edited); reason "User authorized forcing the click on the aria-disabled option at line 70; Playwright refuses to click aria-disabled elements; no assertion removed"]

## Phase 7: Verify review follow-ups

- [x] T009 [SEL-037, SEL-038, SEL-041] after T007, T008 Address verify review r1 findings: map each visible row to its own `value` position for drag in `projects/medra/ui/src/lib/order-list/order-list.component.ts` (F-02), with untagged Jest cases for duplicate values and for `dataKey` row tracking in `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` (F-02, F-03), and add the Ctrl+A clear and Ctrl+Shift+End range steps to `e2e/site/order-list-docs.spec.ts` (F-01) — verify: `npx jest projects/medra/ui/src/lib/order-list && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/order-list-docs.spec.ts` passes (green)
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/order-list && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/order-list-docs.spec.ts` exit 0 [test-edited: e2e/site/order-list-docs.spec.ts +13/-1 other (1 line(s) of the red version were removed or edited); reason "User authorized additive tests for verify review r1 findings F-01 to F-03; no assertion removed"] [test-edited: projects/medra/ui/src/lib/order-list/order-list.component.spec.ts +46/-0 additive; adds "with dataKey, rows are tracked by key and keep their DOM nodes when the objects are replaced", "drag with duplicate values", "dragging the third row onto the second moves that exact row", "dragging the first row onto the third moves that exact row"; reason "User authorized additive tests for verify review r1 findings F-01 to F-03; no assertion removed"]
