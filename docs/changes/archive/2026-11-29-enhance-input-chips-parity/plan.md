# Plan: enhance-input-chips-parity

## Summary

Expose `value = model<readonly string[]>([])` on `InputChipsComponent` (`TXT-022`) synchronized with `ControlValueAccessor`, add `.changeset/input-chips-parity.md`, and document all 12 PrimeNG parity sections on `/docs/components/input-chips` with interactive demos and Playwright E2E coverage.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Signals & OnPush | pass | Uses `model`, `input`, `signal`, `computed`, and `OnPush`. |
| II | Tailwind & CVA Tokens | pass | Preserves `inputChipsWrapperVariants` and surface/brand/danger tokens. |
| III | Standalone Components | pass | `InputChipsComponent` remains standalone. |
| IV | ControlValueAccessor | pass | Exposes `value = model<readonly string[]>([])` while keeping CVA (`ngModel`, `FormControl`) synchronized. |
| V | Test-First (TDD) | pass | Unit tests (`T001`) and E2E (`T002`) run red before implementation (`T003`–`T004`). |
| VI | Accessibility | pass | Preserves roving focus on chip remove buttons and `aria-live="polite"` status announcements. |
| VII | SSR Compatibility | pass | Pure Angular templates and signals. |
| VIII | Documentation & Demos | pass | Adds 12 PrimeNG parity sections, demos, `.txt` prose, and `.changeset/input-chips-parity.md`. |
| X | Spec Traceability | pass | `TXT-022` traced in delta spec and Test Strategy. |
| XI | No Hand-Edited State | pass | All gate/task state managed via `medra` CLI. |
| XII | Changeset & Semver | pass | `.changeset/input-chips-parity.md` declares `minor` bump for `@medra.dev/ui`. |

## Complexity Tracking

None.

## Test Strategy

- **Unit (`projects/medra/ui/src/lib/input-chips/input-chips.component.spec.ts`):**
  - `[TXT-022.S1]`: verifies `[(value)]` two-way binding, Signal Forms `[formField]`, chip addition/removal, and programmatic `value` updates reflected in the DOM.
- **E2E (`e2e/site/input-chips-docs.spec.ts`):**
  - Verifies `/docs/components/input-chips` renders all 12 `example-*` sections, TOC links, 13 `app-prose`, 13 `app-code-block`, interactive chip entry/removal, states, forms, and zero console/hydration errors.

## Decisions

1. **Public `value = model<readonly string[]>([])`:** Replaces `protected readonly value = signal<readonly string[]>([])` with `readonly value = model<readonly string[]>([])`, keeping all existing `this.value()` / `this.value.set(...)` and CVA calls synchronized.
