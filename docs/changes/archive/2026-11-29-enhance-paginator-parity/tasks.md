# Tasks: enhance-paginator-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [NAV-026, NAV-027, NAV-028, NAV-029, NAV-030, NAV-031, NAV-033] Write Jest tests for NAV-026.S1, NAV-026.S2, NAV-027.S1, NAV-028.S1, NAV-029.S1, NAV-030.S1, NAV-031.S1, NAV-033.S1 and NAV-033.S2, and adapt the existing page-size tests (NAV-022.S1) to drive the `med-select`, in `projects/medra/ui/src/lib/paginator/paginator.component.spec.ts`. Cases to write before the checkpoint: report-only toolbar order; live region; start template state after moving to page 3; custom next icon with an unchanged label; jump dropdown choosing page 7; show-all chosen and still selected; de-DE grouping; option template labels and choice; dropdown icon and scroll height — verify: `npx jest projects/medra/ui/src/lib/paginator` tests fail (red)
  - evidence red 2026-11-29: `npx jest projects/medra/ui/src/lib/paginator` exit 1 — "273 | | > 274 |       expect(fixture.nativeElement.querySelector('med-select')).not.toBeNull(); | |                                                                     ^"
- [x] T002 [TEST] [NAV-032] Write Playwright E2E for NAV-032.S1 in `e2e/site/paginator-docs.spec.ts`: every one of the 10 `example-*` sections (Basic, Rows per page, First/last and jump to page, Page links, Current page report, Template, Icons, Images, Localization, Accessibility) reachable from the TOC with prose, demo and code block; interactions per demo (next page, page-size and jump dropdowns, show-all, report text, start/end template text, image change, localized numbers, keyboard roving); zero console/hydration errors — verify: `npx playwright test --reporter=list --project=site e2e/site/paginator-docs.spec.ts` tests fail (red)
  - evidence red 2026-11-29: `npx playwright test --reporter=list --project=site e2e/site/paginator-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"

## Phase 2: NAV-026 NAV-027 NAV-028 Page links, templates and icons

- [x] T003 [NAV-026, NAV-027, NAV-028] after T001 Add `showPageLinks`, the `aria-live` summary, `#start`/`#end` templates and the four navigation icon inputs in `projects/medra/ui/src/lib/paginator/paginator.component.ts` — verify: T001 tests for NAV-026, NAV-027 and NAV-028 pass (green)
  - evidence green 2026-11-29: `npx jest projects/medra/ui/src/lib/paginator -t 'NAV-026|NAV-027|NAV-028'` exit 0

## Phase 3: NAV-029 NAV-030 NAV-033 med-select dropdowns

- [x] T004 [NAV-029, NAV-030, NAV-033] after T001 Replace the native page-size select with `med-select` driven by `FormControl`, add `showJumpToPageDropdown`, the show-all entry, `dropdownScrollHeight`, `appendTo`, `dropdownIcon` and the `#rowsPerPageOption`/`#jumpToPageOption` templates, and rewrite the class TSDoc, in `projects/medra/ui/src/lib/paginator/paginator.component.ts` — verify: T001 tests for NAV-029, NAV-030 and NAV-033 pass (green)
  - evidence green 2026-11-29: `npx jest projects/medra/ui/src/lib/paginator` exit 0 [test-edited: projects/medra/ui/src/lib/paginator/paginator.component.spec.ts +4/-0 additive; reason "Option selection helper must dispatch pointerdown like a real click; med-select selects on pointerdown. No assertion changed. Authorized by the user in conversation."]
- [x] T005 after T004 Adapt the paginator page-size tests in `projects/medra/ui/src/lib/data-table/data-table.component.spec.ts`, `projects/medra/ui/src/lib/data-table/data-table-persisted-state.spec.ts`, `projects/medra/ui/src/lib/data-view/data-view.component.spec.ts`, `projects/medra/ui/src/lib/tree-table/tree-table.component.spec.ts`, `e2e/site/data-table-pagination.spec.ts` and `e2e/site/data-table-state.spec.ts` to open the `med-select` and pick an option — verify: `npm test` passes and `npx playwright test --reporter=list --project=site e2e/site/data-table-pagination.spec.ts e2e/site/data-table-state.spec.ts` passes
  - evidence green 2026-11-29: `npm test` exit 0

## Phase 4: NAV-031 Locale number formatting

- [x] T006 [NAV-031] after T001 Add `locale` and a shared `Intl.NumberFormat` formatter for page buttons, summary and jump options in `projects/medra/ui/src/lib/paginator/paginator.component.ts`, then add `.changeset/paginator-parity.md` (`minor`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/paginator` all T001 tests pass (green) and `npm run build:ui` succeeds
  - evidence green 2026-11-29: `npm run build:ui` exit 0

## Phase 5: NAV-032 Paginator documentation page

- [x] T007 [NAV-032] after T002, T006 Rebuild `projects/site/src/app/pages/docs/components/paginator.page.ts` with `EXAMPLES`, the 10 demos in `projects/site/src/app/pages/docs/components/demos/paginator-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/paginator-*.txt` — verify: `npm run build:site` succeeds and T002 tests pass (green)
  - evidence green 2026-11-29: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/paginator-docs.spec.ts` exit 0
