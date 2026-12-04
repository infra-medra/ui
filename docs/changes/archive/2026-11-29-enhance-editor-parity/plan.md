# Plan: enhance-editor-parity

## Summary

Expose `value = model('')` (`UTL-016`) and `readonly` (`UTL-017`) on `EditorComponent` synchronized with `ControlValueAccessor` and HTML sanitization, add `.changeset/editor-parity.md`, and document all 7 PrimeNG parity sections on `/docs/components/editor` with interactive demos and Playwright E2E coverage.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Signals & OnPush | pass | Uses `model`, `input`, `signal`, `computed`, `afterRenderEffect`, and `OnPush`. |
| II | Tailwind & CVA Tokens | pass | Preserves surface/brand tokens on editor container and toolbar. |
| III | Standalone Components | pass | `EditorComponent` remains standalone. |
| IV | ControlValueAccessor | pass | Exposes `value = model('')` while keeping CVA (`ngModel`, `FormControl`) synchronized. |
| V | Test-First (TDD) | pass | Unit tests (`T001`) and E2E (`T002`) run red before implementation (`T003`–`T004`). |
| VI | Accessibility | pass | Preserves ARIA APG `role="toolbar"` roving focus, `aria-readonly`, and `aria-disabled`. |
| VII | SSR Compatibility | pass | `afterRenderEffect` only runs in browser; template bindings are SSR-safe. |
| VIII | Documentation & Demos | pass | Adds 7 PrimeNG parity sections, demos, `.txt` prose, and `.changeset/editor-parity.md`. |
| X | Spec Traceability | pass | `UTL-016` and `UTL-017` traced in delta spec and Test Strategy. |
| XI | No Hand-Edited State | pass | All gate/task state managed via `medra` CLI. |
| XII | Changeset & Semver | pass | `.changeset/editor-parity.md` declares `minor` bump for `@medra.dev/ui`. |

## Complexity Tracking

None.

## Test Strategy

- **Unit (`projects/medra/ui/src/lib/editor/editor.component.spec.ts`):**
  - `[UTL-016.S1]`: verifies `[(value)]` two-way binding, Signal Forms `[formField]`, editing updates, and programmatic `value` updates reflected in `contenteditable` DOM.
  - `[UTL-017.S1]`: verifies `readonly="true"` sets `contenteditable="false"`, `aria-readonly="true"`, and disables toolbar formatting actions.
- **E2E (`e2e/site/editor-docs.spec.ts`):**
  - Verifies `/docs/components/editor` renders all 7 `example-*` sections, TOC links, 8 `app-prose`, 8 `app-code-block`, interactive editing, readonly/disabled states, forms, and zero console/hydration errors.

## Decisions

1. **Public `value = model('')`:** Replaces `private readonly rawValue = signal('')` with `readonly value = model('')`, keeping `afterRenderEffect`, `onInput()`, and `writeValue()` synchronized.
2. **Readonly mode:** `readonly readonly = input(false, { transform: booleanAttribute })`; computes `isNonEditable = computed(() => this.isDisabled() || this.readonly())` for `contenteditable` and toolbar button disabled/command guards, while keeping `aria-readonly="true"` distinct from `aria-disabled`.
