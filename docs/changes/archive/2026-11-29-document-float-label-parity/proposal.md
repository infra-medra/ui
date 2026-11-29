# Proposal: document-float-label-parity

## Why

`/docs/components/float-label` currently renders only an unindexed `Basic` demo without `EXAMPLES` or an "On this page" TOC. `FloatLabelComponent` and `FloatLabelTextDirective` already support all PrimeNG FloatLabel capabilities (`variant="over" | "in" | "on"`, invalid state integration, and accessible `<label for>` association), so only structured documentation, interactive demos, and Playwright E2E coverage are missing.

## What Changes

## Scope

### In scope

1. Update `projects/site/src/app/pages/docs/components/float-label.page.ts` with `EXAMPLES` (`example-*` IDs) and 4 interactive demos + `.txt` prose files:
   - `Basic` (`#example-basic`)
   - `Variants` (`over`, `in`, `on` — `#example-variants`)
   - `Invalid` (`#example-invalid`)
   - `Accessibility` (`#example-accessibility`)
2. Add `e2e/site/float-label-docs.spec.ts` covering all 4 sections, TOC links, interactive input focus, and zero console/hydration errors.

### Out of scope

- Library API changes to `FloatLabelComponent` or `FloatLabelTextDirective`.
- Pass Through (`pt`) and Styled/Unstyled modes.

## Track

**Track:** fast
**Rationale:** Documentation-only parity update; `FloatLabelComponent` already implements all supported PrimeNG FloatLabel capabilities.

## Capabilities

None.

## Impact

- **Code:** `projects/site/src/app/pages/docs/components/float-label.page.ts`, `demos/float-label-*.demo.{ts,html}`, `content/docs/float-label-*.txt`, and `e2e/site/float-label-docs.spec.ts`.
- **Interfaces:** None.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
