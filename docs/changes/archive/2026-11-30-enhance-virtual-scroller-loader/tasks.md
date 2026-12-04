# Tasks: enhance-virtual-scroller-loader

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [DAT-091, DAT-092, DAT-093] Write Jest tests for DAT-091.S1, DAT-091.S2, DAT-091.S3, DAT-091.S4, DAT-092.S1, DAT-092.S2, DAT-093.S1 and DAT-093.S2 in `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.spec.ts`, and add its untagged cases (`#loader` over `#loadingItem`; delayed append flavor; immediate `scrollIndexChange`; destroy while pending; pending without `showLoader`; numeric-string `itemSize`; `showLoader` without `loading`) — verify: `npx jest projects/medra/ui/src/lib/virtual-scroller` tests fail (red)
  - evidence red 2026-11-30: `npx jest projects/medra/ui/src/lib/virtual-scroller` exit 1 — "669 |       const overlay = loaderOverlay(fixture.nativeElement); | > 670 |       expect(overlay).not.toBeNull(); | |                           ^"
- [x] T002 [TEST] [DAT-090] Extend `e2e/site/virtual-scroller-docs.spec.ts` for DAT-090.S1 with the Grid, Delay and Loading sections: their ids in "On this page"; the Grid scrolls down and sideways; the Delay demo shows loader rows while waiting and then the data; the Loading demo shows the overlay and the skeleton rows while loading — verify: `npx playwright test --reporter=list --project=site e2e/site/virtual-scroller-docs.spec.ts` tests fail (red)
  - evidence red 2026-11-30: `npx playwright test --reporter=list --project=site e2e/site/virtual-scroller-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-grid') with timeout 5000ms | - waiting for locator('h2#example-grid')"

## Phase 2: DAT-091 Loader

- [x] T003 [DAT-091] after T001 Add `showLoader`, `aria-busy`, the overlay, `#loader` and `#loaderIcon` with `VirtualScrollerLoaderIconContext` in `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.ts` and `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.types.ts` — verify: `npx jest projects/medra/ui/src/lib/virtual-scroller -t 'DAT-091'` passes (green)
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/virtual-scroller -t 'DAT-091'` exit 0

## Phase 3: DAT-092 Delay

- [x] T004 [DAT-092] after T003 Add `delay`, the pending state and its cleanup in `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.ts` — verify: `npx jest projects/medra/ui/src/lib/virtual-scroller -t 'DAT-092'` passes (green)
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/virtual-scroller -t 'DAT-092'` exit 0

## Phase 4: DAT-093 Grid

- [x] T005 [DAT-093] after T004 Widen `itemSize`, add `cellWidth` and the grid row layout, rewrite the TSDoc in `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.ts` and `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.types.ts`, and add `.changeset/virtual-scroller-loader.md` (`minor`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/virtual-scroller` all T001 tests pass (green) and `npm run build:ui` succeeds
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/virtual-scroller && npm run build:ui` exit 0

## Phase 5: DAT-090 Docs sections

- [x] T006 [DAT-090] after T002, T005 Add the Grid, Delay and Loading sections to `projects/site/src/app/pages/docs/components/virtual-scroller.page.ts` with demos in `projects/site/src/app/pages/docs/components/demos/virtual-scroller-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/virtual-scroller-*.txt` — verify: `npm run build:site` succeeds and T002 tests pass (green)
  - evidence green 2026-11-30: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/virtual-scroller-docs.spec.ts` exit 0 [test-edited: e2e/site/virtual-scroller-docs.spec.ts +1/-1 weakening (an assertion was removed or changed); reason "User authorized adding .first() to the per-demo scroller visibility check: the Loading demo intentionally shows two scrollers (overlay and skeleton)."]

## Phase 6: DAT-092 Delay hardening

- [x] T007 [DAT-092] after T006 Add Jest cases to `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.spec.ts` that kill two surviving mutations: a range change during the wait restarts it (no `lazyLoad` about 100 ms after the second range when the first wait would already have ended), and destroying the scroller clears the pending timer — verify: `npx jest projects/medra/ui/src/lib/virtual-scroller` passes (green)
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/virtual-scroller` exit 0 [test-edited: projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.spec.ts +37/-0 additive; adds "restarts the wait when the range changes again", "clears the pending timer when destroyed"; reason "User authorized two additive Jest cases for the delay restart and destroy cleanup mutations."]

## Phase 7: DAT-091 Overlay bounds

- [x] T008 [DAT-091] after T007 Apply the consumer `class` to the host only (D-04): bind `hostClass()` on the host, drop `class()` from `viewportClass`, add `rounded-[inherit]` to the viewport and the overlay, update the baseline Jest sizing test in `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.spec.ts`, assert the overlay's box matches the viewport's in `e2e/site/virtual-scroller-docs.spec.ts`, and add `.changeset/virtual-scroller-host-class.md` (`patch`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/virtual-scroller` passes and the docs E2E passes (green)
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/virtual-scroller && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/virtual-scroller-docs.spec.ts` exit 0 [test-edited: projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.spec.ts +4/-1 weakening (an assertion was removed or changed); reason "User authorized (review r1 F-01 and the class fix) asserting the overlay matches the viewport box in the E2E and moving the baseline sizing assertion from the viewport to the host."] [test-edited: e2e/site/virtual-scroller-docs.spec.ts +7/-0 additive; reason "User authorized (review r1 F-01 and the class fix) asserting the overlay matches the viewport box in the E2E and moving the baseline sizing assertion from the viewport to the host."]
