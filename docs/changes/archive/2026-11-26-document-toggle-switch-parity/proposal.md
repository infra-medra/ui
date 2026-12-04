# Proposal: document-toggle-switch-parity

## Why

ToggleSwitch documentation (`projects/site/src/app/pages/docs/components/toggle-switch.page.ts`) currently has only the intro and a single Basic demo without `EXAMPLES` ("On this page"), while the library already supports PrimeNG parity sections (`Basic`, `Controlled`, `Invalid`, `Disabled`, `Template Driven`, `Reactive Forms`, `Signal Forms`, `Accessibility`).

## What Changes

Add `EXAMPLES` ("On this page") and 8 documented sections (`Basic`, `Controlled`, `Invalid`, `Disabled`, `Template Driven`, `Reactive Forms`, `Signal Forms`, `Accessibility`) with `.txt` prose, interactive demos, and Playwright E2E coverage.

## Scope

### In scope

- Add `EXAMPLES` ("On this page") and 8 documented sections to `projects/site/src/app/pages/docs/components/toggle-switch.page.ts`.
- Add `.txt` prose files in `projects/site/src/content/docs/toggle-switch-*.txt` and demo components in `projects/site/src/app/pages/docs/components/demos/toggle-switch-*.demo.{ts,html}`.
- Add Playwright E2E spec `e2e/site/toggle-switch-docs.spec.ts`.

### Out of scope

- `#handle` template (`<ng-template #handle let-checked="checked">`), deferred to Change 2 (`add-toggle-switch-handle-template`, full track).
- PrimeNG `Customization` (PassThrough / CSS variable theming does not apply; MedraUi uses `[class]` with `mergeClasses`).
- Library changes in `projects/medra/ui/`.

## Track

**Track:** fast
**Rationale:** Documentation-only change with zero library API changes.

## Capabilities

- `form-choice-inputs` (documentation only, no spec delta)

## Impact

- **Code:** `projects/site/src/app/pages/docs/components/toggle-switch.page.ts`, `projects/site/src/app/pages/docs/components/demos/toggle-switch-*.demo.{ts,html}`, `projects/site/src/content/docs/toggle-switch-*.txt`, `e2e/site/toggle-switch-docs.spec.ts`
- **Interfaces:** None.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
