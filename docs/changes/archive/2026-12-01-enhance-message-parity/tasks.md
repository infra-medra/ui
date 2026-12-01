# Tasks: enhance-message-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [FBK-001, FBK-002, FBK-003] Write Jest tests for FBK-001.S1–S7 and FBK-002.S6 in the new `projects/medra/ui/src/lib/message/message-parity.spec.ts` and for FBK-003.S1–S3 in the new `projects/medra/ui/src/lib/inline-message/inline-message-parity.spec.ts`, with the plan's untagged cases — verify: `npx jest projects/medra/ui/src/lib/message projects/medra/ui/src/lib/inline-message` tests fail (red)
  - evidence red 2026-12-01: `npx jest projects/medra/ui/src/lib/message projects/medra/ui/src/lib/inline-message` exit 1 — "241 |         if (name) { | > 242 |           console.warn( | |                   ^"
- [x] T002 [TEST] [FBK-016] Write `e2e/site/message-docs.spec.ts` for FBK-016.S1: the nine section ids in "On this page", each with prose, demo and code block; Severity shows six severities; Variant shows outlined and simple messages; Icon shows a custom icon and an icon template; Closable removes its message; Life hides its message; Sizes shows three sizes; Form shows a simple error under an empty field; Accessibility shows a polite status and an assertive alert — verify: `npx playwright test --reporter=list --project=site e2e/site/message-docs.spec.ts` tests fail (red)
  - evidence red 2026-12-01: `npx playwright test --reporter=list --project=site e2e/site/message-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' getByRole('heading', { name: 'Message', level: 1 }) with timeout 5000ms | - waiting for getByRole('heading', { name: 'Message', level: 1 })"

## Phase 2: FBK-001 and FBK-003 Severities and variants

- [x] T003 [FBK-001, FBK-003] after T001 Add `secondary` and `contrast` and `MessageVariant` with compound variants in `projects/medra/ui/src/lib/message/message.styles.ts`, the `variant` input in `projects/medra/ui/src/lib/message/message.component.ts`, and the text colors in `projects/medra/ui/src/lib/inline-message/inline-message.component.ts` — verify: `npx jest projects/medra/ui/src/lib/message projects/medra/ui/src/lib/inline-message -t 'FBK-001.S[1-6]|FBK-003'` passes (green)
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/message projects/medra/ui/src/lib/inline-message -t 'FBK-001.S[1-6]|FBK-003'` exit 0 [test-edited: projects/medra/ui/src/lib/message/message-parity.spec.ts +1/-1 weakening (an assertion was removed or changed); reason "User authorized: the contrast icon test looked for text-current on the med-icon host, but IconComponent forwards its class to the inner svg; it now checks the svg. Assertion unchanged."]

## Phase 3: FBK-001 and FBK-002 Icon template and close icon

- [x] T004 [FBK-001, FBK-002] after T003 Add the `#icon` template slot and `closeIcon` input, rewrite the class TSDoc in `projects/medra/ui/src/lib/message/message.component.ts`, and add `.changeset/message-parity.md` (`minor`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/message projects/medra/ui/src/lib/inline-message && npm run build:ui` passes (green)
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/message projects/medra/ui/src/lib/inline-message && npm run build:ui` exit 0

## Phase 4: FBK-016 Docs page

- [x] T005 [FBK-016] after T002, T004 Add `projects/site/src/app/pages/docs/components/message.page.ts` with `EXAMPLES` and the nine sections, demos in `projects/site/src/app/pages/docs/components/demos/message-*.demo.{ts,html}`, prose in `projects/site/src/content/docs/message-*.txt`, the `message` entry in `projects/site/tools/generate-api-docs.mts` and `projects/site/src/app/nav/site-nav.ts`, and remove the Message sections from `projects/site/src/app/pages/docs/components/message-toast.page.ts` — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/message-docs.spec.ts` passes (green)
  - evidence green 2026-12-01: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/message-docs.spec.ts` exit 0

## Phase 5: Baseline page count

- [x] T006 after T005 Update the page count in `tests/docs-site/component-pages.test.ts` from 85 to 86, since the new Message page adds one component page — verify: `npx jest tests/docs-site/component-pages.test.ts` passes (green)
  - evidence green 2026-12-01: `npx jest tests/docs-site/component-pages.test.ts` exit 0

## Phase 6: Review fixes (r1)

- [x] T007 [TEST] [FBK-016] after T006 Write `e2e/site/message-docs-icons.spec.ts` for FBK-016.S1: no Message demo shows the missing-icon placeholder (`med-message svg rect[stroke-dasharray]`) and the page logs no `[med-icon]` warning — verify: `npx playwright test --reporter=list --project=site e2e/site/message-docs-icons.spec.ts` tests fail (red)
  - evidence red 2026-12-01: `npx playwright test --reporter=list --project=site e2e/site/message-docs-icons.spec.ts` exit 1 — "Call log: | - Expect 'toHaveCount' locator('med-message svg rect[stroke-dasharray]') with timeout 5000ms | - waiting for locator('med-message svg rect[stroke-dasharray]')"
- [x] T008 [FBK-016] after T007 Register the solid `chatBubbleLeftEllipsis`, `megaphone` and `receiptPercent` icons in `projects/site/src/app/app.config.ts`, and note the two severity icons in `.changeset/message-parity.md` and `projects/site/src/content/docs/message-severity.txt` — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/message-docs.spec.ts e2e/site/message-docs-icons.spec.ts` passes (green)
  - evidence green 2026-12-01: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/message-docs.spec.ts e2e/site/message-docs-icons.spec.ts` exit 0
