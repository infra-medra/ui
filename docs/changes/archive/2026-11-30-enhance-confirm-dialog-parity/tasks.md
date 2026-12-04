# Tasks: enhance-confirm-dialog-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [DLD-008, OVL-010, OVL-011] Write Jest tests for DLD-008.S1 and DLD-008.S2 in the new `projects/medra/ui/src/lib/dialog/dialog-role.spec.ts`, and for OVL-010.S1–S5 and OVL-011.S1–S3 in the new `projects/medra/ui/src/lib/confirm-dialog/confirm-dialog-parity.spec.ts`, with the plan's untagged cases (`messageTemplate` described-by; headless without description; `modal: false` without backdrop; `breakpoints` rule; an element named `#message` ignored; distinct message ids) — verify: `npx jest projects/medra/ui/src/lib/confirm-dialog projects/medra/ui/src/lib/dialog` tests fail (red)
  - evidence red 2026-11-30: `npx jest projects/medra/ui/src/lib/confirm-dialog projects/medra/ui/src/lib/dialog` exit 1 — "241 |         if (name) { | > 242 |           console.warn( | |                   ^"
- [x] T002 [TEST] [OVL-029] Write `e2e/site/confirm-dialog-docs.spec.ts` for OVL-029.S1: the eight section ids in "On this page", each with prose, demo and code block; Basic resolves accept and reject; Position opens at the chosen edge; Template shows its custom message and button icons; Headless closes from its own button; Declarative renders its host's message template; Behavior stays open on Escape and on a backdrop click; Draggable moves when its header is dragged; Accessibility opens an `alertdialog` named by its header and described by its message, with focus back on the trigger — verify: `npx playwright test --reporter=list --project=site e2e/site/confirm-dialog-docs.spec.ts` tests fail (red)
  - evidence red 2026-11-30: `npx playwright test --reporter=list --project=site e2e/site/confirm-dialog-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"

## Phase 2: DLD-008 Dialog role and description

- [x] T003 [DLD-008] after T001 Add `role` and `ariaDescribedBy` to `DialogOptions` and `DialogShellOptions` and bind them on the shell host in `projects/medra/ui/src/lib/dialog/{dialog.service.ts,dialog.tokens.ts,dialog-shell.component.ts}` — verify: `npx jest projects/medra/ui/src/lib/dialog` passes (green)
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/dialog` exit 0

## Phase 3: OVL-010 Confirm options, icons and alert dialog

- [x] T004 [OVL-010] after T003 Add `closeOnEscape`, `dismissableMask`, `modal`, `breakpoints`, `acceptIcon` and `rejectIcon` to `ConfirmDialogOptions`, forward them from `confirm()` with `role: 'alertdialog'` and the message id, and render the id and button icons in `projects/medra/ui/src/lib/confirm-dialog/{confirm-dialog.types.ts,confirm-dialog.service.ts,confirm-dialog-content.component.ts}` — verify: `npx jest projects/medra/ui/src/lib/confirm-dialog -t 'OVL-010'` passes (green)
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/confirm-dialog -t 'OVL-010'` exit 0

## Phase 4: OVL-011 Declarative host

- [x] T005 [OVL-011] after T004 Add the new inputs to `ConfirmDialogComponent`, read them as defaults in `confirm()`, add `{ read: TemplateRef }` to the three template queries, trim the service doc, and add `.changeset/confirm-dialog-parity.md` (`minor`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/confirm-dialog projects/medra/ui/src/lib/dialog` all T001 tests pass (green) and `npm run build:ui` succeeds
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/confirm-dialog projects/medra/ui/src/lib/dialog && npm run build:ui` exit 0

## Phase 5: OVL-011 Initial focus under the focus trap

- [x] T007 [TEST] [OVL-011] Write Jest tests in the new `projects/medra/ui/src/lib/confirm-dialog/confirm-dialog-focus.spec.ts` that open a confirm dialog, build a CDK `FocusTrap` over the overlay pane with a stub `InteractivityChecker`, call `focusInitialElement()`, and assert the reject button has focus by default and the accept button with `defaultFocus: 'accept'` (plan D-04) — verify: `npx jest projects/medra/ui/src/lib/confirm-dialog/confirm-dialog-focus.spec.ts` tests fail (red)
  - evidence red 2026-11-30: `npx jest projects/medra/ui/src/lib/confirm-dialog/confirm-dialog-focus.spec.ts` exit 1 — "<button | -   class='active:bg-surface-200 dark:active:bg-surface-700 dark:focus-visible:ring-surface-500 dark:hover:bg-surface-800 dark:text-surface-50 disabled:opacity-(--opacity-disabled) disabled:pointer-events-none duration-(--transition-duration-base)... | +   aria-label='Close'"
- [x] T008 [OVL-011] after T007 Mark the `defaultFocus` target with `cdkFocusInitial` in `projects/medra/ui/src/lib/confirm-dialog/confirm-dialog-content.component.ts` — verify: `npx jest projects/medra/ui/src/lib/confirm-dialog projects/medra/ui/src/lib/dialog` passes (green)
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/confirm-dialog projects/medra/ui/src/lib/dialog` exit 0

## Phase 6: OVL-029 Docs page

- [x] T006 [OVL-029] after T002, T005, T008 Rebuild `projects/site/src/app/pages/docs/components/confirm-dialog.page.ts` with `EXAMPLES` and the eight sections, demos in `projects/site/src/app/pages/docs/components/demos/confirm-dialog-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/confirm-dialog-*.txt`, replacing the old message demo and prose — verify: `npm run build:site` succeeds and T002 tests pass (green)
  - evidence green 2026-11-30: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/confirm-dialog-docs.spec.ts` exit 0

## Phase 7: Review fixes

- [x] T009 [OVL-011, OVL-029] after T006 Address verify review r1: rewrite the class TSDoc in `projects/medra/ui/src/lib/confirm-dialog/confirm-dialog-content.component.ts` to describe the `cdkFocusInitial` marker; give the Headless demo a `header` and say in `confirm-dialog-headless.txt` that the header names a headless dialog; add `projects/medra/ui/src/lib/confirm-dialog/confirm-dialog-templates.spec.ts` checking that plain elements named `#content` and `#headless` on a host are ignored — verify: `npx jest projects/medra/ui/src/lib/confirm-dialog` passes and `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/confirm-dialog-docs.spec.ts` passes (green)
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/confirm-dialog && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/confirm-dialog-docs.spec.ts` exit 0
