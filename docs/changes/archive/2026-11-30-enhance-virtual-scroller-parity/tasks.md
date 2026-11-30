# Tasks: enhance-virtual-scroller-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [DAT-018, DAT-087, DAT-088, DAT-089] Write Jest tests for DAT-018.S1, DAT-018.S2, DAT-087.S1, DAT-087.S2, DAT-087.S3, DAT-088.S1, DAT-088.S2, DAT-089.S1, DAT-089.S2 and DAT-089.S3 in `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.spec.ts`, tag the existing once-per-length test as DAT-018.S1, and add its untagged cases (nested template; `#item` over unnamed; falsy items; `ariaLabel` cleared; empty lazy items; two blocks in one range; capped last block; lazy switched off; `scrollIndexChange` in lazy mode; mid-list `count`) — verify: `npx jest projects/medra/ui/src/lib/virtual-scroller` tests fail (red)
  - evidence red 2026-11-30: `npx jest projects/medra/ui/src/lib/virtual-scroller` exit 1 — "229 |     fixture.componentInstance.items = ['a', 'b', 'c', 'd']; | 230 |     await settle(fixture); | > 231 |     expect(fixture.componentInstance.onLazyLoad).toHaveBeenCalledTimes(2);"
- [x] T002 [TEST] [DAT-090] Write `e2e/site/virtual-scroller-docs.spec.ts` for DAT-090.S1: seven sections reachable from "On this page" with prose, demo and code block; Basic scrolls to later rows; Horizontal scrolls sideways; Lazy shows placeholders that fill in after scrolling; Infinite scroll appends rows; Programmatic jumps to a row; Template shows its context; Accessibility names the list and positions its rows; no console or hydration error — verify: `npx playwright test --reporter=list --project=site e2e/site/virtual-scroller-docs.spec.ts` tests fail (red)
  - evidence red 2026-11-30: `npx playwright test --reporter=list --project=site e2e/site/virtual-scroller-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"

## Phase 2: DAT-087 List semantics

- [x] T003 [DAT-087] after T001 Add `role="list"`, `tabindex`, `ariaLabel`, `ariaLabelledBy`, the row `listitem` positions and `loadingLabel` in `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.ts` — verify: `npx jest projects/medra/ui/src/lib/virtual-scroller -t 'DAT-087'` passes (green)
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/virtual-scroller -t 'DAT-087'` exit 0

## Phase 3: DAT-088 Item templates

- [x] T004 [DAT-088] after T003 Add the `#item`/unnamed lookup, `#loadingItem` and the full context with `VirtualScrollerItemContext<T>` in `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.ts`, `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.types.ts` and `projects/medra/ui/src/public-api.ts` — verify: `npx jest projects/medra/ui/src/lib/virtual-scroller -t 'DAT-088'` passes (green)
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/virtual-scroller -t 'DAT-088'` exit 0

## Phase 4: DAT-089 DAT-018 Placeholder lazy loading

- [x] T005 [DAT-089, DAT-018] after T004 Add `lazy`, `step` and the requested-range bookkeeping with `VirtualScrollerLazyLoadEvent`, rewrite the TSDoc in `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.ts` and `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.types.ts`, and add `.changeset/virtual-scroller-parity.md` (`minor`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/virtual-scroller` all T001 tests pass (green) and `npm run build:ui` succeeds
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/virtual-scroller && npm run build:ui` exit 0

## Phase 5: DAT-090 VirtualScroller documentation page

- [x] T006 [DAT-090] after T002, T005 Rebuild `projects/site/src/app/pages/docs/components/virtual-scroller.page.ts` to the `EXAMPLES` pattern with Basic, Horizontal, Lazy, Infinite scroll, Programmatic, Template and Accessibility sections, demos in `projects/site/src/app/pages/docs/components/demos/virtual-scroller-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/virtual-scroller-*.txt` — verify: `npm run build:site` succeeds and T002 tests pass (green)
  - evidence green 2026-11-30: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/virtual-scroller-docs.spec.ts` exit 0

## Phase 6: Verify review follow-ups

- [x] T007 [DAT-088, DAT-018] after T006 Address verify review r1 findings: add an untagged test for a template declared inside a rendered `#loadingItem` row not replacing the unnamed item template (F-01), and make the DAT-088.S2 `#item` template print `item {{ item }}` with updated expectations (F-03), in `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.spec.ts`; record D-04 and D-05 and amend the Article II note in the plan (F-02) — verify: `npx jest projects/medra/ui/src/lib/virtual-scroller` passes (green)
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/virtual-scroller` exit 0 [test-edited: projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.spec.ts +26/-4 weakening; adds "ignores templates declared inside rendered rows when finding the unnamed item template" (an assertion was removed or changed); reason "User authorized verify review r1 fixes: additive test for a template inside a rendered loadingItem row (F-01), and the DAT-088.S2 item template prints a prefix so item-template rows are distinguishable from empty ones (F-03)"]
