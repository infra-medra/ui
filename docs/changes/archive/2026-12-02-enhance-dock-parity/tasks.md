# Tasks: enhance-dock-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [NAV-020] Write Jest tests for NAV-020.S1–S5 in the new `projects/medra/ui/src/lib/dock/dock-layout.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/dock/dock-layout.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx jest projects/medra/ui/src/lib/dock/dock-layout.spec.ts` exit 1 — "107 |   it('NAV-020.S2: bottom by default is a horizontal row growing from the bottom; left and right are vertical columns growing from their edge', () => { | 108 |     const defaults = render(DefaultsHostComponent); | > 109 |     expect(dock(defaults).getAttribute('aria-orientation')).toBe('horizon"
- [x] T002 [TEST] [NAV-038] Write Jest tests for NAV-038.S1–S2 in the new `projects/medra/ui/src/lib/dock/dock-links.spec.ts`, with a fake `MED_MENU_LINK_STRATEGY` — verify: `npx jest projects/medra/ui/src/lib/dock/dock-links.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx jest projects/medra/ui/src/lib/dock/dock-links.spec.ts` exit 1 — "@@ -2,6 +2,7 @@ | 'Finder', | 'Help',"
- [x] T003 [TEST] [NAV-039] Write `e2e/site/dock-docs.spec.ts` for NAV-039.S1: the five section ids in "On this page", each with prose, demo and code block; Basic moves the dock to each of the four positions and reports the launched item; Vertical shows a column dock; Template shows custom item content; Accessibility shows a named toolbar whose items are reached with the arrow keys; Router navigates through a `routerLink` item without a page reload — verify: `npx playwright test --reporter=list --project=site e2e/site/dock-docs.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx playwright test --reporter=list --project=site e2e/site/dock-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"

## Phase 2: NAV-020 Positions, name, focus events and template context

- [x] T004 [NAV-020] after T001 Add `DockPosition` with `left` and `right`, the position maps, `aria-orientation`, `ariaLabelledBy`, `dockFocus`/`dockBlur` and `DockItemTemplateContext` in `projects/medra/ui/src/lib/dock/dock.component.ts`; add `.changeset/dock-parity.md` (`minor`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/dock && npm run build:ui` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/dock && npm run build:ui` exit 0

## Phase 3: NAV-038 Link items, hidden items and tooltip side

- [x] T005 [NAV-038] after T002, T004 Add `visibleItems`, `routerLink` and `url` items, `tooltipPosition` with the default side, and the rewritten TSDoc in `projects/medra/ui/src/lib/dock/dock.component.ts` — verify: `npx jest projects/medra/ui/src/lib/dock && npm run build:ui` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/dock && npm run build:ui` exit 0

## Phase 4: NAV-039 Docs page

- [x] T006 [NAV-039] after T003, T005 Rewrite `projects/site/src/app/pages/docs/components/dock.page.ts` with `EXAMPLES` and the five sections, demos in `projects/site/src/app/pages/docs/components/demos/dock-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/dock-*.txt`, replacing the old demos and prose — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/dock-docs.spec.ts` passes (green)
  - evidence green 2026-12-02: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/dock-docs.spec.ts` exit 0

## Phase 5: Verify review fixes

- [x] T007 [TEST] [NAV-038] Write the plan's review cases in the new `projects/medra/ui/src/lib/dock/dock-review.spec.ts`: Space on a `url` link item clicks it, clicking a `url` item runs its command, and a `top` dock's items carry `origin-top`; temporarily drop the Space handling for links in `projects/medra/ui/src/lib/dock/dock.component.ts` to see it red — verify: `npx jest projects/medra/ui/src/lib/dock/dock-review.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx jest projects/medra/ui/src/lib/dock/dock-review.spec.ts` exit 1 — "50 |     const space = new KeyboardEvent('keydown', { key: ' ', bubbles: true, cancelable: true }); | 51 |     help.dispatchEvent(space); | > 52 |     expect(space.defaultPrevented).toBe(true);"
- [x] T008 [NAV-038] after T007, T006 Restore the Space handling for links and add TSDoc to `position` in `projects/medra/ui/src/lib/dock/dock.component.ts`; give the tiles in `projects/site/src/app/pages/docs/components/demos/dock-template.demo.ts` token colors with enough contrast and `dark:` pairs — verify: `npx jest projects/medra/ui/src/lib/dock && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/dock-docs.spec.ts` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/dock && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/dock-docs.spec.ts` exit 0 [test-edited: projects/medra/ui/src/lib/dock/dock.component.ts +2/-1 other (1 line(s) of the red version were removed or edited); reason "User authorized: restore the link Space handling that T007 removed temporarily to see red, and add TSDoc to position; no test file changed"]
