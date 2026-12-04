# Tasks: enhance-speed-dial-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [BTN-009] Write Jest tests for BTN-009.S1–S4 in the new `projects/medra/ui/src/lib/speed-dial/speed-dial-menu.spec.ts`, with the plan's untagged case — verify: `npx jest projects/medra/ui/src/lib/speed-dial/speed-dial-menu.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx jest projects/medra/ui/src/lib/speed-dial/speed-dial-menu.spec.ts` exit 1 — "80 |     open(fixture); | 81 |     expect(mainButton(fixture).getAttribute('aria-expanded')).toBe('true'); | > 82 |     expect(document.activeElement).toBe(items(fixture)[0]);"
- [x] T002 [TEST] [BTN-010] Write Jest tests for BTN-010.S1–S4 in the new `projects/medra/ui/src/lib/speed-dial/speed-dial-items.spec.ts`, with a fake `MED_MENU_LINK_STRATEGY` — verify: `npx jest projects/medra/ui/src/lib/speed-dial/speed-dial-items.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx jest projects/medra/ui/src/lib/speed-dial/speed-dial-items.spec.ts` exit 1 — "> 95 |     items(fixture)[0].click(); | |                      ^ | 96 |     fixture.detectChanges();"
- [x] T003 [TEST] [BTN-012] Write Jest tests for BTN-012.S1–S6 in the new `projects/medra/ui/src/lib/speed-dial/speed-dial-layout.spec.ts`, with the plan's untagged case — verify: `npx jest projects/medra/ui/src/lib/speed-dial/speed-dial-layout.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx jest projects/medra/ui/src/lib/speed-dial/speed-dial-layout.spec.ts` exit 1 — "- Array [ | -   '0ms', | -   '50ms',"
- [x] T004 [TEST] [BTN-015] Write `e2e/site/speed-dial-docs.spec.ts` for BTN-015.S1: the ten section ids in "On this page", each with prose, demo and code block; Basic reports the picked action; Linear opens in four directions; Circle, Semi circle and Quarter circle open their actions; Mask's backdrop closes the dial; Tooltip shows a label on hover; Template shows custom button and action content; Accessibility opens with the keyboard into a named menu of `menuitem` actions and closes on an outside click; Router navigates through a `routerLink` action without a page reload — verify: `npx playwright test --reporter=list --project=site e2e/site/speed-dial-docs.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx playwright test --reporter=list --project=site e2e/site/speed-dial-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"

## Phase 2: BTN-009 Menu semantics and outside click

- [x] T005 [BTN-009] after T001 Add the menu element, ids, `aria-haspopup`, `aria-controls`, roles, `ariaLabelledBy`, `buttonClass` and `hideOnClickOutside` in `projects/medra/ui/src/lib/speed-dial/speed-dial.component.ts`; add `.changeset/speed-dial-parity.md` (`minor`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/speed-dial && npm run build:ui` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/speed-dial && npm run build:ui` exit 0

## Phase 3: BTN-010 Link items, hidden items and tooltips

- [x] T006 [BTN-010] after T002, T005 Add `visibleItems`, `routerLink` and `url` items and `tooltipPosition` in `projects/medra/ui/src/lib/speed-dial/speed-dial.component.ts` — verify: `npx jest projects/medra/ui/src/lib/speed-dial && npm run build:ui` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/speed-dial && npm run build:ui` exit 0

## Phase 4: BTN-012 Diagonals, templates, rotation and mask class

- [x] T007 [BTN-012] after T003, T006 Add the diagonal directions and `verticalDirection()` in `projects/medra/ui/src/lib/speed-dial/speed-dial.styles.ts`; add the quarter-circle angle map, `#button` and `#item` templates with exported contexts, `rotateAnimation` and `maskClass`, and the rewritten TSDoc in `projects/medra/ui/src/lib/speed-dial/speed-dial.component.ts`; export the contexts from the public API — verify: `npx jest projects/medra/ui/src/lib/speed-dial && npm run build:ui` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/speed-dial && npm run build:ui` exit 0 [test-edited: projects/medra/ui/src/lib/speed-dial/speed-dial-layout.spec.ts +2/-2 weakening (an assertion was removed or changed); reason "User authorized checking the rotate-45 class on the med-icon's inner svg in BTN-012.S6, where med-icon applies its class input; assertions unchanged in meaning"]

## Phase 5: BTN-015 Docs page

- [x] T008 [BTN-015] after T004, T007 Rewrite `projects/site/src/app/pages/docs/components/speed-dial.page.ts` with `EXAMPLES` and the ten sections, demos in `projects/site/src/app/pages/docs/components/demos/speed-dial-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/speed-dial-*.txt`, replacing the old demos and prose — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/speed-dial-docs.spec.ts` passes (green)
  - evidence green 2026-12-02: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/speed-dial-docs.spec.ts` exit 0

## Phase 6: Verify review fixes

- [x] T009 [TEST] [BTN-010] Write the plan's review case in the new `projects/medra/ui/src/lib/speed-dial/speed-dial-review.spec.ts`: `url` and `routerLink` items without `target` render no `target` attribute, and a `url` item with `target: '_blank'` keeps it — verify: `npx jest projects/medra/ui/src/lib/speed-dial/speed-dial-review.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx jest projects/medra/ui/src/lib/speed-dial/speed-dial-review.spec.ts` exit 1 — "39 |     const fixture = TestBed.createComponent(HostComponent); | 40 |     fixture.detectChanges(); | > 41 |     expect(link(fixture, 'Docs').hasAttribute('target')).toBe(false);"
- [x] T010 [BTN-010] after T009, T008 Bind link items' `target` as an attribute and register the outside-press listener with `capture: true` in `projects/medra/ui/src/lib/speed-dial/speed-dial.component.ts`; make the BTN-009.S4 and BTN-012.S6 tests in `projects/medra/ui/src/lib/speed-dial/speed-dial-menu.spec.ts` and `projects/medra/ui/src/lib/speed-dial/speed-dial-layout.spec.ts` rely on the unset defaults (user-authorized locked-test edit); add the characterization E2E `e2e/site/speed-dial-review.spec.ts` for linear and radial placement — verify: `npx jest projects/medra/ui/src/lib/speed-dial && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/speed-dial-review.spec.ts e2e/site/speed-dial-docs.spec.ts` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/speed-dial && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/speed-dial-review.spec.ts e2e/site/speed-dial-docs.spec.ts` exit 0 [test-edited: projects/medra/ui/src/lib/speed-dial/speed-dial-menu.spec.ts +35/-13 weakening (an assertion was removed or changed); reason "User authorized making BTN-009.S4 and BTN-012.S6 rely on unset defaults (verify r1 F-01): first step uses a host that does not bind hideOnClickOutside/ariaLabelledBy or rotateAnimation; no assertion changed"] [test-edited: projects/medra/ui/src/lib/speed-dial/speed-dial-layout.spec.ts +20/-6 weakening (an assertion was removed or changed); reason "User authorized making BTN-009.S4 and BTN-012.S6 rely on unset defaults (verify r1 F-01): first step uses a host that does not bind hideOnClickOutside/ariaLabelledBy or rotateAnimation; no assertion changed"]
