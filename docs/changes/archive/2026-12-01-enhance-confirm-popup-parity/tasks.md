# Tasks: enhance-confirm-popup-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [OVL-012] Write Jest tests for OVL-012.S1–S5, S7 and S8 in the new `projects/medra/ui/src/lib/confirm-popup/confirm-popup-parity.spec.ts` and for OVL-012.S6 (plus `defaultFocus: 'none'` focusing the popup) in the new `projects/medra/ui/src/lib/confirm-popup/confirm-popup-focus.spec.ts`, with the plan's untagged cases (previous `aria-expanded` restored; plain `#content`/`#headless` elements ignored; distinct ids; Escape closes by default) — verify: `npx jest projects/medra/ui/src/lib/confirm-popup` tests fail (red)
  - evidence red 2026-12-01: `npx jest projects/medra/ui/src/lib/confirm-popup` exit 1 — "241 |         if (name) { | > 242 |           console.warn( | |                   ^"
- [x] T002 [TEST] [OVL-030] Write `e2e/site/confirm-popup-docs.spec.ts` for OVL-030.S1: the seven section ids in "On this page", each with prose, demo and code block; Basic resolves accept and reject next to its trigger; Template shows its custom content and button icons; Headless closes from its own button; Declarative renders its host's content template; Focus opens a single-button popup with focus on that button; Behavior stays open on Escape; Accessibility opens a modal `alertdialog` described by its message, sets `aria-expanded` on the trigger, keeps Tab inside and returns focus to the trigger after Escape — verify: `npx playwright test --reporter=list --project=site e2e/site/confirm-popup-docs.spec.ts` tests fail (red)
  - evidence red 2026-12-01: `npx playwright test --reporter=list --project=site e2e/site/confirm-popup-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"

## Phase 2: OVL-012 Options, icons and accessibility

- [x] T003 [OVL-012] after T001 Add `acceptIcon`, `rejectIcon` and `closeOnEscape` to `ConfirmPopupOptions` and `ConfirmPopupData` (with `popupId` and `messageId`), forward `closeOnEscape` and `trapFocus: true` from `confirm()`, and render the ids, `aria-modal`, `tabindex`, `aria-describedby` rules and button icons in `projects/medra/ui/src/lib/confirm-popup/{confirm-popup.types.ts,confirm-popup.service.ts,confirm-popup-content.component.ts}` — verify: `npx jest projects/medra/ui/src/lib/confirm-popup -t 'OVL-012.S[1-47]'` passes (green)
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/confirm-popup -t 'OVL-012.S[1-47]'` exit 0 [test-edited: projects/medra/ui/src/lib/confirm-popup/confirm-popup-focus.spec.ts +5/-4 other (4 line(s) of the red version were removed or edited); reason "User authorized: OVL-012.S6 removed the overlay container mid-test, so the second popup opened detached from the document; it now closes the first popup instead. Assertions unchanged."]

## Phase 3: OVL-012 Trigger state and initial focus

- [x] T004 [OVL-012] after T003 Set and restore the origin's `aria-expanded` and `aria-controls` in `confirm()` and mark the initial focus target with `cdkFocusInitial` in `projects/medra/ui/src/lib/confirm-popup/{confirm-popup.service.ts,confirm-popup-content.component.ts}` — verify: `npx jest projects/medra/ui/src/lib/confirm-popup -t 'OVL-012.S[56]'` passes (green)
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/confirm-popup -t 'OVL-012.S[56]'` exit 0

## Phase 4: OVL-012 Declarative host

- [x] T005 [OVL-012] after T004 Add the new inputs to `ConfirmPopupComponent`, read them as defaults in `confirm()`, add `{ read: TemplateRef }` to the two template queries, rewrite the service, types and content TSDoc, and add `.changeset/confirm-popup-parity.md` (`minor`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/confirm-popup` all T001 tests pass (green) and `npm run build:ui` succeeds
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/confirm-popup` exit 0

## Phase 5: OVL-030 Docs page

- [x] T006 [OVL-030] after T002, T005 Rebuild `projects/site/src/app/pages/docs/components/confirm-popup.page.ts` with `EXAMPLES` and the seven sections, demos in `projects/site/src/app/pages/docs/components/demos/confirm-popup-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/confirm-popup-*.txt`, replacing the old content and accept-only demos and prose — verify: `npm run build:site` succeeds and T002 tests pass (green)
  - evidence green 2026-12-01: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/confirm-popup-docs.spec.ts` exit 0

## Phase 6: Review fixes

- [x] T007 [OVL-012, OVL-030] after T006 Address verify review r1: close an open popup on the same trigger before opening a new one in `projects/medra/ui/src/lib/confirm-popup/confirm-popup.service.ts` (plan D-05), with a test in the new `projects/medra/ui/src/lib/confirm-popup/confirm-popup-trigger.spec.ts` that opens two popups from one trigger and checks the first resolves `undefined` and the trigger's attributes are restored after the second closes; drop the inner `aria-labelledby` from `confirm-popup-headless.demo.html` and reword `confirm-popup-headless.txt` — verify: `npx jest projects/medra/ui/src/lib/confirm-popup` passes and `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/confirm-popup-docs.spec.ts` passes (green)
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/confirm-popup && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/confirm-popup-docs.spec.ts` exit 0
