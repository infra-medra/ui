# Proposal: enhance-file-upload-parity

## Why

`/docs/components/file-upload` currently renders only `Basic` and an unindexed `Real upload` block without `EXAMPLES` or an "On this page" TOC. `FileUploadComponent` already supports `accept`, `multiple`, `maxFileSize`, `invalid`, `disabled`, `url`, `method`, `auto`, `mode`, `customUpload`/`uploadHandler`, and `ControlValueAccessor`, but lacks a public `value = model<File[]>([])` for two-way `[(value)]` and Angular Signal Forms `[formField]` binding, as well as structured parity documentation and Playwright E2E coverage.

## What Changes

## Scope

### In scope

1. Update `FileUploadComponent`:
   - Expose `readonly value = model<File[]>([])` synchronized with `ControlValueAccessor` (`writeValue`, `registerOnChange`, `registerOnTouched`, `setDisabledState`) (`UTL-015`).
   - Add Jest unit tests and `.changeset/file-upload-parity.md` (`minor` on `@medra.dev/ui`).
2. Update `projects/site/src/app/pages/docs/components/file-upload.page.ts` with `EXAMPLES` (`example-*` IDs), 11 interactive demos + `.txt` prose files (`Basic`, `Advanced`, `Auto`, `Custom Upload`, `Validation`, `Invalid`, `Disabled`, `Signal Forms`, `Template Driven`, `Reactive Forms`, `Accessibility`), and add `e2e/site/file-upload-docs.spec.ts`.

### Out of scope

- Pass Through (`pt`), Styled/Unstyled modes, and custom header/toolbar slots beyond existing `chooseLabel`/`uploadLabel`/`cancelLabel` inputs.
- Breaking changes to the existing public API.

## Track

**Track:** full
**Rationale:** Exposes `value = model<File[]>([])` on `FileUploadComponent` for Signal Forms parity and adds 11 documentation sections with E2E coverage.

## Capabilities

| Capability | Action | Requirements |
| --- | --- | --- |
| utilities-and-misc | modified | UTL-015 |

## Impact

- **Code:** `projects/medra/ui/src/lib/file-upload/file-upload.component.ts`, `projects/medra/ui/src/lib/file-upload/file-upload.component.spec.ts`, `.changeset/file-upload-parity.md`, `projects/site/src/app/pages/docs/components/file-upload.page.ts`, and `e2e/site/file-upload-docs.spec.ts`.
- **Interfaces:** Public `value = model<File[]>([])` on `FileUploadComponent`.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
