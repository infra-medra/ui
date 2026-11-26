# Proposal: document-accordion-parity

## Why

Accordion documentation (`projects/site/src/app/pages/docs/components/accordion.page.ts`) currently has only 4 unindexed sections (Basic, Multiple, Rich header, Events and custom icons) without `EXAMPLES` ("On this page"), while the library already supports PrimeNG parity features (`Basic`, `Multiple`, `Controlled`, `Disabled`, `Template`, `Dynamic`, `Indicator` via `expandIcon`/`collapseIcon`, `Accessibility`).

## What Changes

Add `EXAMPLES` ("On this page") with `example-*` IDs and document all already-supported PrimeNG Accordion sections (`Basic`, `Multiple`, `Controlled`, `Disabled`, `Template`, `Dynamic`, `Indicator`, `Accessibility`) in `accordion.page.ts` with `.txt` prose, interactive demos, and Playwright E2E coverage.

## Scope

### In scope

- Update `projects/site/src/app/pages/docs/components/accordion.page.ts` with `EXAMPLES` ("On this page") and 8 sections (`Basic`, `Multiple`, `Controlled`, `Disabled`, `Template`, `Dynamic`, `Indicator`, `Accessibility`).
- Add `.txt` prose files in `projects/site/src/content/docs/accordion-*.txt` and demo components in `projects/site/src/app/pages/docs/components/demos/accordion-*.demo.{ts,html}`.
- Add Playwright E2E spec `e2e/site/accordion-docs.spec.ts`.

### Out of scope

- `#toggleicon` template (`<ng-template #toggleicon let-active="active">`), if desired as a separate enhancement (Change 2).
- PrimeNG `With RadioButton` (already achievable by composing `<med-radio-button>` inside `<med-accordion-tab>`, no Accordion API missing) and `Trigger` (redundant with `Controlled`).
- PrimeNG `Customization` (PassThrough / Styled-Unstyled does not apply; MedraUi uses `[class]` with `mergeClasses`).
- Library changes in `projects/medra/ui/`.

## Track

**Track:** fast
**Rationale:** Documentation-only change with zero library API changes.

## Capabilities

None. (Documentation-only change; `disclosure` spec unchanged.)

## Impact

- **Code:** `projects/site/src/app/pages/docs/components/accordion.page.ts`, `projects/site/src/app/pages/docs/components/demos/accordion-*.demo.{ts,html}`, `projects/site/src/content/docs/accordion-*.txt`, `e2e/site/accordion-docs.spec.ts`
- **Interfaces:** None.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
