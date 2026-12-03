# Tasks: enhance-carousel-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [CNT-014] Write Jest tests for CNT-014.S1–S8 in the new `projects/medra/ui/src/lib/carousel/carousel-paging.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/carousel/carousel-paging.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx jest projects/medra/ui/src/lib/carousel/carousel-paging.spec.ts` exit 1 — "184 |     click(fixture, 'Next slide'); | 185 |     click(fixture, 'Next slide'); | > 186 |     expect(currentIndicator(fixture)).toBe(2);"
- [x] T002 [TEST] [CNT-015] Write Jest tests for CNT-015.S1–S8 in the new `projects/medra/ui/src/lib/carousel/carousel-a11y.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/carousel/carousel-a11y.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx jest projects/medra/ui/src/lib/carousel/carousel-a11y.spec.ts` exit 1 — "- Array [ | -   false, | -   true,"
- [x] T003 [TEST] [CNT-109] Write `e2e/site/carousel-docs.spec.ts` for CNT-109.S1: the eight section ids in "On this page", each with prose, demo and code block, and each demo's behavior as the scenario lists it — verify: `npx playwright test --reporter=list --project=site e2e/site/carousel-docs.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx playwright test --reporter=list --project=site e2e/site/carousel-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"

## Phase 2: CNT-014 Paging, page input, swipe and indicator keys

- [x] T004 [CNT-014] after T001 Make navigation page-based, add the `page` input, swipe and the indicator keys and tab order in `projects/medra/ui/src/lib/carousel/carousel.component.ts` — verify: `npx jest projects/medra/ui/src/lib/carousel/carousel-paging.spec.ts projects/medra/ui/src/lib/carousel/carousel.component.spec.ts` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/carousel/carousel-paging.spec.ts projects/medra/ui/src/lib/carousel/carousel.component.spec.ts` exit 0

## Phase 3: CNT-015 Slides, live region, item index and classes

- [x] T005 [CNT-015] after T002, T004 Add slide groups with `inert`, the live region politeness and labels, the item `index`, the region classes, the typed focus rings and the rewritten TSDoc in `projects/medra/ui/src/lib/carousel/carousel.component.ts`; add `.changeset/carousel-parity.md` (`minor`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/carousel && npm run build:ui` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/carousel && npm run build:ui` exit 0

## Phase 4: CNT-109 Docs page

- [x] T006 [CNT-109] after T003, T005 Rewrite `projects/site/src/app/pages/docs/components/carousel.page.ts` with `EXAMPLES` and the eight sections, demos in `projects/site/src/app/pages/docs/components/demos/carousel-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/carousel-*.txt`, replacing the old demos and prose; add the composition API future item to `roadmap/roadmap-execucao.md` — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/carousel-docs.spec.ts` passes (green)
  - evidence green 2026-12-02: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/carousel-docs.spec.ts` exit 0

## Phase 5: Review round 1 fixes

- [x] T007 [TEST] [CNT-014] Write Jest tests for CNT-014.S9–S10 in the new `projects/medra/ui/src/lib/carousel/carousel-review.spec.ts` and a Playwright test for CNT-014.S11 in the new `e2e/site/carousel-review.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/carousel/carousel-review.spec.ts && npx playwright test --reporter=list --project=site e2e/site/carousel-review.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx jest projects/medra/ui/src/lib/carousel/carousel-review.spec.ts && npx playwright test --reporter=list --project=site e2e/site/carousel-review.spec.ts` exit 1 — "@@ -1,6 +1,132 @@ | + <body> | +   <div"
- [x] T008 [TEST] [CNT-015] Write a Jest test for CNT-015.S9 in the new `projects/medra/ui/src/lib/carousel/carousel-autoplay-focus.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/carousel/carousel-autoplay-focus.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx jest projects/medra/ui/src/lib/carousel/carousel-autoplay-focus.spec.ts` exit 1 — "52 |     el(fixture).querySelector<HTMLButtonElement>('button[aria-label='Next slide']')!.focus(); | 53 |     fixture.detectChanges(); | > 54 |     expect(toggle(fixture).getAttribute('aria-label')).toBe('Play');"
- [x] T009 [CNT-014] after T007 Store the page index instead of the first index, move focus off a removed edge button, compare swipe axes and give the vertical track `h-full` in `projects/medra/ui/src/lib/carousel/carousel.component.ts`; update the TSDoc and `.changeset/carousel-parity.md` — verify: `npx jest projects/medra/ui/src/lib/carousel && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/carousel-review.spec.ts e2e/site/carousel-docs.spec.ts` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/carousel/carousel-paging.spec.ts projects/medra/ui/src/lib/carousel/carousel.component.spec.ts projects/medra/ui/src/lib/carousel/carousel-review.spec.ts projects/medra/ui/src/lib/carousel/carousel-a11y.spec.ts && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/carousel-review.spec.ts e2e/site/carousel-docs.spec.ts` exit 0
- [x] T010 [CNT-015] after T008, T009 Pause autoplay when focus enters the carousel outside the toggle in `projects/medra/ui/src/lib/carousel/carousel.component.ts`; update the TSDoc, the Autoplay prose and the changeset — verify: `npx jest projects/medra/ui/src/lib/carousel && npm run build:ui` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/carousel && npm run build:ui` exit 0
- [x] T011 [CNT-109] after T003, T010 Point SITE-021.S4's page without examples in `e2e/site/component-toc.spec.ts` at `/docs/components/meter-group` and add a roadmap note that it needs another page once every component page lists examples — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/component-toc.spec.ts e2e/site/carousel-docs.spec.ts` passes (green)
  - evidence green 2026-12-02: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/component-toc.spec.ts e2e/site/carousel-docs.spec.ts` exit 0
- [x] T012 [CNT-014] after T007 Narrow the TSDoc and `.changeset/carousel-parity.md` sentences about focus leaving a hidden edge button to the carousel's own navigation, as the delta now says (review r2 F-07) — verify: `npx jest projects/medra/ui/src/lib/carousel && npm run build:ui` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/carousel && npm run build:ui` exit 0
