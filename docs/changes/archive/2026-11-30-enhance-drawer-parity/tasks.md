# Tasks: enhance-drawer-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [OVL-013, OVL-023, OVL-024, OVL-025] Write Jest tests for OVL-013.S4, OVL-023.S1, OVL-023.S2, OVL-024.S1 and OVL-025.S1 in `projects/medra/ui/src/lib/drawer/drawer.component.spec.ts`, tag the existing tests for OVL-013.S1, OVL-013.S2 and OVL-013.S3, and add its untagged cases (non-modal non-dismissible outside click; non-dismissible close button; headless `$implicit` close; default backdrop without `maskClass`) — verify: `npx jest projects/medra/ui/src/lib/drawer` tests fail (red)
  - evidence red 2026-11-30: `npx jest projects/medra/ui/src/lib/drawer` exit 1 — "at fireAnEvent (/home/tcava/src/medraui/node_modules/jest-environment-jsdom/node_modules/jsdom/lib/jsdom/living/helpers/events.js:18:36) | at HTMLButtonElementImpl.click (/home/tcava/src/medraui/node_modules/jest-environment-jsdom/node_modules/jsdom/lib/jsdom/living/nodes/HTMLElement-impl.js:85:5) |"
- [x] T002 [TEST] [OVL-026] Write `e2e/site/drawer-docs.spec.ts` for OVL-026.S1: the nine section ids in "On this page", each with prose, demo and code block; Position opens at each edge; Full Screen covers the viewport; Responsive is narrower than a wide viewport; Non-modal has no backdrop; Template shows the custom header, footer and close icon; Headless closes from its own button; Behavior's non-dismissible drawer stays open on a backdrop click — verify: `npx playwright test --reporter=list --project=site e2e/site/drawer-docs.spec.ts` tests fail (red)
  - evidence red 2026-11-30: `npx playwright test --reporter=list --project=site e2e/site/drawer-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"

## Phase 2: OVL-013 Dismissible

- [x] T003 [OVL-013] after T001 Add `dismissible` and pass it as `closeOnBackdropClick` and `closeOnOutsideClick` in `projects/medra/ui/src/lib/drawer/drawer.component.ts` — verify: `npx jest projects/medra/ui/src/lib/drawer -t 'OVL-013'` passes (green)
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/drawer -t 'OVL-013'` exit 0

## Phase 3: OVL-023 Close icon and headless close

- [x] T004 [OVL-023] after T003 Add the `#closeIcon` template, the `#headless` context and `DrawerHeadlessContext` in `projects/medra/ui/src/lib/drawer/drawer.component.ts` — verify: `npx jest projects/medra/ui/src/lib/drawer -t 'OVL-023'` passes (green)
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/drawer -t 'OVL-023'` exit 0

## Phase 4: OVL-024 and OVL-025 Mask class and label

- [x] T005 [OVL-024, OVL-025] after T004 Move `DEFAULT_BACKDROP_CLASS` to the internal `projects/medra/ui/src/lib/overlay/overlay-defaults.ts` (D-04), add `maskClass` and `ariaLabel` with TSDoc in `projects/medra/ui/src/lib/drawer/drawer.component.ts`, and add `.changeset/drawer-parity.md` (`minor`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/drawer` all T001 tests pass (green) and `npm run build:ui` succeeds
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/drawer && npm run build:ui` exit 0

## Phase 5: OVL-026 Docs page

- [x] T006 [OVL-026] after T002, T005 Rebuild `projects/site/src/app/pages/docs/components/drawer.page.ts` with `EXAMPLES` and the nine sections, demos in `projects/site/src/app/pages/docs/components/demos/drawer-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/drawer-*.txt`, replacing the old modal, templates and behavior demos and prose — verify: `npm run build:site` succeeds and T002 tests pass (green)
  - evidence green 2026-11-30: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/drawer-docs.spec.ts` exit 0

## Phase 6: OVL-026 Review fix

- [x] T007 [OVL-026] after T006 Click the backdrop outside the right-hand checkout panel in the Behavior check of `e2e/site/drawer-docs.spec.ts`, so the test fails if `dismissible` is ignored — verify: `npx playwright test --reporter=list --project=site e2e/site/drawer-docs.spec.ts` passes (green)
  - evidence green 2026-11-30: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/drawer-docs.spec.ts` exit 0 [test-edited: e2e/site/drawer-docs.spec.ts +1/-1 other (1 line(s) of the red version were removed or edited); reason "User authorized (review r1 F-01) clicking the backdrop left of the right-hand checkout panel so the Behavior check exercises dismissible."]
