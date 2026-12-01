# Tasks: enhance-tooltip-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [OVL-016, OVL-017] Write Jest tests for OVL-016.S1–S5 and OVL-017.S1–S5 in the new `projects/medra/ui/src/lib/tooltip/tooltip-parity.spec.ts`, with the plan's untagged cases (no `aria-describedby` left behind; closing on empty content; touch unaffected by `autoHide`; offset on the fallback position) — verify: `npx jest projects/medra/ui/src/lib/tooltip` tests fail (red)
  - evidence red 2026-12-01: `npx jest projects/medra/ui/src/lib/tooltip` exit 1 — "2. To allow any property add 'NO_ERRORS_SCHEMA' to the '@Component.schemas' of this component. | at reportUnknownPropertyError (node_modules/@angular/core/fesm2022/_debug_node-chunk.mjs:2850:13) | at handleUnknownPropertyError (node_modules/@angular/core/fesm2022/_debug_node-chunk.mjs:2844:3)"
- [x] T002 [TEST] [OVL-031] Write `e2e/site/tooltip-docs.spec.ts` for OVL-031.S1: the eight section ids in "On this page", each with prose, demo and code block; Basic shows a tooltip on each side; Template shows rich content; Custom shows a wider panel moved by its offset; Triggers shows a focus-only tooltip on focus and none when disabled; Timing shows a delayed tooltip and one that hides itself; Auto Hide stays open while the pointer is over it; Ellipsis shows only for truncated text; Accessibility keeps the trigger's own hint in `aria-describedby` and restores it after Escape — verify: `npx playwright test --reporter=list --project=site e2e/site/tooltip-docs.spec.ts` tests fail (red)
  - evidence red 2026-12-01: `npx playwright test --reporter=list --project=site e2e/site/tooltip-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"

## Phase 2: OVL-017 Description, class, offsets and live content

- [x] T003 [OVL-017] after T001 Replace the `aria-describedby` host binding with save-and-restore, add `tooltipClass` (merged in `TooltipPanelComponent`) and `tooltipOffsetX`/`tooltipOffsetY`, and update open panel content in `projects/medra/ui/src/lib/tooltip/{tooltip.directive.ts,tooltip-panel.component.ts}` — verify: `npx jest projects/medra/ui/src/lib/tooltip -t 'OVL-017'` passes (green)
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/tooltip -t 'OVL-017'` exit 0

## Phase 3: OVL-016 Auto hide and closing while open

- [x] T004 [OVL-016] after T003 Add `autoHide` with overlay element listeners and close an open tooltip when it becomes disabled or empty in `projects/medra/ui/src/lib/tooltip/tooltip.directive.ts` — verify: `npx jest projects/medra/ui/src/lib/tooltip -t 'OVL-016'` passes (green)
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/tooltip -t 'OVL-016'` exit 0

## Phase 4: TSDoc and changeset

- [x] T005 [OVL-016, OVL-017] after T004 Rewrite the `TooltipDirective` class TSDoc and document the new inputs, and add `.changeset/tooltip-parity.md` (`minor`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/tooltip && npm run build:ui` passes (green)
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/tooltip && npm run build:ui` exit 0

## Phase 5: OVL-031 Docs page

- [x] T006 [OVL-031] after T002, T005 Rebuild `projects/site/src/app/pages/docs/components/tooltip.page.ts` with `EXAMPLES` and the eight sections, demos in `projects/site/src/app/pages/docs/components/demos/tooltip-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/tooltip-*.txt`, replacing the old states and behavior demos and prose — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/tooltip-docs.spec.ts` passes (green)
  - evidence green 2026-12-01: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/tooltip-docs.spec.ts` exit 0

## Phase 6: Review fixes

- [x] T007 [OVL-016, OVL-017] after T006 Address verify review r1: on close remove only the tooltip id from the host's current `aria-describedby` (plan D-01); cancel a pending show and skip `show()` when the tooltip is disabled or empty; attach the `autoHide` panel listeners only to pointer-opened tooltips in `projects/medra/ui/src/lib/tooltip/tooltip.directive.ts`, with tests in the new `projects/medra/ui/src/lib/tooltip/tooltip-review.spec.ts`; reword the class-merge wording in `tooltip-panel.component.ts` and `projects/site/src/content/docs/tooltip-custom.txt` — verify: `npx jest projects/medra/ui/src/lib/tooltip && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/tooltip-docs.spec.ts` passes (green)
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/tooltip && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/tooltip-docs.spec.ts` exit 0
- [x] T008 [OVL-016] after T007 Address verify review r2: attach the `autoHide` panel listeners to every non-touch tooltip whose `tooltipEvent` is not `focus`, however it opened, in `projects/medra/ui/src/lib/tooltip/tooltip.directive.ts`, with a test in the new `projects/medra/ui/src/lib/tooltip/tooltip-focus-hover.spec.ts` that focuses the host, hovers it and moves onto the tooltip — verify: `npx jest projects/medra/ui/src/lib/tooltip && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/tooltip-docs.spec.ts` passes (green)
  - evidence green 2026-12-01: `npx jest projects/medra/ui/src/lib/tooltip && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/tooltip-docs.spec.ts` exit 0
