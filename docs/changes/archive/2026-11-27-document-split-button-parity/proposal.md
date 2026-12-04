# Proposal: document-split-button-parity

## Why

SplitButton documentation (`projects/site/src/app/pages/docs/components/split-button.page.ts`) currently has only Basic and a combined `Styling and states` section without `EXAMPLES` ("On this page"), while `SplitButtonComponent` already supports PrimeNG parity features (`Basic`, `Icons`, `Nested`, `Severity`, `Disabled`, `Rounded`, `Text`, `Outlined`, `Sizes`, `Template`, `Accessibility`).

## What Changes

Add `EXAMPLES` ("On this page") with `example-*` IDs and 10 documented sections (`Basic`, `Icons`, `Severity`, `Disabled`, `Rounded`, `Text`, `Outlined`, `Sizes`, `Template`, `Accessibility`) to `split-button.page.ts` with `.txt` prose, interactive demos, and Playwright E2E coverage (`e2e/site/split-button-docs.spec.ts`).

## Scope

### In scope

- Update `projects/site/src/app/pages/docs/components/split-button.page.ts` with `EXAMPLES` ("On this page") and all 10 sections.
- Add `.txt` prose files in `projects/site/src/content/docs/split-button-*.txt` and demo components in `projects/site/src/app/pages/docs/components/demos/split-button-*.demo.{ts,html}`.
- Add Playwright E2E spec `e2e/site/split-button-docs.spec.ts`.

### Out of scope

- `Nested` (cascading submenus via `TieredMenuItem` — `SplitButtonComponent.items` currently accepts flat `readonly MenuItem[]`; deferred if nested submenus are desired in a separate library change).
- `Raised` / `Raised Text` (MedraUi's shared `ButtonStyleVariant` supports `filled | outlined | text` without `raised`; out of scope to alter `ButtonStyleVariant`).
- Library changes in `projects/medra/ui/`.

## Track

**Track:** fast
**Rationale:** Documentation-only change with zero library API changes.

## Capabilities

None. (Documentation-only change; `buttons-and-actions` spec unchanged.)

## Impact

- **Code:** `projects/site/src/app/pages/docs/components/split-button.page.ts`, `projects/site/src/app/pages/docs/components/demos/split-button-*.demo.{ts,html}`, `projects/site/src/content/docs/split-button-*.txt`, `e2e/site/split-button-docs.spec.ts`
- **Interfaces:** None.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
