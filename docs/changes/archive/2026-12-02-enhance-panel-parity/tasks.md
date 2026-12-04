# Tasks: enhance-panel-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [CNT-002] Write Jest tests for CNT-002.S1–S6 in the new `projects/medra/ui/src/lib/panel/panel-collapse.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/panel/panel-collapse.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx jest projects/medra/ui/src/lib/panel/panel-collapse.spec.ts` exit 1 — "- Array [ | -   'before:false', | -   'after:true',"
- [x] T002 [TEST] [CNT-003] Write Jest tests for CNT-003.S1–S7 in the new `projects/medra/ui/src/lib/panel/panel-layout.spec.ts`, importing the marker directives from `./panel.directives` — verify: `npx jest projects/medra/ui/src/lib/panel/panel-layout.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx jest projects/medra/ui/src/lib/panel/panel-layout.spec.ts` exit 1 — "> 4 | import { | | ^ | 5 |   PanelFooterDirective,"
- [x] T003 [TEST] [CNT-104] Write `e2e/site/panel-docs.spec.ts` for CNT-104.S1: the six section ids in "On this page", each with prose, demo and code block; Basic has no toggle button; Toggleable collapses and expands from the header; Controlled opens and closes from outside buttons; Indicator shows plus while collapsed and minus while expanded; Template has a rich header, a header action that does not toggle and a footer; Accessibility has a region named by the header and a level-4 heading — verify: `npx playwright test --reporter=list --project=site e2e/site/panel-docs.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx playwright test --reporter=list --project=site e2e/site/panel-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"

## Phase 2: CNT-002 Events and content region

- [x] T004 [CNT-002] after T001 Add `beforeToggle`, `afterToggle`, the title `id` and the content region in `projects/medra/ui/src/lib/panel/panel.component.ts`; add `.changeset/panel-parity.md` (`minor`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/panel/panel-collapse.spec.ts projects/medra/ui/src/lib/panel/panel.component.spec.ts && npm run build:ui` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/panel/panel-collapse.spec.ts projects/medra/ui/src/lib/panel/panel.component.spec.ts && npm run build:ui` exit 0

## Phase 3: CNT-003 Slots, toggle icon, footer, region classes and header level

- [x] T005 [CNT-003] after T002, T004 Add `projects/medra/ui/src/lib/panel/panel.directives.ts` exported from `projects/medra/ui/src/public-api.ts`; add the header, icons and footer slots, the `#toggleIcon` template, `headerClass`, `contentClass`, `footerClass`, `headerLevel` and the rewritten TSDoc in `projects/medra/ui/src/lib/panel/panel.component.ts` — verify: `npx jest projects/medra/ui/src/lib/panel && npm run build:ui` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/panel && npm run build:ui` exit 0

## Phase 4: CNT-104 Docs page

- [x] T006 [CNT-104] after T003, T005 Rewrite `projects/site/src/app/pages/docs/components/panel.page.ts` with `EXAMPLES` and the six sections, demos in `projects/site/src/app/pages/docs/components/demos/panel-{basic,toggleable,controlled,indicator,template,accessibility}.demo.{ts,html}` and prose in `projects/site/src/content/docs/panel-*.txt` (not the `panel-menu-*` files), replacing the old Panel demos and prose, and register the icons the demos need in `projects/site/src/app/app.config.ts` — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/panel-docs.spec.ts` passes (green)
  - evidence green 2026-12-02: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/panel-docs.spec.ts` exit 0 [test-edited: e2e/site/panel-docs.spec.ts +1/-1 other (1 line(s) of the red version were removed or edited); reason "User authorized: the locked E2E located the Shipping details toggle with getByRole('button', { expanded: true }), which stops matching once the panel collapses, so the aria-expanded=false check could never pass; changed only that locator to button[aria-controls]"]

## Phase 5: Verify review fixes

- [x] T007 [TEST] [CNT-003] Write the plan's review case in the new `projects/medra/ui/src/lib/panel/panel-review.spec.ts`: a panel holding a nested panel with a `#toggleIcon` template keeps its own default chevron — verify: `npx jest projects/medra/ui/src/lib/panel/panel-review.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx jest projects/medra/ui/src/lib/panel/panel-review.spec.ts` exit 1 — "31 |     )!; | > 32 |     expect(outerToggle.querySelector('med-icon')).not.toBeNull(); | |                                                       ^"
- [x] T008 [CNT-003] after T007, T006 Limit the `#toggleIcon` query to direct children in `projects/medra/ui/src/lib/panel/panel.component.ts`; fix the footer row and the avatar name in `projects/site/src/app/pages/docs/components/demos/panel-template.demo.html` and the prose in `projects/site/src/content/docs/panel-template.txt`; add the `afterToggle` status line to `projects/site/src/app/pages/docs/components/demos/panel-controlled.demo.{ts,html}`; add the Avatar contrast note to `roadmap/roadmap-execucao.md` — verify: `npx jest projects/medra/ui/src/lib/panel && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/panel-docs.spec.ts` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/panel && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/panel-docs.spec.ts` exit 0
