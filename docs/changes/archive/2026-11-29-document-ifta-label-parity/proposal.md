# Proposal: document-ifta-label-parity

## Why

`/docs/components/ifta-label` currently renders only an unindexed `Basic` demo without `EXAMPLES` or an "On this page" TOC. `IftaLabelComponent` and `IftaLabelTextDirective` already support all PrimeNG IftaLabel capabilities (top-aligned in-field labels, invalid state styling, and accessible `<label for>` association), so only structured documentation, interactive demos, and Playwright E2E coverage are missing.

## What Changes

## Scope

### In scope

1. Update `projects/site/src/app/pages/docs/components/ifta-label.page.ts` with `EXAMPLES` (`example-*` IDs) and 3 interactive demos + `.txt` prose files:
   - `Basic` (`#example-basic`)
   - `Invalid` (`#example-invalid`)
   - `Accessibility` (`#example-accessibility`)
2. Add `e2e/site/ifta-label-docs.spec.ts` covering all 3 sections, TOC links, interactive focus/typing, and zero console/hydration errors.

### Out of scope

- Library API changes to `IftaLabelComponent` or `IftaLabelTextDirective`.
- Pass Through (`pt`) and Styled/Unstyled modes.

## Track

**Track:** fast
**Rationale:** Documentation-only parity update; `IftaLabelComponent` already implements all supported PrimeNG IftaLabel capabilities.

## Capabilities

None.

## Impact

- **Code:** `projects/site/src/app/pages/docs/components/ifta-label.page.ts`, `demos/ifta-label-*.demo.{ts,html}`, `content/docs/ifta-label-*.txt`, and `e2e/site/ifta-label-docs.spec.ts`.
- **Interfaces:** None.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
