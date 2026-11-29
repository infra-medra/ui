# Plan: enhance-file-upload-parity

## Summary

Expose `value = model<File[]>([])` on `FileUploadComponent` (`UTL-015`) synchronized with `ControlValueAccessor`, add `.changeset/file-upload-parity.md`, and document all 11 PrimeNG parity sections on `/docs/components/file-upload` with interactive demos and Playwright E2E coverage.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Signals & OnPush | pass | Uses `model`, `input`, `output`, `signal`, `computed`, and `OnPush`. |
| II | Tailwind & CVA Tokens | pass | Preserves surface/brand/danger tokens on dropzone and file list. |
| III | Standalone Components | pass | `FileUploadComponent` remains standalone. |
| IV | ControlValueAccessor | pass | Exposes `value = model<File[]>([])` while keeping CVA (`ngModel`, `FormControl`) synchronized. |
| V | Test-First (TDD) | pass | Unit tests (`T001`) and E2E (`T002`) run red before implementation (`T003`–`T004`). |
| VI | Accessibility | pass | Preserves `role="button"`, `aria-live="polite"`, `aria-invalid`, and keyboard activation. |
| VII | SSR Compatibility | pass | Pure Angular templates and signals; `HttpClient` remains optional. |
| VIII | Documentation & Demos | pass | Adds 11 PrimeNG parity sections, demos, `.txt` prose, and `.changeset/file-upload-parity.md`. |
| X | Spec Traceability | pass | `UTL-015` traced in delta spec and Test Strategy. |
| XI | No Hand-Edited State | pass | All gate/task state managed via `medra` CLI. |
| XII | Changeset & Semver | pass | `.changeset/file-upload-parity.md` declares `minor` bump for `@medra.dev/ui`. |

## Complexity Tracking

None.

## Test Strategy

- **Unit (`projects/medra/ui/src/lib/file-upload/file-upload.component.spec.ts`):**
  - `[UTL-015.S1]`: verifies `[(value)]` two-way binding, Signal Forms `[formField]`, file selection/removal, and programmatic updates.
- **E2E (`e2e/site/file-upload-docs.spec.ts`):**
  - Verifies `/docs/components/file-upload` renders all 11 `example-*` sections, TOC links, 12 `app-prose`, 12 `app-code-block`, interactive file selection, validation, states, and zero console/hydration errors.

## Decisions

1. **Public `value = model<File[]>([])`:** Replaces `private readonly files = signal<File[]>([])` with `readonly value = model<File[]>([])` (keeping `fileList = computed(() => this.value())` and `commitFiles` updating `this.value.set(next)` + `this.onChange(next)`).
