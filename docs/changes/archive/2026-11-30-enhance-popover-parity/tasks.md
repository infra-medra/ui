# Tasks: enhance-popover-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [OVL-015, OVL-027] Write Jest tests for OVL-015.S3, OVL-015.S4, OVL-015.S5 and OVL-027.S1 in `projects/medra/ui/src/lib/popover/popover.component.spec.ts`, replacing the baseline test "moves real focus onto the pane on open" (user-authorized edit), tag the existing tests for OVL-015.S1 and OVL-015.S2, and add its untagged cases (`$implicit` close; disabled button skipped; focus back on the trigger after Escape) — verify: `npx jest projects/medra/ui/src/lib/popover` tests fail (red)
  - evidence red 2026-11-30: `npx jest projects/medra/ui/src/lib/popover` exit 1 — "+ <div | +   class='cdk-overlay-pane rounded-lg border border-surface-200 bg-surface-0 p-4 shadow-overlay-lg dark:border-surface-700 dark:bg-surface-800 custom-panel-class' | +   id='cdk-overlay-a2'"
- [x] T002 [TEST] [OVL-028] Write `e2e/site/popover-docs.spec.ts` for OVL-028.S1: the seven section ids in "On this page", each with prose, demo and code block; Basic focuses its form; Controlled anchors to its target; Template closes from its own button; Position opens beside its trigger; Dismissable stays open on an outside click and closes on Escape; Focus keeps focus on its trigger; Accessibility's trigger reports `aria-expanded` — verify: `npx playwright test --reporter=list --project=site e2e/site/popover-docs.spec.ts` tests fail (red)
  - evidence red 2026-11-30: `npx playwright test --reporter=list --project=site e2e/site/popover-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"

## Phase 2: OVL-015 Focus on show

- [x] T003 [OVL-015] after T001 Add `focusOnShow` and focus the first focusable element, else the pane, in `projects/medra/ui/src/lib/popover/popover.component.ts` — verify: `npx jest projects/medra/ui/src/lib/popover -t 'OVL-015'` passes (green)
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/popover -t 'OVL-015'` exit 0

## Phase 3: OVL-027 Content template

- [x] T004 [OVL-027] after T003 Add the `#content` template with `PopoverContentContext`, trim the class doc, and add `.changeset/popover-parity.md` (`minor`, `@medra.dev/ui`) in `projects/medra/ui/src/lib/popover/popover.component.ts` — verify: `npx jest projects/medra/ui/src/lib/popover` all T001 tests pass (green) and `npm run build:ui` succeeds
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/popover && npm run build:ui` exit 0

## Phase 4: OVL-028 Docs page

- [x] T005 [OVL-028] after T002, T004 Rebuild `projects/site/src/app/pages/docs/components/popover.page.ts` with `EXAMPLES` and the seven sections, demos in `projects/site/src/app/pages/docs/components/demos/popover-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/popover-*.txt`, replacing the old customized demo and prose — verify: `npm run build:site` succeeds and T002 tests pass (green)
  - evidence green 2026-11-30: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/popover-docs.spec.ts` exit 0

## Phase 5: Review fixes

- [x] T006 [OVL-015, OVL-027, OVL-028] after T005 Address verify review r1: run the OVL-015.S4 test on a host without a `focusOnShow` binding; assert the closed state before the first `toggle()` in OVL-015.S1 and the paragraph before the button in OVL-015.S3; add an untagged test that an element named `#content` is still projected, with `read: TemplateRef` on the `#content` query; and in `e2e/site/popover-docs.spec.ts` check that the Basic popover closes on an outside click — verify: `npx jest projects/medra/ui/src/lib/popover` passes and `npx playwright test --reporter=list --project=site e2e/site/popover-docs.spec.ts` passes (green)
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/popover && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/popover-docs.spec.ts` exit 0 [test-edited: projects/medra/ui/src/lib/popover/popover.component.spec.ts +38/-1 other; adds "still projects an element named #content as plain content" (1 line(s) of the red version were removed or edited); reason "User authorized the verify r1 test fixes: S4 on a host without focusOnShow, Given-clause asserts in S1 and S3, a named #content element test, and an outside-click close check in the docs E2E."] [test-edited: e2e/site/popover-docs.spec.ts +5/-0 additive; reason "User authorized the verify r1 test fixes: S4 on a host without focusOnShow, Given-clause asserts in S1 and S3, a named #content element test, and an outside-click close check in the docs E2E."]

