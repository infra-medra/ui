# Tasks: enhance-steps-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [NAV-015] Write Jest tests for NAV-015.S4–S6 in the new `projects/medra/ui/src/lib/steps/steps-links.spec.ts`, with a fake `MED_MENU_LINK_STRATEGY`, and the plan's untagged case — verify: `npx jest projects/medra/ui/src/lib/steps/steps-links.spec.ts` tests fail (red)
  - evidence red 2026-12-01: `npx jest projects/medra/ui/src/lib/steps/steps-links.spec.ts` exit 1 — "88 |     const interactiveItems = Array.from(interactive.querySelectorAll('li')); | 89 |     expect(interactiveItems).toHaveLength(3); | > 90 |     expect(interactiveItems.every((li) => li.getAttribute('role') === 'none')).toBe(true);"
- [x] T002 [TEST] [NAV-037] Write `e2e/site/steps-docs.spec.ts` for NAV-037.S1: the six section ids in "On this page", each with prose, demo and code block; Basic changes the step from a step and from Next; Read-only has no buttons; Step template shows custom step content; Item class shows a step with its own class; Accessibility moves focus with ArrowRight to a step with a non-`none` `box-shadow` and `role="none"` items; Router navigates through a `routerLink` step without a page reload — verify: `npx playwright test --reporter=list --project=site e2e/site/steps-docs.spec.ts` tests fail (red)
  - evidence red 2026-12-01: `npx playwright test --reporter=list --project=site e2e/site/steps-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"

## Phase 2: NAV-015 List structure, router steps and item classes

- [x] T003 [NAV-015] after T001 Move the link-scope directive to `projects/medra/ui/src/lib/menu/inactive-link-scope.directive.ts` and use it in `projects/medra/ui/src/lib/breadcrumb/breadcrumb.component.ts`; add `routerLink`, `target` and `class` in `projects/medra/ui/src/lib/steps/steps.types.ts`; add `role="none"` items, router steps, Space on links, the focus ring and item classes with updated TSDoc in `projects/medra/ui/src/lib/steps/steps.component.ts`; add `.changeset/steps-parity.md` (`minor`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/steps projects/medra/ui/src/lib/breadcrumb && npm run build:ui` passes (green)
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/steps projects/medra/ui/src/lib/breadcrumb && npm run build:ui` exit 0 [test-edited: projects/medra/ui/src/lib/steps/steps-links.spec.ts +1/-0 additive; reason "User authorized adding markForCheck after the plain-field activeIndex reset in NAV-015.S5 (NG0100 in zoneless test); no assertion changed"]

## Phase 3: NAV-037 Docs page

- [x] T004 [NAV-037] after T002, T003 Rewrite `projects/site/src/app/pages/docs/components/steps.page.ts` with `EXAMPLES` and the six sections, demos in `projects/site/src/app/pages/docs/components/demos/steps-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/steps-*.txt`; add the pending Stepper vertical item to `roadmap/roadmap-execucao.md` — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/steps-docs.spec.ts` passes (green)
  - evidence green 2026-12-01: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/steps-docs.spec.ts` exit 0

## Phase 4: Verify review fixes

- [x] T005 [TEST] [NAV-015] Write the plan's review cases in the new `projects/medra/ui/src/lib/steps/steps-review.spec.ts`: a Ctrl-click and a click on a `target: '_blank'` router step leave `activeIndex` unchanged, and a plain click still selects the step — verify: `npx jest projects/medra/ui/src/lib/steps/steps-review.spec.ts` tests fail (red)
  - evidence red 2026-12-01: `npx jest projects/medra/ui/src/lib/steps/steps-review.spec.ts` exit 1 — "54 |     fixture.detectChanges(); | 55 |     expect(strategy.navigate).not.toHaveBeenCalled(); | > 56 |     expect(fixture.componentInstance.activeIndex).toBe(0);"
- [x] T006 [NAV-015] after T005, T004 Set `activeIndex` from a router step's click only when the link navigates in place, with updated TSDoc, in `projects/medra/ui/src/lib/steps/steps.component.ts` and `steps.types.ts`, and the same wording in `projects/site/src/content/docs/steps-router.txt`; add the characterization E2E `e2e/site/steps-review.spec.ts` (no focus ring before focus, a ring after ArrowRight) — verify: `npx jest projects/medra/ui/src/lib/steps && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/steps-review.spec.ts e2e/site/steps-docs.spec.ts` passes (green)
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/steps && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/steps-review.spec.ts e2e/site/steps-docs.spec.ts` exit 0
