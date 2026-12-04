# Proposal: enhance-color-picker-parity

## Why

`/docs/components/color-picker` currently renders only `Basic` and an unindexed `Format & inline` block without `EXAMPLES` or an "On this page" TOC. `ColorPickerComponent` already supports `format` (`'hex' | 'rgb' | 'hsb'`), `inline`, `size` (`'sm' | 'default' | 'lg'`), `invalid`, `disabled`, and `ControlValueAccessor`, but lacks a public `value = model('#000000')` for two-way `[(value)]` and Angular Signal Forms `[formField]` binding, as well as structured parity documentation and Playwright E2E coverage.

## What Changes

## Scope

### In scope

1. Update `ColorPickerComponent`:
   - Expose `readonly value = model('#000000')` synchronized with `ControlValueAccessor` (`writeValue`, `registerOnChange`, `registerOnTouched`, `setDisabledState`) and `format` (`'hex' | 'rgb' | 'hsb'`) (`CHO-100`).
   - Add Jest unit tests and `.changeset/color-picker-parity.md` (`minor` on `@medra.dev/ui`).
2. Update `projects/site/src/app/pages/docs/components/color-picker.page.ts` with `EXAMPLES` (`example-*` IDs), 10 interactive demos + `.txt` prose files (`Basic`, `Inline`, `Format`, `Sizes`, `Invalid`, `Disabled`, `Signal Forms`, `Template Driven`, `Reactive Forms`, `Accessibility`), and add `e2e/site/color-picker-docs.spec.ts`.

### Out of scope

- Pass Through (`pt`), Styled/Unstyled modes, `appendTo`, and `defaultColor` (values default to `#000000` per existing MedraUi design).
- Breaking changes to the existing public API.

## Track

**Track:** full
**Rationale:** Exposes `value = model('#000000')` on `ColorPickerComponent` for Signal Forms parity and adds 10 documentation sections with E2E coverage.

## Capabilities

| Capability | Action | Requirements |
| --- | --- | --- |
| form-choice-inputs | modified | CHO-100 |

## Impact

- **Code:** `projects/medra/ui/src/lib/color-picker/color-picker.component.ts`, `projects/medra/ui/src/lib/color-picker/color-picker.component.spec.ts`, `.changeset/color-picker-parity.md`, `projects/site/src/app/pages/docs/components/color-picker.page.ts`, and `e2e/site/color-picker-docs.spec.ts`.
- **Interfaces:** Public `value = model('#000000')` on `ColorPickerComponent`.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
