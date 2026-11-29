# Plan: enhance-color-picker-parity

## Summary

Expose `value = model('#000000')` on `ColorPickerComponent` (`CHO-100`) synchronized with `ControlValueAccessor` and `format` (`'hex' | 'rgb' | 'hsb'`), add `.changeset/color-picker-parity.md`, and document all 10 PrimeNG parity sections on `/docs/components/color-picker` with interactive demos and Playwright E2E coverage.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Signals & OnPush | pass | Uses `model`, `input`, `signal`, `computed`, `effect`, and `OnPush`. |
| II | Tailwind & CVA Tokens | pass | Preserves `SIZE_CLASS` and surface/brand/danger tokens. |
| III | Standalone Components | pass | `ColorPickerComponent` remains standalone. |
| IV | ControlValueAccessor | pass | Exposes `value = model('#000000')` while keeping CVA (`ngModel`, `FormControl`) and `inlineInitialHsb` seeding synchronized. |
| V | Test-First (TDD) | pass | Unit tests (`T001`) and E2E (`T002`) run red before implementation (`T003`–`T004`). |
| VI | Accessibility | pass | Preserves `aria-haspopup="dialog"`, `aria-expanded`, `aria-invalid`, and `aria-label`. |
| VII | SSR Compatibility | pass | Pure Angular templates and signals; overlay opens only on client interaction. |
| VIII | Documentation & Demos | pass | Adds 10 PrimeNG parity sections, demos, `.txt` prose, and `.changeset/color-picker-parity.md`. |
| X | Spec Traceability | pass | `CHO-100` traced in delta spec and Test Strategy. |
| XI | No Hand-Edited State | pass | All gate/task state managed via `medra` CLI. |
| XII | Changeset & Semver | pass | `.changeset/color-picker-parity.md` declares `minor` bump for `@medra.dev/ui`. |

## Complexity Tracking

None.

## Test Strategy

- **Unit (`projects/medra/ui/src/lib/color-picker/color-picker.component.spec.ts`):**
  - `[CHO-100.S1]`: verifies `[(value)]` two-way binding, Signal Forms `[formField]`, swatch background reflection, and `format` synchronization.
- **E2E (`e2e/site/color-picker-docs.spec.ts`):**
  - Verifies `/docs/components/color-picker` renders all 10 `example-*` sections, TOC links, 11 `app-prose`, 11 `app-code-block`, interactive popup/inline/forms demos, and zero console/hydration errors.

## Decisions

1. **Public `value = model('#000000')`:** Derives `hex` from `formatToHex(this.value(), this.format()) ?? DEFAULT_HEX`, updates `value.set(formatted)` alongside `onChange(formatted)` in `commitHsb`, and seeds `inlineInitialHsb` via `effect` + `writeValue` until `viewInitialized` settles.
