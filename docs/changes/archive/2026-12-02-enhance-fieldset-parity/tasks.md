# Tasks: enhance-fieldset-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [CNT-004] Write Jest tests for CNT-004.S1–S7 in the new `projects/medra/ui/src/lib/fieldset/fieldset-legend.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/fieldset/fieldset-legend.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx jest projects/medra/ui/src/lib/fieldset/fieldset-legend.spec.ts` exit 1 — "100 |     const labelId = fieldset.getAttribute('aria-labelledby')!; | > 101 |     expect(labelId).toBeTruthy(); | |                     ^"
- [x] T002 [TEST] [CNT-105] Write `e2e/site/fieldset-docs.spec.ts` for CNT-105.S1: the seven section ids in "On this page", each with prose, demo and code block; Basic is a group named by its legend with no toggle button; Toggleable collapses and expands from the legend; Controlled opens and closes from outside buttons; Indicator shows plus while collapsed and minus while expanded; Template has a rich legend naming the group; Disabled disables every field at once; Accessibility has a group named by its legend alone and a region named by the legend — verify: `npx playwright test --reporter=list --project=site e2e/site/fieldset-docs.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx playwright test --reporter=list --project=site e2e/site/fieldset-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"

## Phase 2: CNT-004 Group name, region, toggle icon and classes

- [x] T003 [CNT-004] after T001 Add the legend label and `aria-labelledby`, the content region, the direct-children legend query, the `#toggleIcon` template with `FieldsetToggleIconContext`, `legendClass`, `contentClass` and the rewritten TSDoc in `projects/medra/ui/src/lib/fieldset/fieldset.component.ts`; add `.changeset/fieldset-parity.md` (`minor`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/fieldset && npm run build:ui` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/fieldset && npm run build:ui` exit 0

## Phase 3: CNT-105 Docs page

- [x] T004 [CNT-105] after T002, T003 Rewrite `projects/site/src/app/pages/docs/components/fieldset.page.ts` with `EXAMPLES` and the seven sections, demos in `projects/site/src/app/pages/docs/components/demos/fieldset-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/fieldset-*.txt`, replacing the old demos and prose — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/fieldset-docs.spec.ts` passes (green)
  - evidence green 2026-12-02: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/fieldset-docs.spec.ts` exit 0

## Phase 4: Verify review fixes

- [x] T005 [CNT-105] after T004 Make the "Disable form" button filled while pressed in `projects/site/src/app/pages/docs/components/demos/fieldset-disabled.demo.html`; add TSDoc to `toggleable`, `collapsed`, `collapseLabel` and the `#toggleIcon` query in `projects/medra/ui/src/lib/fieldset/fieldset.component.ts`; with the user's authorization, make `e2e/site/fieldset-docs.spec.ts` check that each section's `h2` is followed by its own prose, demo and code block — verify: `npx jest projects/medra/ui/src/lib/fieldset && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/fieldset-docs.spec.ts` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/fieldset && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/fieldset-docs.spec.ts` exit 0 [test-edited: e2e/site/fieldset-docs.spec.ts +5/-3 weakening (an assertion was removed or changed); reason "User authorized fixing review finding F-02 ('corrige tudo'): replaced the page-wide prose and code-block counts with a per-section check that each h2 is followed by its own prose, demo and code block; the rest of the test is unchanged"]
