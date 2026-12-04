# Tasks: enhance-data-view-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [DAT-011, DAT-012, DAT-070, DAT-071, DAT-072, DAT-074] Tag the existing DAT-011.S1 and DAT-012.S1 tests with their scenario IDs without changing their assertions, and write Jest tests for DAT-011.S2, DAT-011.S3, DAT-012.S2, DAT-012.S3, DAT-070.S1, DAT-070.S2, DAT-070.S3, DAT-071.S1, DAT-071.S2, DAT-072.S1, DAT-072.S2, DAT-072.S3 and DAT-074.S1 in `projects/medra/ui/src/lib/data-view/data-view.component.spec.ts`. Cases to write before the checkpoint: `#grid` page template replacing `#item`; header `changeLayout` with `gridClass` and `layoutChange`; lazy search event with sort and no client filtering; `#loadingIcon` with the label; descending field sort without mutating `value`; `sortChange` on `sortOrder`; comparator priority; multi-field case-insensitive filter; Turkish locale filter; paginators on both sides with shared page and distinct labels; forwarded jump dropdown, first/last, page links, hidden report and start template; single page hidden; one lazy event per sort change — verify: `npx jest projects/medra/ui/src/lib/data-view` tests fail (red)
  - evidence red 2026-11-29: `npx jest projects/medra/ui/src/lib/data-view` exit 1 — "Received object: [] | 430 |         </med-data-view> | 431 |       `);"
- [x] T002 [TEST] [DAT-073] Write Playwright E2E for DAT-073.S1 in `e2e/site/data-view-docs.spec.ts`: every one of the 9 `example-*` sections (Basic, Pagination, Sorting, Layout, Loading, Templates, Filter, Lazy, Accessibility) reachable from the TOC with prose, demo and code block; interactions per demo (next page, sort switch, layout switch with labelled `med-select-button`, loading toggle with skeletons, header/footer/empty templates, search, lazy page change); zero console/hydration errors — verify: `npx playwright test --reporter=list --project=site e2e/site/data-view-docs.spec.ts` tests fail (red)
  - evidence red 2026-11-29: `npx playwright test --reporter=list --project=site e2e/site/data-view-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"

## Phase 2: DAT-070 DAT-071 Sort field and field filter

- [x] T003 [DAT-070, DAT-071] after T001 Add `sortField`/`sortOrder` models with the built-in comparator and `sortChange`, and `filterBy`/`filterLocale` with the search box and `first` reset, in `projects/medra/ui/src/lib/data-view/data-view.component.ts` — verify: `npx jest projects/medra/ui/src/lib/data-view -t 'DAT-070|DAT-071'` passes (green)
  - evidence green 2026-11-29: `npx jest projects/medra/ui/src/lib/data-view -t 'DAT-070|DAT-071'` exit 0

## Phase 3: DAT-011 Layout model and templates

- [x] T004 [DAT-011] after T001 Make `layout` a model, add `changeLayout` and `layout` to the `#header`/`#footer` context, `gridClass`, and the `#list`/`#grid` page templates with an optional `#item`, in `projects/medra/ui/src/lib/data-view/data-view.component.ts` and `projects/medra/ui/src/lib/data-view/data-view.types.ts` — verify: `npx jest projects/medra/ui/src/lib/data-view -t 'DAT-011'` passes (green)
  - evidence green 2026-11-29: `npx jest projects/medra/ui/src/lib/data-view -t 'DAT-011'` exit 0

## Phase 4: DAT-072 Paginator options

- [x] T005 [DAT-072] after T001 Render the paginator from one local template at `paginatorPosition`, forward the paginator inputs, accessible names and `#paginatorStart`/`#paginatorEnd`/`#paginatorDropdownItem` templates, and widen `rowsPerPageOptions`, in `projects/medra/ui/src/lib/data-view/data-view.component.ts` — verify: `npx jest projects/medra/ui/src/lib/data-view -t 'DAT-072'` passes (green)
  - evidence green 2026-11-29: `npx jest projects/medra/ui/src/lib/data-view -t 'DAT-072'` exit 0

## Phase 5: DAT-012 DAT-074 Loading icon and lazy event

- [x] T006 [DAT-012, DAT-074] after T003 Add `#loadingIcon`, skip client sort/filter in lazy mode, and emit `DataViewLazyLoadEvent` once per page, size, sort or search change, then export the new types from `projects/medra/ui/src/public-api.ts`, rewrite the class TSDoc and add `.changeset/data-view-parity.md` (`minor`, `@medra.dev/ui`), in `projects/medra/ui/src/lib/data-view/data-view.component.ts` — verify: `npx jest projects/medra/ui/src/lib/data-view` all T001 tests pass (green) and `npm run build:ui` succeeds
  - evidence green 2026-11-29: `npx jest projects/medra/ui/src/lib/data-view && npm run build:ui` exit 0

## Phase 6: DAT-073 DataView documentation page

- [x] T007 [DAT-073] after T002, T006 Rebuild `projects/site/src/app/pages/docs/components/data-view.page.ts` with `EXAMPLES`, the 9 demos in `projects/site/src/app/pages/docs/components/demos/data-view-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/data-view-*.txt` — verify: `npm run build:site` succeeds and T002 tests pass (green)
  - evidence green 2026-11-29: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/data-view-docs.spec.ts` exit 0

## Phase 7: Verify review r1 follow-ups

- [x] T008 [TEST] [DAT-011, DAT-072, DAT-074] Write Jest tests for DAT-011.S4, DAT-072.S4, DAT-072.S5, DAT-072.S6 and DAT-074.S2 in `projects/medra/ui/src/lib/data-view/data-view.component.spec.ts`, and assert the exact default payload in the existing lazy-init test. Cases to write before the checkpoint: page template wrapper with `class` and `gridClass` and no built-in grid classes; "All" page size keeping the paginator with `alwaysShowPaginator` false; every forwarded paginator label and the summary template; single top paginator with class, default label, report template, end and dropdown item templates; exact default `lazyLoad` payload — verify: `npx jest projects/medra/ui/src/lib/data-view` tests fail (red)
  - evidence red 2026-11-29: `npx jest projects/medra/ui/src/lib/data-view` exit 1 — "468 |       `); | 469 |       const wrapper = (fixture.nativeElement.querySelector('.grid-page') as HTMLElement).parentElement as HTMLElement; | > 470 |       expect(wrapper.tagName).toBe('DIV');"
- [x] T009 [DAT-011, DAT-072, DAT-074] after T008 Wrap the page templates in the class-carrying wrapper, keep the paginator while the total exceeds `rows` or the page size in effect, forward the paginator label inputs in `projects/medra/ui/src/lib/data-view/data-view.component.ts`, and drop the inert `gridClass` from `projects/site/src/app/pages/docs/components/demos/data-view-layout.demo.html` — verify: `npx jest projects/medra/ui/src/lib/data-view` passes (green) and `npm run build:ui` succeeds
  - evidence green 2026-11-29: `npx jest projects/medra/ui/src/lib/data-view && npm run build:ui` exit 0 [test-edited: projects/medra/ui/src/lib/data-view/data-view.component.spec.ts +101/-1 weakening; adds "DAT-011.S4: a #grid page template renders inside a wrapper carrying class and gridClass, without the built-in grid classes", "DAT-072.S4: with alwaysShowPaginator false, choosing the show-all page size keeps the paginator", "DAT-072.S5: forwards every paginator label and the summary label template", "DAT-072.S6: a single top paginator carries paginatorClass, the default label, the report template and the end and dropdown item templates", "DAT-074.S2: a lazy data view with only lazy and totalRecords emits the exact default payload on init" (an assertion was removed or changed); reason "User authorized editing the T001-locked spec for verify review r1 findings F-02, F-03 and F-04; the T008 cases were added, no existing assertion was removed (the lazy-init assertion was tightened to the exact payload)"]
