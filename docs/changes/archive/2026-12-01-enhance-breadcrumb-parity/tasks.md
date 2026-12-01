# Tasks: enhance-breadcrumb-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [NAV-013, NAV-014] Write Jest tests for NAV-013.S1–S5 and NAV-014.S1–S2 in the new `projects/medra/ui/src/lib/breadcrumb/breadcrumb-parity.spec.ts`, with the plan's untagged cases — verify: `npx jest projects/medra/ui/src/lib/breadcrumb` tests fail (red)
  - evidence red 2026-12-01: `npx jest projects/medra/ui/src/lib/breadcrumb` exit 1 — "241 |         if (name) { | > 242 |           console.warn( | |                   ^"
- [x] T002 [TEST] [NAV-034] Write `e2e/site/breadcrumb-docs.spec.ts` for NAV-034.S1: the seven section ids in "On this page", each with prose, demo and code block; Basic marks its last item current; Home starts with an icon-only home link; Separator's "/" is hidden from assistive technology; Template shows a custom item; Router navigates through a `routerLink` item without a page reload; Collapsed expands its hidden levels; Accessibility reaches each link with Tab and shows a focus ring — verify: `npx playwright test --reporter=list --project=site e2e/site/breadcrumb-docs.spec.ts` tests fail (red)
  - evidence red 2026-12-01: `npx playwright test --reporter=list --project=site e2e/site/breadcrumb-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"

## Phase 2: NAV-013, NAV-014 Hidden separators, focus ring, item class and template context

- [x] T003 [NAV-013, NAV-014] after T001 Add `class` and `routerLink` to `BreadcrumbItem` and export `BreadcrumbItemContext` in `projects/medra/ui/src/lib/breadcrumb/breadcrumb.types.ts`, and in `projects/medra/ui/src/lib/breadcrumb/breadcrumb.component.ts` merge item classes, render `routerLink` items with `medMenuRouterLink`, add the focus ring, wrap separators in `aria-hidden` and pass `current` and `home` to `#item`, with updated TSDoc; add `.changeset/breadcrumb-parity.md` (`minor`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/breadcrumb && npm run build:ui` passes (green)
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/breadcrumb && npm run build:ui` exit 0

## Phase 3: NAV-034 Docs page

- [x] T004 [NAV-034] after T002, T003 Rewrite `projects/site/src/app/pages/docs/components/breadcrumb.page.ts` with `EXAMPLES` and the seven sections, demos in `projects/site/src/app/pages/docs/components/demos/breadcrumb-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/breadcrumb-*.txt`, replacing the old demos and prose — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/breadcrumb-docs.spec.ts` passes (green)
  - evidence green 2026-12-01: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/breadcrumb-docs.spec.ts` exit 0

## Phase 4: NAV-013 Verify review r1 fixes

- [x] T005 [TEST] [NAV-013] Write untagged Jest cases in the new `projects/medra/ui/src/lib/breadcrumb/breadcrumb-review.spec.ts` (a link in the consumer's `#item` template that injects `MED_MENU_LINK_STRATEGY` gets the app's strategy, not the breadcrumb's wrapper; a link has the `focus-visible:ring-(length:--focus-ring-width)` width class after merging), and the new `e2e/site/breadcrumb-collapsed.spec.ts` (activating "Show hidden levels" with the keyboard moves focus to the first revealed level) — verify: `npx jest projects/medra/ui/src/lib/breadcrumb/breadcrumb-review.spec.ts && npx playwright test --reporter=list --project=site e2e/site/breadcrumb-collapsed.spec.ts` tests fail (red)
  - evidence red 2026-12-01: `npx jest projects/medra/ui/src/lib/breadcrumb/breadcrumb-review.spec.ts && npx playwright test --reporter=list --project=site e2e/site/breadcrumb-collapsed.spec.ts` exit 1 — "54 |     expect(probes).toHaveLength(2); | 55 |     for (const probe of probes) { | > 56 |       expect(probe.injector.get(ProbeStrategyDirective).strategy).toBe(APP_STRATEGY);"
- [x] T006 [NAV-013] after T005 In `projects/medra/ui/src/lib/breadcrumb/breadcrumb.component.ts` provide the link strategy from an internal directive on each router `<a>` instead of the component and document in the TSDoc that `itemSelect` cannot cancel a `routerLink` navigation and that an item `class` replaces only the plain default color; make `projects/site/src/app/pages/docs/components/demos/breadcrumb-collapsed.demo.ts` focus the first revealed level; update `projects/site/src/content/docs/breadcrumb-{router,template}.txt` to match — verify: `npx jest projects/medra/ui/src/lib/breadcrumb && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/breadcrumb-collapsed.spec.ts e2e/site/breadcrumb-docs.spec.ts` passes (green)
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/breadcrumb && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/breadcrumb-collapsed.spec.ts e2e/site/breadcrumb-docs.spec.ts` exit 0
