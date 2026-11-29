# Plan: enhance-password-parity

## Summary

Implement `TXT-020` (`value = model('')` for two-way binding and Signal Forms) and `TXT-021` (`#header` and `#footer` `TemplateRef` projection in the `feedback` overlay panel) on `PasswordComponent` and `PasswordFeedbackPanelComponent`, then document all 12 PrimeNG parity sections on `/docs/components/password` with interactive demos and Playwright E2E coverage.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Signals & OnPush | pass | Uses `model`, `input`, `contentChild`, `signal`, `computed`, and `OnPush`. |
| II | Tailwind & CVA Tokens | pass | Uses existing `inputTextVariants` and surface tokens. |
| III | Standalone Components | pass | `PasswordComponent` and `PasswordFeedbackPanelComponent` remain standalone. |
| IV | ControlValueAccessor | pass | Exposes `value = model('')` while keeping CVA (`ngModel`, `FormControl`) in sync. |
| V | Test-First (TDD) | pass | Unit tests (`T001`) and E2E (`T002`) run red before implementation (`T003`–`T004`). |
| VI | Accessibility | pass | Preserves native `<input type="password">`, `aria-describedby`, `aria-invalid`, and `role="status"`. |
| VII | SSR Compatibility | pass | Pure Angular templates and signals. |
| VIII | Documentation & Demos | pass | Adds 12 PrimeNG parity sections, demos, `.txt` prose, and `.changeset/password-parity.md`. |
| X | Spec Traceability | pass | `TXT-020` and `TXT-021` traced in delta spec and Test Strategy. |
| XI | No Hand-Edited State | pass | All gate/task state managed via `medra` CLI. |
| XII | Changeset & Semver | pass | `.changeset/password-parity.md` declares `minor` bump for `@medra.dev/ui`. |

## Complexity Tracking

None.

## Test Strategy

- **Unit (`projects/medra/ui/src/lib/password/password.component.spec.ts`):**
  - `[TXT-020.S1]`: verifies `value = model('')` two-way binding, Signal Forms `[formField]`, and synchronization with native `<input>`.
  - `[TXT-021.S1]`: verifies `#header` and `#footer` `TemplateRef`s render inside `med-password-feedback-panel` (`role="status"`) on focus.
- **E2E (`e2e/site/password-docs.spec.ts`):**
  - Verifies `/docs/components/password` renders all 12 `example-*` sections, TOC links, 13 `app-prose`, 13 `app-code-block`, interactive toggle mask, clear icon, feedback meter/template, and forms demos with zero console/hydration errors.

## Decisions

1. **Public `value = model('')`:** Replaces `private readonly value = signal('')` so `[(value)]` and `[formField]` work natively alongside `ControlValueAccessor`.
2. **`#header` and `#footer` templates:** Queried via `contentChild<TemplateRef<unknown>>('header' | 'footer')` and passed to `PasswordFeedbackPanelComponent`.
