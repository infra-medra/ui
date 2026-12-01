# Tasks: enhance-inline-message-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [FBK-003] Write Jest tests for FBK-003.S4–S7 in the new `projects/medra/ui/src/lib/inline-message/inline-message-icon-size.spec.ts`, with the plan's untagged cases — verify: `npx jest projects/medra/ui/src/lib/inline-message` tests fail (red)
  - evidence red 2026-12-01: `npx jest projects/medra/ui/src/lib/inline-message` exit 1 — "2. If 'med-inline-message' is a Web Component then add 'CUSTOM_ELEMENTS_SCHEMA' to the '@Component.schemas' of this component to suppress this message. | 3. To allow any property add 'NO_ERRORS_SCHEMA' to the '@Component.schemas' of this component. | at reportUnknownPropertyError (node_modules/@angu"
- [x] T002 [TEST] [FBK-017] Write `e2e/site/inline-message-docs.spec.ts` for FBK-017.S1: the six section ids in "On this page", each with prose, demo and code block; Severity shows six severities; Icon shows a custom icon and an icon template; Sizes shows three text sizes; Form shows a long error that wraps under its field; Accessibility shows polite status regions; no demo shows the missing-icon placeholder or logs a `[med-icon]` warning — verify: `npx playwright test --reporter=list --project=site e2e/site/inline-message-docs.spec.ts` tests fail (red)
  - evidence red 2026-12-01: `npx playwright test --reporter=list --project=site e2e/site/inline-message-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"

## Phase 2: FBK-003 Icon, sizes and wrapping

- [x] T003 [FBK-003] after T001 Add `icon`, `size` and the `#icon` template slot, the size map and the wrapping layout, and rewrite the class TSDoc in `projects/medra/ui/src/lib/inline-message/inline-message.component.ts`, and add `.changeset/inline-message-parity.md` (`minor`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/inline-message && npm run build:ui` passes (green)
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/inline-message && npm run build:ui` exit 0

## Phase 3: FBK-017 Docs page

- [x] T004 [FBK-017] after T002, T003 Register the `mini` `chatBubbleLeftEllipsis` and `megaphone` icons in `projects/site/src/app/app.config.ts`, rewrite `projects/site/src/app/pages/docs/components/inline-message.page.ts` with `EXAMPLES` and the six sections, demos in `projects/site/src/app/pages/docs/components/demos/inline-message-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/inline-message-*.txt`, removing the old `inline-message-severities` demo and prose — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/inline-message-docs.spec.ts` passes (green)
  - evidence green 2026-12-01: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/inline-message-docs.spec.ts` exit 0

## Phase 4: Review fixes (r1)

- [x] T005 [FBK-003] after T004 Remove the `truncate` through `class` advice, which does not truncate, from the class TSDoc in `projects/medra/ui/src/lib/inline-message/inline-message.component.ts`, `.changeset/inline-message-parity.md` and `projects/site/src/content/docs/inline-message-form.txt` — verify: `npx jest projects/medra/ui/src/lib/inline-message && npm run build:site` passes (green)
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/inline-message && npm run build:site` exit 0
