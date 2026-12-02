# Tasks: enhance-card-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [CNT-001] Write Jest tests for CNT-001.S1–S6 in the new `projects/medra/ui/src/lib/card/card-layout.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/card/card-layout.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx jest projects/medra/ui/src/lib/card/card-layout.spec.ts` exit 1 — "Received array:  [<div class='p-4'><!--container--><!--container--><div class='text-sm text-surface-700 dark:text-surface-200'><p class='body-marker'>Body text</p></div></div>, <div />] | 109 |     const bodyOnly = render(BodyOnlyHostComponent); | 110 |     const only = regions(bodyOnly);"
- [x] T002 [TEST] [CNT-103] Write `e2e/site/card-docs.spec.ts` for CNT-103.S1: the five section ids in "On this page", each with prose, demo and code block; Basic shows a titled card with a footer note; Footer reports the upgrade; Form signs in with the entered email; Advanced has an avatar overlapping the header's bottom edge, two tags and a 48px body top padding; Accessibility has a region named by its title and a level-4 card title — verify: `npx playwright test --reporter=list --project=site e2e/site/card-docs.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx playwright test --reporter=list --project=site e2e/site/card-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"

## Phase 2: CNT-001 Regions, region classes and title level

- [x] T003 [CNT-001] after T001 Add the conditional header and footer regions, `headerClass`, `bodyClass`, `footerClass`, `titleLevel` with `CardTitleLevel`, and the rewritten TSDoc in `projects/medra/ui/src/lib/card/card.component.ts`; add `.changeset/card-parity.md` (`minor`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/card && npm run build:ui` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/card && npm run build:ui` exit 0

## Phase 3: CNT-103 Docs page

- [x] T004 [CNT-103] after T002, T003 Rewrite `projects/site/src/app/pages/docs/components/card.page.ts` with `EXAMPLES` and the five sections, demos in `projects/site/src/app/pages/docs/components/demos/card-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/card-*.txt`, replacing the old demos and prose, and register the icons the demos need in `projects/site/src/app/app.config.ts` — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/card-docs.spec.ts` passes (green)
  - evidence green 2026-12-02: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/card-docs.spec.ts` exit 0

## Phase 4: Verify review fixes

- [x] T005 [TEST] [CNT-001] Write the plan's review cases in the new `projects/medra/ui/src/lib/card/card-review.spec.ts`: a card holding a nested card with header and footer content renders no header or footer region of its own, and slot content inside an `@if` block is still detected — verify: `npx jest projects/medra/ui/src/lib/card/card-review.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx jest projects/medra/ui/src/lib/card/card-review.spec.ts` exit 1 — "Received array:  [<div />, <div class='p-4'><!--container--><!--container--><div class='text-sm text-surface-700 dark:text-surface-200'><p>Outer body</p><med-card class='block inner'><div class='bg-surface-0 border border-surface-200 dark:bg-surfa... | 52 | | 53 |     const outerRegions = Array.from"
- [x] T006 [CNT-001] after T005, T004 Limit the slot queries to direct children in `projects/medra/ui/src/lib/card/card.component.ts`; update the comment in `projects/medra/ui/src/lib/card/card.directives.ts` and the import note in `.changeset/card-parity.md`; fix the avatar and tag contrast in `projects/site/src/app/pages/docs/components/demos/card-advanced.demo.html`; add the palette contrast backlog item under `roadmap/` — verify: `npx jest projects/medra/ui/src/lib/card && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/card-docs.spec.ts` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/card && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/card-docs.spec.ts` exit 0
- [x] T007 [CNT-103] after T006 Give the tags in `projects/site/src/app/pages/docs/components/demos/card-advanced.demo.html` `rounded-md` and `hover:`/`dark:hover:` `-700` backgrounds, and add the Tag host-class and hover-color problems to the contrast item in `roadmap/roadmap-execucao.md` — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/card-docs.spec.ts` passes (green)
  - evidence green 2026-12-02: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/card-docs.spec.ts` exit 0
- [x] T008 [CNT-103] after T007 Give the tags in `projects/site/src/app/pages/docs/components/demos/card-advanced.demo.html` `active:`/`dark:active:` `-700` backgrounds, and name hover and active colors in the Tag problems of `roadmap/roadmap-execucao.md` — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/card-docs.spec.ts` passes (green)
  - evidence green 2026-12-02: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/card-docs.spec.ts` exit 0
