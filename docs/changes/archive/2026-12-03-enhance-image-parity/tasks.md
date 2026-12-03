# Tasks: enhance-image-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [CNT-019] Write Jest tests for CNT-019.S1–S5 in the new `projects/medra/ui/src/lib/image/image-display.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/image/image-display.spec.ts` tests fail (red)
  - evidence red 2026-12-03: `npx jest projects/medra/ui/src/lib/image/image-display.spec.ts` exit 1 — "116 |     expect(root.classList).toContain('w-64'); | 117 |     expect(root.classList).not.toContain('rounded-lg'); | > 118 |     expect(image.classList).not.toContain('w-64');"
- [x] T002 [TEST] [CNT-020] Write Jest tests for CNT-020.S1–S9 in the new `projects/medra/ui/src/lib/image/image-preview.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/image/image-preview.spec.ts` tests fail (red)
  - evidence red 2026-12-03: `npx jest projects/medra/ui/src/lib/image/image-preview.spec.ts` exit 1 — "162 |   it('CNT-020.S5: the preview button is named by previewLabel and alt and shows a focus ring', () => { | 163 |     const fixture = render(PreviewHostComponent); | > 164 |     expect(trigger(fixture, 0).getAttribute('aria-label')).toBe("
- [x] T003 [TEST] [CNT-110] Write `e2e/site/image-docs.spec.ts` for CNT-110.S1: the seven section ids in "On this page", each with prose, demo and code block, and each demo's behavior as the scenario lists it — verify: `npx playwright test --reporter=list --project=site e2e/site/image-docs.spec.ts` tests fail (red)
  - evidence red 2026-12-03: `npx playwright test --reporter=list --project=site e2e/site/image-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"

## Phase 2: CNT-019 Classes, loading and image template

- [x] T004 [CNT-019] after T001 Move `class` to the host, add `imageClass`, `imageStyle`, `loading` and the `#image` template in `projects/medra/ui/src/lib/image/image.component.ts`; move the showcase's `med-image` classes to `imageClass` in `projects/showcase/src/app/app.html` — verify: `npx jest projects/medra/ui/src/lib/image/image-display.spec.ts projects/medra/ui/src/lib/image/image.component.spec.ts` passes (green)
  - evidence green 2026-12-03: `npx jest projects/medra/ui/src/lib/image/image-display.spec.ts projects/medra/ui/src/lib/image/image.component.spec.ts` exit 0

## Phase 3: CNT-020 Preview name, focus, source, labels and templates

- [x] T005 [CNT-020] after T002, T004 Compose the preview button name, add its focus ring and focus-visible indicator, `#indicator`, the preview source inputs, the six labels, `#preview` and the icon templates, and initial focus on close in `projects/medra/ui/src/lib/image/image.component.ts` and `image-preview.component.ts`; rewrite both TSDocs; add `.changeset/image-parity.md` (`minor`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/image && npm run build:ui` passes (green)
  - evidence green 2026-12-03: `npx jest projects/medra/ui/src/lib/image && npm run build:ui` exit 0

## Phase 4: CNT-110 Docs page

- [x] T006 [CNT-110] after T003, T005 Rewrite `projects/site/src/app/pages/docs/components/image.page.ts` with `EXAMPLES` and the seven sections, demos in `projects/site/src/app/pages/docs/components/demos/image-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/image-*.txt`, replacing the old demos and prose — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/image-docs.spec.ts` passes (green)
  - evidence green 2026-12-03: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/image-docs.spec.ts` exit 0

## Phase 5: Review round 1 fixes

- [x] T007 [TEST] [CNT-019] Write a Jest test for CNT-019.S6 in the new `projects/medra/ui/src/lib/image/image-review.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/image/image-review.spec.ts` tests fail (red)
  - evidence red 2026-12-03: `npx jest projects/medra/ui/src/lib/image/image-review.spec.ts` exit 1 — "26 |     expect(preview.classList).toContain('rounded-lg'); | 27 |     expect(preview.querySelector('button')!.classList).toContain('rounded-[inherit]'); | > 28 |     expect(preview.querySelector('img')!.classList).toContain('rounded-[inherit]');"
- [x] T008 [CNT-019] after T007 Add `rounded-[inherit]` to the `<img>` and the fallback panel in `projects/medra/ui/src/lib/image/image.component.ts` and update its TSDoc; move `rounded-lg` from `imageClass` to `class` in the image demos and `projects/showcase/src/app/app.html`; update the changeset's migration note; in the Accessibility demo drop `previewDialogLabel`, add `closeLabel="Close preview"` and update its prose — verify: `npx jest projects/medra/ui/src/lib/image && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/image-docs.spec.ts` passes (green)
  - evidence green 2026-12-03: `npx jest projects/medra/ui/src/lib/image && npm run build:ui && npm run build:site && npx playwright test --reporter=list --project=site e2e/site/image-docs.spec.ts` exit 0
