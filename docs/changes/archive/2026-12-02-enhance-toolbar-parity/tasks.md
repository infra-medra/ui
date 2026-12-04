# Tasks: enhance-toolbar-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [BTN-013] Write Jest tests for BTN-013.S1–S4 in the new `projects/medra/ui/src/lib/toolbar/toolbar-layout.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/toolbar/toolbar-layout.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx jest projects/medra/ui/src/lib/toolbar/toolbar-layout.spec.ts` exit 1 — "Received array:  [<div class='flex flex-1 flex-wrap items-center gap-2'><span medtoolbarstart=''>Only start</span></div>, <div class='flex flex-wrap items-center justify-center gap-2' />, <div class='flex flex-1 flex-wrap items-center justify-end ... | 100 |     const fixture = render(StartOnlyHostC"
- [x] T002 [TEST] [BTN-014] Write Jest tests for BTN-014.S1–S4 in the new `projects/medra/ui/src/lib/toolbar/toolbar-semantics.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/toolbar/toolbar-semantics.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx jest projects/medra/ui/src/lib/toolbar/toolbar-semantics.spec.ts` exit 1 — "49 |     fixture.componentRef.setInput('ariaLabelledBy', 'toolbar-title'); | 50 |     fixture.detectChanges(); | > 51 |     expect(toolbar(fixture).getAttribute('aria-labelledby')).toBe('toolbar-title');"
- [x] T003 [TEST] [BTN-016] Write `e2e/site/toolbar-docs.spec.ts` for BTN-016.S1: the three section ids in "On this page", each with prose, demo and code block; Basic has icon buttons at the start, a search field at the toolbar's centre and Cancel and Save at the end, and reports the clicked action; Custom has two regions and a 24px start gap; Accessibility shows a toolbar named by a visible heading whose items are reached with Tab and not with ArrowRight — verify: `npx playwright test --reporter=list --project=site e2e/site/toolbar-docs.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx playwright test --reporter=list --project=site e2e/site/toolbar-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"

## Phase 2: BTN-013 Regions and region classes

- [x] T004 [BTN-013] after T001 Add the conditional centre region and `startClass`, `centerClass` and `endClass` in `projects/medra/ui/src/lib/toolbar/toolbar.component.ts`; add `.changeset/toolbar-parity.md` (`minor`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/toolbar && npm run build:ui` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/toolbar && npm run build:ui` exit 0

## Phase 3: BTN-014 Name

- [x] T005 [BTN-014] after T002, T004 Add `ariaLabelledBy` and the rewritten TSDoc in `projects/medra/ui/src/lib/toolbar/toolbar.component.ts` — verify: `npx jest projects/medra/ui/src/lib/toolbar && npm run build:ui` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/toolbar && npm run build:ui` exit 0

## Phase 4: BTN-016 Docs page

- [x] T006 [BTN-016] after T003, T005 Rewrite `projects/site/src/app/pages/docs/components/toolbar.page.ts` with `EXAMPLES` and the three sections, demos in `projects/site/src/app/pages/docs/components/demos/toolbar-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/toolbar-*.txt`, replacing the old demo and prose — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/toolbar-docs.spec.ts` passes (green)
  - evidence green 2026-12-02: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/toolbar-docs.spec.ts` exit 0

## Phase 5: Verify review fixes

- [x] T007 [TEST] [BTN-014] Write the plan's review case in the new `projects/medra/ui/src/lib/toolbar/toolbar-review.spec.ts`: an empty `ariaLabelledBy` renders no `aria-labelledby` and keeps the `ariaLabel` — verify: `npx jest projects/medra/ui/src/lib/toolbar/toolbar-review.spec.ts` tests fail (red)
  - evidence red 2026-12-02: `npx jest projects/medra/ui/src/lib/toolbar/toolbar-review.spec.ts` exit 1 — "9 |     fixture.detectChanges(); | 10 |     const toolbar = (fixture.nativeElement as HTMLElement).querySelector('[role='toolbar']')!; | > 11 |     expect(toolbar.hasAttribute('aria-labelledby')).toBe(false);"
- [x] T008 [BTN-014] after T007, T006 Bind `ariaLabelledBy() || null` in `projects/medra/ui/src/lib/toolbar/toolbar.component.ts`; document the required `medToolbarCenter` import in `projects/medra/ui/src/lib/toolbar/toolbar.directives.ts` and `.changeset/toolbar-parity.md`; fix the Custom, Accessibility and Basic demos in `projects/site/src/app/pages/docs/components/demos/toolbar-*.demo.html` and `projects/site/src/content/docs/toolbar-custom.txt` — verify: `npx jest projects/medra/ui/src/lib/toolbar && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/toolbar-docs.spec.ts` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/toolbar && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/toolbar-docs.spec.ts` exit 0
- [x] T009 [BTN-016] after T008 Give the pressed buttons in `projects/site/src/app/pages/docs/components/demos/toolbar-accessibility.demo.html` `severity="contrast"` with `variant="filled"`, and rewrap the TSDoc in `projects/medra/ui/src/lib/toolbar/toolbar.component.ts` to 100 columns — verify: `npx jest projects/medra/ui/src/lib/toolbar && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/toolbar-docs.spec.ts` passes (green)
  - evidence green 2026-12-02: `npx jest projects/medra/ui/src/lib/toolbar && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/toolbar-docs.spec.ts` exit 0
