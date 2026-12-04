# Proposal: document-icon-field-parity

## Why

`/docs/components/icon-field` currently renders only an unindexed `Basic` demo without `EXAMPLES` or an "On this page" TOC. `IconFieldComponent` and `IconFieldIconDirective` already support left/right icon positioning, sizing alongside `medInputText`, composition with `FloatLabel`, and decorative icon accessibility, so only structured documentation, interactive demos, and Playwright E2E coverage are missing.

## What Changes

## Scope

### In scope

1. Update `projects/site/src/app/pages/docs/components/icon-field.page.ts` with `EXAMPLES` (`example-*` IDs) and 4 interactive demos + `.txt` prose files:
   - `Basic` (`#example-basic`)
   - `Sizes` (`#example-sizes`)
   - `Float Label` (`#example-float-label`)
   - `Accessibility` (`#example-accessibility`)
2. Add `e2e/site/icon-field-docs.spec.ts` covering all 4 sections, TOC links, interactive focus/typing, and zero console/hydration errors.

### Out of scope

- Library API changes to `IconFieldComponent` or `IconFieldIconDirective`.
- Pass Through (`pt`) and Styled/Unstyled modes.

## Track

**Track:** fast
**Rationale:** Documentation-only parity update; `IconFieldComponent` already implements all supported PrimeNG IconField capabilities.

## Capabilities

None.

## Impact

- **Code:** `projects/site/src/app/pages/docs/components/icon-field.page.ts`, `demos/icon-field-*.demo.{ts,html}`, `content/docs/icon-field-*.txt`, and `e2e/site/icon-field-docs.spec.ts`.
- **Interfaces:** None.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
