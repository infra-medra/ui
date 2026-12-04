# Tasks: enhance-toast-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [OVL-020, OVL-032, OVL-033, OVL-034] Write Jest tests for OVL-020.S1–S5 and OVL-034.S1 in the new `projects/medra/ui/src/lib/toast/toast-host.spec.ts` and for OVL-032.S1–S3, OVL-033.S1–S4 and OVL-034.S2–S3 in the new `projects/medra/ui/src/lib/toast/toast-parity.spec.ts`, with the plan's untagged cases — verify: `npx jest projects/medra/ui/src/lib/toast` tests fail (red)
  - evidence red 2026-12-01: `npx jest projects/medra/ui/src/lib/toast` exit 1 — "2. If 'med-toast' is a Web Component then add 'CUSTOM_ELEMENTS_SCHEMA' to the '@Component.schemas' of this component to suppress this message. | 3. To allow any property add 'NO_ERRORS_SCHEMA' to the '@Component.schemas' of this component. | at reportUnknownPropertyError (node_modules/@angular/core/"
- [x] T002 [TEST] [OVL-035] Write `e2e/site/toast-docs.spec.ts` for OVL-035.S1: the nine section ids in "On this page", each with prose, demo and code block; Basic shows a summary and detail; Severity shows six severities; Position shows toasts in two corners at once; Multiple shows three toasts from one click; Life keeps a sticky toast and keeps a timed toast while hovered; Template shows a custom body whose button closes it; Headless shows custom content without the message chrome; Duplicates shows one toast after two clicks; Accessibility shows a polite status and an assertive alert — verify: `npx playwright test --reporter=list --project=site e2e/site/toast-docs.spec.ts` tests fail (red)
  - evidence red 2026-12-01: `npx playwright test --reporter=list --project=site e2e/site/toast-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' getByRole('heading', { name: 'Toast', level: 1 }) with timeout 5000ms | - waiting for getByRole('heading', { name: 'Toast', level: 1 })"

## Phase 2: OVL-020 Stacks per host

- [x] T003 [OVL-020] after T001 Keep one stack per `<med-toast>` host plus the shared stack in `projects/medra/ui/src/lib/toast/toast.service.ts`, add the `life` input and `read: TemplateRef` queries in `projects/medra/ui/src/lib/toast/toast.component.ts`, and document the `preventDuplicates` rule in `projects/medra/ui/src/lib/toast/toast.types.ts` — verify: `npx jest projects/medra/ui/src/lib/toast -t 'OVL-020|ToastService|UI-009'` passes (green)
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/toast -t 'OVL-020|ToastService|UI-009'` exit 0

## Phase 3: OVL-032 Pause on hover and focus

- [x] T004 [OVL-032] after T003 Wrap each toast in a `div` with the hover and focus listeners and pause or restart its timer in `projects/medra/ui/src/lib/toast/toast-container.component.ts` — verify: `npx jest projects/medra/ui/src/lib/toast -t 'OVL-032'` passes (green)
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/toast -t 'OVL-032'` exit 0

## Phase 4: OVL-033 and OVL-034 Options and close events

- [x] T005 [OVL-033, OVL-034] after T004 Add `icon`, `styleClass`, `data` and `ToastCloseEvent` in `projects/medra/ui/src/lib/toast/toast.types.ts`, `addAll` and `closed$` in `projects/medra/ui/src/lib/toast/toast.service.ts`, the `(closed)` output in `projects/medra/ui/src/lib/toast/toast.component.ts`, `close(id, reason)` and the `messageTemplate` `onClose` in `projects/medra/ui/src/lib/toast/toast-container.component.ts`, export `ToastCloseEvent` from the public API if needed, and add `.changeset/toast-parity.md` (`minor`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/toast && npm run build:ui` passes (green)
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/toast && npm run build:ui` exit 0

## Phase 5: OVL-035 Docs page

- [x] T006 [OVL-035] after T002, T005 Add `projects/site/src/app/pages/docs/components/toast.page.ts` with `EXAMPLES` and the nine sections, demos in `projects/site/src/app/pages/docs/components/demos/toast-*.demo.{ts,html}`, prose in `projects/site/src/content/docs/toast-*.txt`, move the `message-toast` entry to `toast` in `projects/site/tools/generate-api-docs.mts`, `projects/site/src/app/nav/site-nav.ts` and `tests/parity/docs-site-wave3.test.ts`, and remove `projects/site/src/app/pages/docs/components/message-toast.page.ts` with its old demos and prose — verify: `npm run build:site && npx jest tests/parity/docs-site-wave3.test.ts tests/docs-site && npx playwright test --reporter=list --project=site e2e/site/toast-docs.spec.ts` passes (green)
  - evidence green 2026-12-01: `npm run build:site && npx jest tests/parity/docs-site-wave3.test.ts tests/docs-site && npx playwright test --reporter=list --project=site e2e/site/toast-docs.spec.ts` exit 0

## Phase 6: Review fixes (r1)

- [x] T007 [OVL-020] after T006 Show the OVL-020.S1 message for key `b` and assert the `a` stack does not contain it in `projects/medra/ui/src/lib/toast/toast-host.spec.ts`, and rename the leftover `message-toast` in the comment of `tests/parity/docs-site-wave3.test.ts` — verify: `npx jest projects/medra/ui/src/lib/toast tests/parity/docs-site-wave3.test.ts` passes (green)
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/toast tests/parity/docs-site-wave3.test.ts` exit 0 [test-edited: projects/medra/ui/src/lib/toast/toast-host.spec.ts +4/-4 weakening (an assertion was removed or changed); reason "User authorized: OVL-020.S1 now sends the message to key b (a real second host) and asserts the a stack does not show it, instead of key c with no host (reviewer r1 F-01); stronger, not weaker. Also renamed message-toast to toast in a wave3 test comment (F-02)."]
