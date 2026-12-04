# Proposal: document-input-group-parity

## Why

`/docs/components/input-group` currently renders only an unindexed `Basic` demo without `EXAMPLES` or an "On this page" TOC. `InputGroupComponent` and `InputGroupAddonDirective` already support all PrimeNG InputGroup patterns (prefix/suffix addons, multiple addons, buttons, checkbox/radio addons, float/IFTA labels, and `size="sm" | "default" | "lg"`), so only structured documentation, interactive demos, and Playwright E2E coverage are missing.

## What Changes

## Scope

### In scope

1. Update `projects/site/src/app/pages/docs/components/input-group.page.ts` with `EXAMPLES` (`example-*` IDs) and 7 interactive demos + `.txt` prose files:
   - `Basic` (`#example-basic`)
   - `Multiple` (`#example-multiple`)
   - `Button` (`#example-button`)
   - `Checkbox & Radio` (`#example-checkbox`)
   - `Float Label` (`#example-float-label`)
   - `Sizes` (`#example-sizes`)
   - `Accessibility` (`#example-accessibility`)
2. Add `e2e/site/input-group-docs.spec.ts` covering all 7 sections, TOC links, interactive controls, and zero console/hydration errors.

### Out of scope

- Library API changes to `InputGroupComponent` or `InputGroupAddonDirective`.
- Pass Through (`pt`) and Styled/Unstyled modes.

## Track

**Track:** fast
**Rationale:** Documentation-only parity update; `InputGroupComponent` and `InputGroupAddonDirective` already implement all supported PrimeNG InputGroup capabilities.

## Capabilities

None.

## Impact

- **Code:** `projects/site/src/app/pages/docs/components/input-group.page.ts`, `demos/input-group-*.demo.{ts,html}`, `content/docs/input-group-*.txt`, and `e2e/site/input-group-docs.spec.ts`.
- **Interfaces:** None.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
