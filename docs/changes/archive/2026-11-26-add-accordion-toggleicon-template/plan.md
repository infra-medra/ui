# Plan: add-accordion-toggleicon-template

## Summary

Add `<ng-template #toggleicon let-active="active">` support (`toggleIconTemplate` content child + `AccordionToggleIconContext` exported via `public-api.ts`), unit tests (`CNT-099.S1`), TSDoc, changeset (`minor`), and Indicator docs + E2E coverage.

## Constitution Check

| Article | Gate | Result | Note |
| --- | --- | --- | --- |
| I | Standalone & signal APIs | pass | Uses Angular `contentChild` + `NgTemplateOutlet` standalone/signal API |
| II | Design tokens & CVA | pass | Preserves existing header button classes and `mergeClasses` |
| III | Shared wrappers | pass | Keeps `<med-icon>` as default indicator when no `#toggleicon` is provided |
| IV | CVA & field states | n/a | Accordion is a disclosure container, not a form input |
| V | TDD & real-browser | pass | `T001 [TEST]` unit test `red` before `T002`; Playwright verifies `example-indicator` |
| VI | Accessibility | pass | Header `<button>` ARIA attributes and keyboard navigation unchanged |
| VII | Originality & English | pass | All code, TSDoc, prose, demos, and tests written in English |
| VIII | Overridable UI strings | n/a | No new internal UI strings added |
| X | Versioning & changeset | pass | Adds `.changeset/accordion-toggleicon-template.md` (`minor`) |
| XI | Scenario assertions | pass | Unit test tagged `[CNT-099.S1]` asserts both `false` and `true` states |
| XII | No extra deps | pass | No external dependencies added |

## Complexity Tracking

None.

## Test Strategy

| Scenario | Level | Test File |
| --- | --- | --- |
| `CNT-099.S1` | Unit (Jest) | `projects/medra/ui/src/lib/accordion/accordion.component.spec.ts` |

- **E2E (`e2e/site/accordion-docs.spec.ts`):** verify custom `#toggleicon` rendering and state update in `app-accordion-events-demo`.

## Architecture

1. `projects/medra/ui/src/lib/accordion/accordion-tab.component.ts`: export `AccordionToggleIconContext`, add `toggleIconTemplate = contentChild<TemplateRef<AccordionToggleIconContext>>('toggleicon')`, render via `NgTemplateOutlet` in place of `<med-icon>` when provided.
2. `projects/site/src/app/pages/docs/components/demos/accordion-events.demo.html`: include a `#toggleicon` tab example.

## Decisions

- Use `#toggleicon` template name with `{ $implicit: expanded(), active: expanded() }` to match PrimeNG Accordion.
