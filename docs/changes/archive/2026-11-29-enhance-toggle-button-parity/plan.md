# Plan: enhance-toggle-button-parity

## Summary

Expose `checked = model(false)` on `ToggleButtonComponent` (`CHO-101`) synchronized with `ControlValueAccessor`, add `.changeset/toggle-button-parity.md`, and document all 10 PrimeNG parity sections on `/docs/components/toggle-button` with interactive demos and Playwright E2E coverage.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Signals & OnPush | pass | Uses `model`, `input`, `signal`, `computed`, and `OnPush`. |
| II | Tailwind & CVA Tokens | pass | Preserves `buttonVariants` and `INVALID_RING_CLASS`. |
| III | Standalone Components | pass | `ToggleButtonComponent` remains standalone. |
| IV | ControlValueAccessor | pass | Exposes `checked = model(false)` while keeping CVA (`ngModel`, `FormControl`) synchronized. |
| V | Test-First (TDD) | pass | Unit tests (`T001`) and E2E (`T002`) run red before implementation (`T003`–`T004`). |
| VI | Accessibility | pass | Preserves native `<button>`, `aria-pressed`, `aria-invalid`, and `aria-readonly`. |
| VII | SSR Compatibility | pass | Pure Angular templates and signals. |
| VIII | Documentation & Demos | pass | Adds 10 PrimeNG parity sections, demos, `.txt` prose, and `.changeset/toggle-button-parity.md`. |
| X | Spec Traceability | pass | `CHO-101` traced in delta spec and Test Strategy. |
| XI | No Hand-Edited State | pass | All gate/task state managed via `medra` CLI. |
| XII | Changeset & Semver | pass | `.changeset/toggle-button-parity.md` declares `minor` bump for `@medra.dev/ui`. |

## Complexity Tracking

None.

## Test Strategy

- **Unit (`projects/medra/ui/src/lib/toggle-button/toggle-button.component.spec.ts`):**
  - `[CHO-101.S1]`: verifies `[(checked)]` two-way binding, Signal Forms `[formField]`, click toggling, and programmatic `checked` updates reflected in `aria-pressed` and label.
- **E2E (`e2e/site/toggle-button-docs.spec.ts`):**
  - Verifies `/docs/components/toggle-button` renders all 10 `example-*` sections, TOC links, 11 `app-prose`, 11 `app-code-block`, interactive toggling, states, forms, and zero console/hydration errors.

## Decisions

1. **Public `checked = model(false)`:** Replaces `protected readonly checked = signal(false)` with `readonly checked = model(false)`, keeping `toggle()` and `writeValue()` synchronized.
