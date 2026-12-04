# Tasks: enhance-pick-list-templates

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [SEL-033, SEL-034, SEL-035, SEL-036] Write Jest tests for SEL-033.S1, SEL-033.S2, SEL-033.S3, SEL-034.S1, SEL-034.S2, SEL-034.S3, SEL-035.S1, SEL-035.S2, SEL-035.S3, SEL-035.S4, SEL-036.S1, SEL-036.S2 and SEL-036.S3 in `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts`. Cases to write before the checkpoint: select-all and clear skipping a disabled option with indicators; mixed state then Space; unavailable select-all on an empty list; plain and Ctrl clicks with meta keys; Shift click range; default toggling; per-list item templates with index and selected; shared `#item` with `#sourceHeader`; no template renders text; unnamed template after `#targetHeader`; custom source filter with filter and reset; empty source and empty-filter target templates; move-to-target icon template — verify: `npx jest projects/medra/ui/src/lib/pick-list` tests fail (red)
  - evidence red 2026-11-29: `npx jest projects/medra/ui/src/lib/pick-list` exit 1 — "at fireAnEvent (/home/tcava/src/medraui/node_modules/jest-environment-jsdom/node_modules/jsdom/lib/jsdom/living/helpers/events.js:18:36) | at HTMLButtonElementImpl.click (/home/tcava/src/medraui/node_modules/jest-environment-jsdom/node_modules/jsdom/lib/jsdom/living/nodes/HTMLElement-impl.js:85:5) |"
- [x] T002 [TEST] [SEL-032] Extend `e2e/site/pick-list-docs.spec.ts` for SEL-032.S1 to nine sections, adding the Checkbox (select-all checkbox), Meta key (plain click replaces, Ctrl click adds) and Template (custom header, item and empty templates) checks — verify: `npx playwright test --reporter=list --project=site e2e/site/pick-list-docs.spec.ts` tests fail (red)
  - evidence red 2026-11-29: `npx playwright test --reporter=list --project=site e2e/site/pick-list-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-checkbox') with timeout 5000ms | - waiting for locator('h2#example-checkbox')"

## Phase 2: SEL-033 SEL-034 Checkbox and meta key selection

- [x] T003 [SEL-033, SEL-034] after T001 Add `showCheckbox`, `selectAllLabel` and the select-all control, and `metaKeySelection` click handling, in `projects/medra/ui/src/lib/pick-list/pick-list.component.ts` — verify: `npx jest projects/medra/ui/src/lib/pick-list -t 'SEL-033|SEL-034'` passes (green)
  - evidence green 2026-11-29: `npx jest projects/medra/ui/src/lib/pick-list -t 'SEL-033|SEL-034'` exit 0

## Phase 3: SEL-035 SEL-036 Named templates

- [x] T004 [SEL-035] after T001 Add the `#item`, `#sourceItem`, `#targetItem`, `#sourceHeader` and `#targetHeader` templates, the unnamed-template lookup and the text fallback, and `PickListItemTemplateContext`, in `projects/medra/ui/src/lib/pick-list/pick-list.component.ts` and `projects/medra/ui/src/lib/pick-list/pick-list.types.ts` — verify: `npx jest projects/medra/ui/src/lib/pick-list -t 'SEL-035'` passes (green)
  - evidence green 2026-11-29: `npx jest projects/medra/ui/src/lib/pick-list -t 'SEL-035'` exit 0
- [x] T005 [SEL-036] after T004 Add the filter templates with `PickListFilterTemplateContext`, the four empty templates and the eight icon templates, rewrite the class TSDoc and add `.changeset/pick-list-templates.md` (`minor`, `@medra.dev/ui`), in `projects/medra/ui/src/lib/pick-list/pick-list.component.ts` — verify: `npx jest projects/medra/ui/src/lib/pick-list` all T001 tests pass (green) and `npm run build:ui` succeeds
  - evidence green 2026-11-29: `npx jest projects/medra/ui/src/lib/pick-list && npm run build:ui` exit 0

## Phase 4: SEL-032 PickList documentation page

- [x] T006 [SEL-032] after T002, T005 Add the Checkbox, Meta key and Template sections to `projects/site/src/app/pages/docs/components/pick-list.page.ts` with demos in `projects/site/src/app/pages/docs/components/demos/pick-list-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/pick-list-*.txt` — verify: `npm run build:site` succeeds and T002 tests pass (green)
  - evidence green 2026-11-30: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/pick-list-docs.spec.ts` exit 0

## Phase 5: Verify review follow-ups

- [x] T007 [SEL-033, SEL-035, SEL-036, SEL-032] after T006 Address verify review r1 findings F-01–F-03 with additive tests only: in `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts`, untagged cases for select-all unavailable while disabled, with every option disabled and with a filter hiding every option; the `disabled` item-context field; `#targetFilter`, `#emptyTarget` and `#emptyFilterSource`; and all eight icon templates across both reorder columns and the transfer column; in `e2e/site/pick-list-docs.spec.ts`, the select-all clear and mixed steps and a Shift click range — verify: `npx jest projects/medra/ui/src/lib/pick-list && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/pick-list-docs.spec.ts` passes (green)
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/pick-list && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/pick-list-docs.spec.ts` exit 0 [test-edited: projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts +203/-0 additive; adds "review follow-ups", "select-all is unavailable while the pick-list is disabled", "select-all is unavailable when every option is disabled", "select-all is unavailable when the filter hides every option", "the item template context reports each option disabled state", "a #targetFilter template filters and resets the target list only", "#emptyTarget and #emptyFilterSource replace the built-in labels", "each icon template replaces the icon of its own buttons and keeps their names"; reason "User authorized additive tests for verify review r1 findings F-01 to F-03; no assertion removed"] [test-edited: e2e/site/pick-list-docs.spec.ts +18/-2 other (2 line(s) of the red version were removed or edited); reason "User authorized additive tests for verify review r1 findings F-01 to F-03; no assertion removed"]
