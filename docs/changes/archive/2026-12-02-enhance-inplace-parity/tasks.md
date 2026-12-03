# Tasks: enhance-inplace-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [CNT-013] Write Jest tests for CNT-013.S1–S10 in the new `projects/medra/ui/src/lib/inplace/inplace-parity.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/inplace/inplace-parity.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx jest projects/medra/ui/src/lib/inplace/inplace-parity.spec.ts` exit 1 — "148 |     inplace.open(); | 149 |     fixture.detectChanges(); | > 150 |     expect(host.active).toBe(true);"
- [x] T002 [TEST] [CNT-108] Write `e2e/site/inplace-docs.spec.ts` for CNT-108.S1: the six section ids in "On this page", each with prose, demo and code block, and each demo's behavior as the scenario lists it — verify: `npx playwright test --reporter=list --project=site e2e/site/inplace-docs.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx playwright test --reporter=list --project=site e2e/site/inplace-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"

## Phase 2: CNT-013 Methods, lazy template, name, Escape and classes

- [x] T003 [CNT-013] after T001 Add `open()`, `close()`, the lazy `#content` rendering, the `closeCallback` event, `displayAriaLabel`, Escape, `displayClass`, `contentClass`, the typed focus ring and the rewritten TSDoc in `projects/medra/ui/src/lib/inplace/inplace.component.ts`; add `.changeset/inplace-parity.md` (`minor`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/inplace && npm run build:ui` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/inplace && npm run build:ui` exit 0

## Phase 3: CNT-108 Docs page

- [x] T004 [CNT-108] after T002, T003 Rewrite `projects/site/src/app/pages/docs/components/inplace.page.ts` with `EXAMPLES` and the six sections, demos in `projects/site/src/app/pages/docs/components/demos/inplace-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/inplace-*.txt`, replacing the old demo and prose — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/inplace-docs.spec.ts` passes (green)
  - evidence green 2026-12-02: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/inplace-docs.spec.ts` exit 0

## Phase 4: Verify review fixes

- [x] T005 [TEST] [CNT-013] Write the plan's review case in the new `projects/medra/ui/src/lib/inplace/inplace-review.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/inplace/inplace-review.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx jest projects/medra/ui/src/lib/inplace/inplace-review.spec.ts` exit 1 — "- Array [] | + Array [ | +   'Escape',"
- [x] T006 [CNT-013] after T005, T004 Stop a handled Escape from propagating and drop the display button's ring offset in `projects/medra/ui/src/lib/inplace/inplace.component.ts`, with its TSDoc and `.changeset/inplace-parity.md`; with the user's authorization add the unbound hosts and the S7 identity assertion in `projects/medra/ui/src/lib/inplace/inplace-parity.spec.ts`; update the Basic, Accessibility, Image, Controlled and Lazy demos in `projects/site/src/app/pages/docs/components/demos/inplace-*.demo.{ts,html}` and the prose in `projects/site/src/content/docs/inplace-*.txt`; add the ring-offset pending item to `roadmap/roadmap-execucao.md` — verify: `npx jest projects/medra/ui/src/lib/inplace && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/inplace-docs.spec.ts` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/inplace && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/inplace-docs.spec.ts` exit 0 [test-edited: projects/medra/ui/src/lib/inplace/inplace-parity.spec.ts +41/-6 weakening (an assertion was removed or changed); reason "User authorized review findings F-01 and F-06: S1, the unset half of S8 and the not-closable clause of S9 now use hosts that leave the inputs unbound, and S7 asserts the emitted event is the click event itself; no case is removed"]
- [x] T007 [CNT-108] after T006 Reword the announcement sentence in `projects/site/src/content/docs/inplace-lazy.txt` — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/inplace-docs.spec.ts` passes (green)
  - evidence green 2026-12-02: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/inplace-docs.spec.ts` exit 0
