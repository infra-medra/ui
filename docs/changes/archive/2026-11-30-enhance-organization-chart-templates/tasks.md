# Tasks: enhance-organization-chart-templates

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [DAT-080, DAT-081, DAT-082] Write Jest tests for DAT-080.S1, DAT-080.S2, DAT-081.S1, DAT-081.S2, DAT-081.S3, DAT-081.S4, DAT-082.S1 and DAT-082.S2 in `projects/medra/ui/src/lib/organization-chart/organization-chart.component.spec.ts`, plus the untagged cases of the plan's Test Strategy (`#node` without selection; `toggle()` expanding again; a click in the `#collapseButton` area; ArrowDown with `#collapseButton`; templates in a wrapper element; Space on the toggle in checkbox mode) — verify: `npx jest projects/medra/ui/src/lib/organization-chart` tests fail (red)
  - evidence red 2026-11-30: `npx jest projects/medra/ui/src/lib/organization-chart` exit 1 — "> 958 |       boxWith(host, 'Chief Technology').click(); | |                                        ^ | 959 |       fixture.detectChanges();"
- [x] T002 [TEST] [DAT-079] Extend `e2e/site/organization-chart-docs.spec.ts` for DAT-079.S1 to eight sections, adding the Content checks (custom node content with name and title, the custom toggle icon collapsing a team, the treeitem named by its content) — verify: `npx playwright test --reporter=list --project=site e2e/site/organization-chart-docs.spec.ts` tests fail (red)
  - evidence red 2026-11-30: `npx playwright test --reporter=list --project=site e2e/site/organization-chart-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-content') with timeout 5000ms | - waiting for locator('h2#example-content')"

## Phase 2: DAT-080 DAT-081 DAT-082 Templates and toggle keys

- [x] T003 [DAT-080] after T001 Add the `#node` template with `OrgChartNodeTemplateContext` in `projects/medra/ui/src/lib/organization-chart/organization-chart.component.ts`, `projects/medra/ui/src/lib/organization-chart/org-chart-node.component.ts`, `projects/medra/ui/src/lib/organization-chart/organization-chart.tokens.ts` and `projects/medra/ui/src/lib/organization-chart/organization-chart.types.ts` — verify: `npx jest projects/medra/ui/src/lib/organization-chart -t 'DAT-080'` passes (green)
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/organization-chart -t 'DAT-080'` exit 0
- [x] T004 [DAT-081] after T003 Add the `#togglerIcon` and `#collapseButton` templates with their context types and the event-stopping toggle wrapper in the same files — verify: `npx jest projects/medra/ui/src/lib/organization-chart -t 'DAT-081'` passes (green)
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/organization-chart -t 'DAT-081'` exit 0
- [x] T005 [DAT-082] after T004 Add the `#checkboxIcon` template with `OrgChartCheckboxIconContext`, rewrite the TSDoc and add `.changeset/organization-chart-templates.md` (`minor`, `@medra.dev/ui`) in the same files — verify: `npx jest projects/medra/ui/src/lib/organization-chart` all T001 tests pass (green) and `npm run build:ui` succeeds
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/organization-chart && npm run build:ui` exit 0

## Phase 3: DAT-079 Documentation page

- [x] T006 [DAT-079] after T002, T005 Add the Content section to `projects/site/src/app/pages/docs/components/organization-chart.page.ts` with a demo in `projects/site/src/app/pages/docs/components/demos/organization-chart-content.demo.{ts,html}` and prose in `projects/site/src/content/docs/organization-chart-content.txt` — verify: `npm run build:site` succeeds and T002 tests pass (green)
  - evidence green 2026-11-30: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/organization-chart-docs.spec.ts` exit 0

## Phase 4: Verify review follow-ups

- [x] T007 [DAT-079, DAT-081] after T006 Address verify review r1 findings: in `projects/medra/ui/src/lib/organization-chart/organization-chart.component.spec.ts`, untagged tests for the toggle's cancelled Enter and Space defaults and for the toggle templates absent on a leaf with `collapsible` on (F-01, F-02); in `e2e/site/organization-chart-docs.spec.ts`, a Space and Enter keyboard step on a real toggle in the Collapsible section (F-01); align `docs/changes/enhance-organization-chart-templates/plan.md` and `projects/site/src/content/docs/organization-chart-content.txt` on how a `#collapseButton` sets `aria-expanded` (F-03) — verify: `npx jest projects/medra/ui/src/lib/organization-chart && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/organization-chart-docs.spec.ts` passes (green)
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/organization-chart && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/organization-chart-docs.spec.ts` exit 0 [test-edited: projects/medra/ui/src/lib/organization-chart/organization-chart.component.spec.ts +66/-0 additive; adds "OrganizationChartComponent (toggle follow-ups)", "the built-in toggle cancels the native default of Enter and Space keydown and of Space keyup", "with collapsible on, the toggle templates render on the parent and not on a leaf"; reason "User authorized additive tests and E2E keyboard steps for verify review r1 findings F-01 and F-02; no assertion removed"] [test-edited: e2e/site/organization-chart-docs.spec.ts +9/-0 additive; reason "User authorized additive tests and E2E keyboard steps for verify review r1 findings F-01 and F-02; no assertion removed"]
