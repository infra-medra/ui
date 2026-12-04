# Tasks: enhance-divider-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [CNT-009] Write Jest tests for CNT-009.S1–S7 in the new `projects/medra/ui/src/lib/divider/divider-parity.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/divider/divider-parity.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx jest projects/medra/ui/src/lib/divider/divider-parity.spec.ts` exit 1 — "104 |     expect(p.host.getAttribute('aria-orientation')).toBe('horizontal'); | 105 |     expect(classes(p.host)).toContain('w-full'); | > 106 |     expect(classes(p.host)).toContain('flex');"
- [x] T002 [TEST] [CNT-107] Write `e2e/site/divider-docs.spec.ts` for CNT-107.S1: the six section ids in "On this page", each with prose, demo and code block, and each demo's rendering as the scenario lists it — verify: `npx playwright test --reporter=list --project=site e2e/site/divider-docs.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx playwright test --reporter=list --project=site e2e/site/divider-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"

## Phase 2: CNT-009 Segments, alignment, color and content class

- [x] T003 [CNT-009] after T001 Render the segments and content wrapper, default `align` to `center`, add `--med-divider-color`, `contentClass` and the rewritten TSDoc in `projects/medra/ui/src/lib/divider/divider.component.ts`; move the host class assertions of `projects/medra/ui/src/lib/divider/divider.component.spec.ts` to the segments; add `.changeset/divider-parity.md` (`minor`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/divider && npm run build:ui` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/divider && npm run build:ui` exit 0

## Phase 3: CNT-107 Docs page

- [x] T004 [CNT-107] after T002, T003 Rewrite `projects/site/src/app/pages/docs/components/divider.page.ts` with `EXAMPLES` and the six sections, demos in `projects/site/src/app/pages/docs/components/demos/divider-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/divider-*.txt`, replacing the old demos and prose — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/divider-docs.spec.ts` passes (green)
  - evidence green 2026-12-02: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/divider-docs.spec.ts` exit 0

## Phase 4: Verify review fixes

- [x] T005 [TEST] [CNT-107] Write the plan's review cases in the new `e2e/site/divider-review.spec.ts` — verify: `npx playwright test --reporter=list --project=site e2e/site/divider-review.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx playwright test --reporter=list --project=site e2e/site/divider-review.spec.ts` exit 1 — "> 24 |       expect(trailing.display).toBe('none'); | |                                ^ | 25 |       expect(Math.abs(leading.width - host.width)).toBeLessThanOrEqual(1);"
- [x] T006 [CNT-009] after T005, T004 Hide the trailing segment and grow the leading one when the content is empty, and update the TSDoc, in `projects/medra/ui/src/lib/divider/divider.component.ts`; add the migration sentence to `.changeset/divider-parity.md`; change the override class in `projects/medra/ui/src/lib/divider/divider.component.spec.ts` to `my-4` — verify: `npx jest projects/medra/ui/src/lib/divider && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/divider-review.spec.ts e2e/site/divider-docs.spec.ts` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/divider && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/divider-review.spec.ts e2e/site/divider-docs.spec.ts` exit 0
- [x] T007 [CNT-009] after T006 Update CNT-009 and S1 in `docs/changes/enhance-divider-parity/specs/content-containers/spec.md`; with the user's authorization add the hidden-trailing and growing-leading assertions to the S1 case of `projects/medra/ui/src/lib/divider/divider-parity.spec.ts`; say "thickness classes" in `.changeset/divider-parity.md` — verify: `npx jest projects/medra/ui/src/lib/divider` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/divider` exit 0 [test-edited: projects/medra/ui/src/lib/divider/divider-parity.spec.ts +3/-0 additive; reason "User authorized review finding F-04: the S1 case gains two assertions that the trailing segment is hidden and the leading one grows next to an empty content wrapper; nothing is removed"]
