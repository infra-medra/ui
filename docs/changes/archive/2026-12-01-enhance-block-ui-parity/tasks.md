# Tasks: enhance-block-ui-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [OVL-022] Write Jest tests for OVL-022.S1–S6 in the new `projects/medra/ui/src/lib/block-ui/block-ui-parity.spec.ts`, with the plan's untagged cases — verify: `npx jest projects/medra/ui/src/lib/block-ui` tests fail (red)
  - evidence red 2026-12-01: `npx jest projects/medra/ui/src/lib/block-ui` exit 1 — "2. If 'med-block-ui' is a Web Component then add 'CUSTOM_ELEMENTS_SCHEMA' to the '@Component.schemas' of this component to suppress this message. | 3. To allow any property add 'NO_ERRORS_SCHEMA' to the '@Component.schemas' of this component. | at reportUnknownPropertyError (node_modules/@angular/co"
- [x] T002 [TEST] [OVL-036] Write `e2e/site/block-ui-docs.spec.ts` for OVL-036.S1: the five section ids in "On this page", each with prose, demo and code block; Basic blocks and unblocks its panel; Target blocks an external card that can no longer be focused; Full Screen covers the page and unblocks itself; Template shows custom mask content; Accessibility shows a busy region with a labelled mask — verify: `npx playwright test --reporter=list --project=site e2e/site/block-ui-docs.spec.ts` tests fail (red)
  - evidence red 2026-12-01: `npx playwright test --reporter=list --project=site e2e/site/block-ui-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"

## Phase 2: OVL-022 Full screen, inert target, busy state and mask class

- [x] T003 [OVL-022] after T001 Add `fullScreen` and `maskClass`, `aria-busy` on the wrapper, `inert` and `aria-busy` on the target with their restore, the full-screen overlay through `OverlayService.openGlobalTemplate()`, and the rewritten TSDoc in `projects/medra/ui/src/lib/block-ui/block-ui.component.ts`, and add `.changeset/block-ui-parity.md` (`minor`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/block-ui projects/medra/ui/src/lib/data-table && npm run build:ui` passes (green)
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/block-ui projects/medra/ui/src/lib/data-table && npm run build:ui` exit 0

## Phase 3: OVL-036 Docs page

- [x] T004 [OVL-036] after T002, T003 Rewrite `projects/site/src/app/pages/docs/components/block-ui.page.ts` with `EXAMPLES` and the five sections, demos in `projects/site/src/app/pages/docs/components/demos/block-ui-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/block-ui-*.txt`, replacing the old demos and prose — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/block-ui-docs.spec.ts` passes (green)
  - evidence green 2026-12-01: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/block-ui-docs.spec.ts` exit 0

## Phase 4: OVL-022 Verify review r1 fixes

- [x] T005 [TEST] [OVL-022] Write untagged Jest cases for the review r1 findings in the new `projects/medra/ui/src/lib/block-ui/block-ui-review.spec.ts` (the full-screen panel is tabbable; two overlapping full-screen blocks keep `body` busy and focus in the open mask until the last unblocks, then restore the `body`'s earlier `aria-busy`; an inline `position: static` target becomes `relative` and gets `static` back; changing `maskClass` while full screen updates the backdrop), and the new `e2e/site/block-ui-focus.spec.ts` (Tab and Shift+Tab stay in the full-screen mask) — verify: `npx jest projects/medra/ui/src/lib/block-ui/block-ui-review.spec.ts && npx playwright test --reporter=list --project=site e2e/site/block-ui-focus.spec.ts` tests fail (red)
  - evidence red 2026-12-01: `npx jest projects/medra/ui/src/lib/block-ui/block-ui-review.spec.ts && npx playwright test --reporter=list --project=site e2e/site/block-ui-focus.spec.ts` exit 1 — "69 |     fixture.componentInstance.first.set(true); | 70 |     await render(fixture); | > 71 |     expect(panel('First')!.getAttribute('tabindex')).toBe('0');"
- [x] T006 [OVL-022] after T005 In `projects/medra/ui/src/lib/block-ui/block-ui.component.ts`, make the full-screen panel `tabindex="0"`, share the `body`'s `aria-busy` and focus across open full-screen blocks through a per-document registry, treat a computed `static` position as unpositioned, open and close the full-screen mask from `afterRenderEffect` so it never runs during server rendering, and update the backdrop classes when `maskClass` changes; reword `.changeset/block-ui-parity.md` and the TSDoc to match — verify: `npx jest projects/medra/ui/src/lib/block-ui && npm run build:ui && npx playwright test --reporter=list --project=site e2e/site/block-ui-focus.spec.ts e2e/site/block-ui-docs.spec.ts` passes (green)
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/block-ui && npm run build:ui && npx playwright test --reporter=list --project=site e2e/site/block-ui-focus.spec.ts e2e/site/block-ui-docs.spec.ts` exit 0

## Phase 5: OVL-022 Verify review r2 fix

- [x] T007 [TEST] [OVL-022] Write an untagged Jest case in the new `projects/medra/ui/src/lib/block-ui/block-ui-focus-order.spec.ts`: two full-screen blocks open in turn from a focused trigger, close in the order they opened, and focus returns to the trigger — verify: `npx jest projects/medra/ui/src/lib/block-ui/block-ui-focus-order.spec.ts` tests fail (red)
  - evidence red 2026-12-01: `npx jest projects/medra/ui/src/lib/block-ui/block-ui-focus-order.spec.ts` exit 1 — "+ <body> | +   <div | +     id='root0'"
- [x] T008 [OVL-022] after T007 In `projects/medra/ui/src/lib/block-ui/block-ui.component.ts`, open the full-screen mask with `restoreFocus: false` and restore focus from the component: a block closing under a newer one hands its saved element to the block opened after it, and the last block to close focuses its saved element — verify: `npx jest projects/medra/ui/src/lib/block-ui && npm run build:ui && npx playwright test --reporter=list --project=site e2e/site/block-ui-focus.spec.ts e2e/site/block-ui-docs.spec.ts` passes (green)
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/block-ui && npm run build:ui && npx playwright test --reporter=list --project=site e2e/site/block-ui-focus.spec.ts e2e/site/block-ui-docs.spec.ts` exit 0
