# Tasks: enhance-skeleton-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [FBK-015] Write Jest tests for FBK-015.S1–S3 in the new `projects/medra/ui/src/lib/skeleton/skeleton-parity.spec.ts`, with the plan's untagged case — verify: `npx jest projects/medra/ui/src/lib/skeleton` tests fail (red)
  - evidence red 2026-12-01: `npx jest projects/medra/ui/src/lib/skeleton` exit 1 — "47 |   it('FBK-015.S3: hides the shimmer under reduced motion and keeps the placeholder color', () => { | 48 |     const el = skeleton('defaults'); | > 49 |     expect(el.classList).toContain('motion-reduce:after:hidden');"
- [x] T002 [TEST] [FBK-015, FBK-020] Write `e2e/site/skeleton-docs.spec.ts` for FBK-020.S1 and, in Chromium, FBK-015.S3: the eight section ids in "On this page", each with prose, demo and code block; Basic shimmers; Shapes shows a circle and rectangles; Color shows a custom color; Card, List, DataTable and Grid show their layouts; Accessibility shows a busy container with hidden loading text and hidden skeletons; under reduced motion the shimmer is hidden and the color stays — verify: `npx playwright test --reporter=list --project=site e2e/site/skeleton-docs.spec.ts` tests fail (red)
  - evidence red 2026-12-01: `npx playwright test --reporter=list --project=site e2e/site/skeleton-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"

## Phase 2: FBK-015 Reduced motion

- [x] T003 [FBK-015] after T001 Add `motion-reduce:after:hidden` to the `wave` variant in `projects/medra/ui/src/lib/skeleton/skeleton.styles.ts`, update the TSDoc in `projects/medra/ui/src/lib/skeleton/skeleton.component.ts`, and add `.changeset/skeleton-parity.md` (`minor`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/skeleton && npm run build:ui` passes (green)
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/skeleton && npm run build:ui` exit 0

## Phase 3: FBK-020 Docs page

- [x] T004 [FBK-020] after T002, T003 Rewrite `projects/site/src/app/pages/docs/components/skeleton.page.ts` with `EXAMPLES` and the eight sections, demos in `projects/site/src/app/pages/docs/components/demos/skeleton-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/skeleton-*.txt` — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/skeleton-docs.spec.ts` passes (green)
  - evidence green 2026-12-01: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/skeleton-docs.spec.ts` exit 0

## Phase 4: Review fixes (r1)

- [x] T005 [FBK-020] after T004 Add `e2e/site/skeleton-layouts.spec.ts` for FBK-020.S1: no shimmer is shown under reduced motion, the Grid demo uses `display: grid` with tiles at three distinct x positions, and the Card demo has a bordered frame — verify: `npx playwright test --reporter=list --project=site e2e/site/skeleton-layouts.spec.ts` passes (green)
  - evidence green 2026-12-01: `npx playwright test --reporter=list --project=site e2e/site/skeleton-layouts.spec.ts` exit 0
