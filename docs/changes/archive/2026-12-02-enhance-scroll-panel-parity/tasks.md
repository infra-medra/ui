# Tasks: enhance-scroll-panel-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [DAT-023] Write Jest tests for DAT-023.S1–S5 in the new `projects/medra/ui/src/lib/scroll-panel/scroll-panel-parity.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/scroll-panel/scroll-panel-parity.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx jest projects/medra/ui/src/lib/scroll-panel/scroll-panel-parity.spec.ts` exit 1 — "68 |     fixture.componentRef.setInput('ariaLabelledBy', 'notes-title'); | 69 |     fixture.detectChanges(); | > 70 |     expect(host.getAttribute('aria-labelledby')).toBe('notes-title');"
- [x] T002 [TEST] [DAT-094] Write `e2e/site/scroll-panel-docs.spec.ts` for DAT-094.S1: the six section ids in "On this page", each with prose, demo and code block, and each demo's behavior as the scenario lists it — verify: `npx playwright test --reporter=list --project=site e2e/site/scroll-panel-docs.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx playwright test --reporter=list --project=site e2e/site/scroll-panel-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"

## Phase 2: DAT-023 Name, step and scrollbar properties

- [x] T003 [DAT-023] after T001 Add `ariaLabelledBy`, `step` with the key handler, the scrollbar custom properties, the focus ring and the rewritten TSDoc in `projects/medra/ui/src/lib/scroll-panel/scroll-panel.component.ts`; add `.changeset/scroll-panel-parity.md` (`minor`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/scroll-panel && npm run build:ui` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/scroll-panel && npm run build:ui` exit 0

## Phase 3: DAT-094 Docs page

- [x] T004 [DAT-094] after T002, T003 Rewrite `projects/site/src/app/pages/docs/components/scroll-panel.page.ts` with `EXAMPLES` and the six sections, demos in `projects/site/src/app/pages/docs/components/demos/scroll-panel-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/scroll-panel-*.txt`, replacing the old demos and prose — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/scroll-panel-docs.spec.ts` passes (green)
  - evidence green 2026-12-02: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/scroll-panel-docs.spec.ts` exit 0

## Phase 4: Verify review fixes

- [x] T005 [TEST] [DAT-023] Write the plan's review cases in the new `projects/medra/ui/src/lib/scroll-panel/scroll-panel-review.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/scroll-panel/scroll-panel-review.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx jest projects/medra/ui/src/lib/scroll-panel/scroll-panel-review.spec.ts` exit 1 — "67 |       const { el } = setup(); | 68 |       const event = press(el, 'ArrowDown', { [modifier]: true }); | > 69 |       expect(event.defaultPrevented).toBe(false);"
- [x] T006 [DAT-023] after T005, T004 Skip default-prevented and modified keys and sanitize `step` in `projects/medra/ui/src/lib/scroll-panel/scroll-panel.component.ts`; correct the thumb override guidance in its TSDoc, `.changeset/scroll-panel-parity.md` and `projects/site/src/content/docs/scroll-panel-custom.txt`; add the focus ring regression guard in the new `e2e/site/scroll-panel-focus.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/scroll-panel && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/scroll-panel-focus.spec.ts e2e/site/scroll-panel-docs.spec.ts` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/scroll-panel && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/scroll-panel-focus.spec.ts e2e/site/scroll-panel-docs.spec.ts` exit 0
