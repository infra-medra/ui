# Tasks: add-accordion-toggleicon-template

- [x] T001 [TEST] [CNT-099] Add unit test `[CNT-099.S1]` for `#toggleicon` template in `projects/medra/ui/src/lib/accordion/accordion.component.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/accordion/accordion.component.spec.ts`
  - evidence red 2026-11-26: `npx jest projects/medra/ui/src/lib/accordion/accordion.component.spec.ts` exit 1 — "✓ clicking the expanded header again collapses it (single mode) (45 ms) | ✓ single mode: expanding a different panel collapses the previously open one (44 ms) | ✓ multiple mode: expanding a panel does not collapse others (56 ms)"
- [x] T002 [after T001] Implement `toggleIconTemplate` and `AccordionToggleIconContext` in `projects/medra/ui/src/lib/accordion/accordion-tab.component.ts` — verify: `npx jest projects/medra/ui/src/lib/accordion/accordion.component.spec.ts`
  - evidence green 2026-11-26: `npx jest projects/medra/ui/src/lib/accordion/accordion.component.spec.ts` exit 0
- [x] T003 [after T002] Update `Indicator` demo (`projects/site/src/app/pages/docs/components/demos/accordion-events.demo.html`), `e2e/site/accordion-docs.spec.ts`, and `.changeset/accordion-toggleicon-template.md` — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/accordion-docs.spec.ts`
  - evidence green 2026-11-26: `npx playwright test --reporter=list --project=site e2e/site/accordion-docs.spec.ts` exit 0
