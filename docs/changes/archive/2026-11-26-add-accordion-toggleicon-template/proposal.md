# Proposal: add-accordion-toggleicon-template

## Why

PrimeNG Accordion supports a `#toggleicon` template (`<ng-template #toggleicon let-active="active">`) to customize the expand/collapse indicator per tab beyond string icon names (`expandIcon` / `collapseIcon`). `AccordionTabComponent` in MedraUi does not yet support a custom `#toggleicon` template.

## What Changes

Add `<ng-template #toggleicon let-active="active">` support (`toggleIconTemplate` content child + `AccordionToggleIconContext` exported in `public-api.ts`), unit tests, TSDoc, changeset (`minor`), and update the `Indicator` (`example-indicator`) demo and `e2e/site/accordion-docs.spec.ts` to cover custom `#toggleicon` rendering.

## Scope

### In scope

- Add `AccordionToggleIconContext` (`$implicit: boolean; active: boolean`) and `toggleIconTemplate = contentChild<TemplateRef<AccordionToggleIconContext>>('toggleicon')` to `projects/medra/ui/src/lib/accordion/accordion-tab.component.ts` (exported via `public-api.ts`).
- Render `toggleIconTemplate()` inside the header button when provided, replacing the default `<med-icon>` indicator.
- Add unit tests in `projects/medra/ui/src/lib/accordion/accordion.component.spec.ts`.
- Update `projects/site/src/app/pages/docs/components/demos/accordion-events.demo.{ts,html}` (or add a `#toggleicon` tab/example) and `e2e/site/accordion-docs.spec.ts`.
- Add `.changeset/accordion-toggleicon-template.md` (`minor`).

### Out of scope

- Breaking changes to `AccordionComponent` or `AccordionTabComponent`.
- `expandIcon`/`collapseIcon` removal (preserved as defaults).

## Track

**Track:** full
**Rationale:** Adds a new public template API (`#toggleicon` + `AccordionToggleIconContext`) to `@medra.dev/ui`.

## Capabilities

| Capability | Action | Requirements |
| --- | --- | --- |
| content-containers | modified | CNT-099 |

## Impact

- **Code:** `projects/medra/ui/src/lib/accordion/accordion-tab.component.ts`, `projects/medra/ui/src/lib/accordion/accordion.component.spec.ts`, `projects/site/src/app/pages/docs/components/demos/accordion-events.demo.{ts,html}`, `e2e/site/accordion-docs.spec.ts`, `.changeset/accordion-toggleicon-template.md`
- **Interfaces:** `AccordionToggleIconContext` exported from `@medra.dev/ui`; `#toggleicon` `TemplateRef<AccordionToggleIconContext>` content child on `AccordionTabComponent`.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
