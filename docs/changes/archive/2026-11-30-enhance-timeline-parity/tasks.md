# Tasks: enhance-timeline-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [DAT-019, DAT-083, DAT-084, DAT-085] Write Jest tests for DAT-019.S1, DAT-083.S1, DAT-083.S2, DAT-084.S1, DAT-084.S2, DAT-084.S3, DAT-084.S4 and DAT-085.S1 in `projects/medra/ui/src/lib/timeline/timeline.component.spec.ts`, update the existing `ul` selector to `ol` as the plan's Test Strategy describes, and add its untagged cases (`top`/`bottom` in vertical; `left`/`right`/`bottom` in horizontal; no horizontal `text-right`; alternate with an opposite template; left with an opposite template; alternate text alignment per row; `ariaLabel` cleared; `class` merge; single-event context; no trailing connector with alternate) — verify: `npx jest projects/medra/ui/src/lib/timeline` tests fail (red)
  - evidence red 2026-11-30: `npx jest projects/medra/ui/src/lib/timeline` exit 1 — "> 147 |       expect(ol.className).toContain('flex-row'); | |                 ^ | 148 |     });"
- [x] T002 [TEST] [DAT-086] Write `e2e/site/timeline-docs.spec.ts` for DAT-086.S1: six sections reachable from "On this page" with prose, demo and code block; Basic renders an ordered list of events; Alignment renders left, right and alternate timelines with the alternate markers centered between the halves; Opposite renders its timestamps; Horizontal renders a horizontal timeline; Custom renders icon markers and numbered steps; Accessibility's list is named by its heading; no console or hydration error — verify: `npx playwright test --reporter=list --project=site e2e/site/timeline-docs.spec.ts` tests fail (red)
  - evidence red 2026-11-30: `npx playwright test --reporter=list --project=site e2e/site/timeline-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"

## Phase 2: DAT-083 DAT-019 Ordered list and naming

- [x] T003 [DAT-083, DAT-019] after T001 Switch the list to `<ol>`, add the `ariaLabel` and `ariaLabelledBy` inputs and the `data-timeline-*` column hooks in `projects/medra/ui/src/lib/timeline/timeline.component.ts` — verify: `npx jest projects/medra/ui/src/lib/timeline -t 'DAT-083|DAT-019'` passes (green)
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/timeline -t 'DAT-083|DAT-019'` exit 0

## Phase 3: DAT-084 Alignment

- [x] T004 [DAT-084] after T003 Add the alternate opposite column, the per-layout reversal helper and the vertical text alignment in `projects/medra/ui/src/lib/timeline/timeline.component.ts` — verify: `npx jest projects/medra/ui/src/lib/timeline -t 'DAT-084'` passes (green)
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/timeline -t 'DAT-084'` exit 0

## Phase 4: DAT-085 Template context

- [x] T005 [DAT-085, DAT-084, DAT-083] after T004 Add `TimelineTemplateContext<T>` and pass `index`, `first` and `last` to all three templates, rewrite the TSDoc in `projects/medra/ui/src/lib/timeline/timeline.component.ts`, and add `.changeset/timeline-parity.md` (`minor`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/timeline` all T001 tests pass (green) and `npm run build:ui` succeeds
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/timeline && npm run build:ui` exit 0

## Phase 5: DAT-086 Timeline documentation page

- [x] T006 [DAT-086] after T002, T005 Rebuild `projects/site/src/app/pages/docs/components/timeline.page.ts` to the `EXAMPLES` pattern with Basic, Alignment, Opposite, Horizontal, Custom and Accessibility sections, demos in `projects/site/src/app/pages/docs/components/demos/timeline-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/timeline-*.txt` — verify: `npm run build:site` succeeds and T002 tests pass (green)
  - evidence green 2026-11-30: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/timeline-docs.spec.ts` exit 0

## Phase 6: Verify review follow-ups

- [x] T007 [DAT-019, DAT-086] after T006 Address verify review r1 findings: render no `<ol>` for an empty `value` in `projects/medra/ui/src/lib/timeline/timeline.component.ts` and assert it in the empty-value test of `projects/medra/ui/src/lib/timeline/timeline.component.spec.ts` (F-01); check that all three horizontal timelines lay their events on one row in `e2e/site/timeline-docs.spec.ts` (F-02) — verify: `npx jest projects/medra/ui/src/lib/timeline && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/timeline-docs.spec.ts` passes (green)
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/timeline && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/timeline-docs.spec.ts` exit 0 [test-edited: projects/medra/ui/src/lib/timeline/timeline.component.spec.ts +1/-0 additive; reason "User authorized verify review r1 fixes: the empty-value test also asserts no <ol> renders (F-01), and the E2E checks all three horizontal timelines (F-02)"] [test-edited: e2e/site/timeline-docs.spec.ts +9/-6 weakening (an assertion was removed or changed); reason "User authorized verify review r1 fixes: the empty-value test also asserts no <ol> renders (F-01), and the E2E checks all three horizontal timelines (F-02)"]
