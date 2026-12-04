# Proposal: enhance-editor-parity

## Why

`/docs/components/editor` currently renders only `Basic` without `EXAMPLES` or an "On this page" TOC. `EditorComponent` already supports rich-text formatting, link insertion overlay, `placeholder`, `disabled`, ARIA toolbar roving focus, i18n labels, and `ControlValueAccessor`, but lacks a public `value = model('')` for two-way `[(value)]` and Angular Signal Forms `[formField]`, a `readonly` mode, structured parity documentation, and Playwright E2E coverage.

## What Changes

## Scope

### In scope

1. Update `EditorComponent`:
   - Expose `readonly value = model('')` synchronized with `ControlValueAccessor` (`writeValue`, `registerOnChange`, `registerOnTouched`, `setDisabledState`) (`UTL-016`).
   - Add `readonly readonly = input(false, { transform: booleanAttribute })` so the editor can be non-editable without disabled styling/state (`UTL-017`).
   - Add Jest unit tests and `.changeset/editor-parity.md` (`minor` on `@medra.dev/ui`).
2. Update `projects/site/src/app/pages/docs/components/editor.page.ts` with `EXAMPLES` (`example-*` IDs), 7 interactive demos + `.txt` prose files (`Basic`, `ReadOnly`, `Disabled`, `Signal Forms`, `Template Driven`, `Reactive Forms`, `Accessibility`), and add `e2e/site/editor-docs.spec.ts`.

### Out of scope

- Quill modules/formats, Pass Through (`pt`), Styled/Unstyled modes, and custom toolbar slot overrides (the toolbar uses a fixed ARIA APG roving-focus layout).
- Breaking changes to the existing public API.

## Track

**Track:** full
**Rationale:** Exposes `value = model('')` and `readonly` on `EditorComponent` and adds 7 documentation sections with E2E coverage.

## Capabilities

| Capability | Action | Requirements |
| --- | --- | --- |
| utilities-and-misc | modified | UTL-016, UTL-017 |

## Impact

- **Code:** `projects/medra/ui/src/lib/editor/editor.component.ts`, `projects/medra/ui/src/lib/editor/editor.component.spec.ts`, `.changeset/editor-parity.md`, `projects/site/src/app/pages/docs/components/editor.page.ts`, and `e2e/site/editor-docs.spec.ts`.
- **Interfaces:** Public `value = model('')` and `readonly` input on `EditorComponent`.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
