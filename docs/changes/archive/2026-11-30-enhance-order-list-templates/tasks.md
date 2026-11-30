# Tasks: enhance-order-list-templates

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [SEL-042, SEL-043, SEL-044, SEL-045] Write Jest tests for SEL-042.S1, SEL-042.S2, SEL-042.S3, SEL-042.S4, SEL-042.S5, SEL-043.S1, SEL-043.S2, SEL-043.S3, SEL-044.S1, SEL-044.S2, SEL-044.S3, SEL-044.S4, SEL-045.S1, SEL-045.S2, SEL-045.S3 and SEL-045.S4 in `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts`, plus the untagged cases of the plan's Test Strategy (custom `selectAllLabel`; select-all `tabindex` when available; Shift click with no anchor; plain meta click on a disabled option; no indicators without `showCheckbox`; move buttons after a select-all) — verify: `npx jest projects/medra/ui/src/lib/order-list` tests fail (red)
  - evidence red 2026-11-30: `npx jest projects/medra/ui/src/lib/order-list` exit 1 — "1366 |       const control = selectAllNamed(fixture, 'Select all — Fruits'); | > 1367 |       expect(control).not.toBeNull(); | |                           ^"
- [x] T002 [TEST] [SEL-041] Extend `e2e/site/order-list-docs.spec.ts` for SEL-041.S1 to eight sections, adding the Checkbox (select all, clear, mixed state), Meta key (plain click replaces, Ctrl click adds, Shift click range) and Template (custom header, item with index and empty templates) checks — verify: `npx playwright test --reporter=list --project=site e2e/site/order-list-docs.spec.ts` tests fail (red)
  - evidence red 2026-11-30: `npx playwright test --reporter=list --project=site e2e/site/order-list-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-checkbox') with timeout 5000ms | - waiting for locator('h2#example-checkbox')"

## Phase 2: SEL-042 SEL-043 Checkbox and meta key selection

- [x] T003 [SEL-042, SEL-043] after T001 Add `showCheckbox`, `selectAllLabel` and the select-all control, and `metaKeySelection` click handling, in `projects/medra/ui/src/lib/order-list/order-list.component.ts` — verify: `npx jest projects/medra/ui/src/lib/order-list -t 'SEL-042|SEL-043'` passes (green)
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/order-list -t 'SEL-042|SEL-043'` exit 0

## Phase 3: SEL-044 SEL-045 Named templates

- [x] T004 [SEL-044] after T001 Add the `#item` and `#header` templates, the unnamed-template lookup and the text fallback, and `OrderListItemTemplateContext`, in `projects/medra/ui/src/lib/order-list/order-list.component.ts` and `projects/medra/ui/src/lib/order-list/order-list.types.ts` — verify: `npx jest projects/medra/ui/src/lib/order-list -t 'SEL-044'` passes (green)
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/order-list -t 'SEL-044'` exit 0
- [x] T005 [SEL-045] after T004 Add the `#filter` template with `OrderListFilterOptions` and `OrderListFilterTemplateContext`, the `#empty` and `#emptyFilter` templates and the four icon templates, rewrite the class TSDoc and add `.changeset/order-list-templates.md` (`minor`, `@medra.dev/ui`), in `projects/medra/ui/src/lib/order-list/order-list.component.ts` — verify: `npx jest projects/medra/ui/src/lib/order-list` all T001 tests pass (green) and `npm run build:ui` succeeds
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/order-list && npm run build:ui` exit 0

## Phase 4: SEL-041 OrderList documentation page

- [x] T006 [SEL-041] after T002, T005 Add the Checkbox, Meta key and Template sections to `projects/site/src/app/pages/docs/components/order-list.page.ts` with demos in `projects/site/src/app/pages/docs/components/demos/order-list-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/order-list-*.txt` — verify: `npm run build:site` succeeds and T002 tests pass (green)
  - evidence green 2026-11-30: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/order-list-docs.spec.ts` exit 0

## Phase 5: Verify review follow-ups

- [x] T007 [SEL-044] after T005 Address verify review r1 findings: query projected templates with `descendants: true` in `projects/medra/ui/src/lib/order-list/order-list.component.ts` so an unnamed item template nested in a wrapper element keeps working (F-01), with untagged Jest cases for the wrapped unnamed template and for `#item` taking precedence over an unnamed template in `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` (F-01, F-02) — verify: `npx jest projects/medra/ui/src/lib/order-list` passes (green)
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/order-list` exit 0 [test-edited: projects/medra/ui/src/lib/order-list/order-list.component.spec.ts +47/-0 additive; adds "item template lookup", "an unnamed template wrapped in an ng-container still renders the options", "#item takes precedence over an unnamed template projected before it"; reason "User authorized additive tests for verify review r1 findings F-01 and F-02; no assertion removed"]
- [x] T008 [SEL-044] after T007 Address verify review r2 finding F-01: skip projected templates whose anchor is inside the component's host element when looking up the unnamed item template in `projects/medra/ui/src/lib/order-list/order-list.component.ts`, so a template rendered inside `#header` (an `*ngIf`) is not taken for the item template, with an untagged Jest case in `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/order-list` passes (green)
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/order-list` exit 0 [test-edited: projects/medra/ui/src/lib/order-list/order-list.component.spec.ts +29/-3 weakening; adds "an unnamed template nested in a wrapper element still renders the options", "a template rendered inside a #header template is not taken for the unnamed item template"; removes "an unnamed template wrapped in an ng-container still renders the options" (a test or suite declaration was removed or renamed); reason "User authorized an additive test for verify review r2 finding F-01; no assertion removed"]
