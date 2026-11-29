# Proposal: enhance-password-parity

## Why

`/docs/components/password` currently shows only the intro, `Import`, a single unindexed `Basic` demo, and the API table. Meanwhile, `PasswordComponent` already supports strength feedback (`feedback`, `mediumRegex`, `strongRegex`, custom labels), reveal mask (`toggleMask`), clear button (`showClear`), sizes (`sm`, `default`, `lg`), `invalid`, `disabled`, and `ControlValueAccessor` — but lacks:

1. A public `value = model('')` signal for two-way `[(value)]` binding and Angular Signal Forms `[formField]`.
2. `#header` and `#footer` `TemplateRef` projection in the `feedback` overlay panel.
3. Structured `EXAMPLES` documentation with "On this page" TOC, English prose, interactive demos, code blocks, and Playwright E2E coverage.

## What Changes

## Scope

### In scope

1. Update `PasswordComponent` and `PasswordFeedbackPanelComponent`:
   - Expose `readonly value = model('')` while keeping `ControlValueAccessor` (`writeValue`, `registerOnChange`, `registerOnTouched`, `setDisabledState`) synchronized (`TXT-020`).
   - Add `headerTemplate = contentChild<TemplateRef<unknown>>('header')` and `footerTemplate = contentChild<TemplateRef<unknown>>('footer')`, rendering them inside `PasswordFeedbackPanelComponent` (`TXT-021`).
   - Add Jest unit tests and `.changeset/password-parity.md` (`minor` on `@medra.dev/ui`).
2. Update `projects/site/src/app/pages/docs/components/password.page.ts` with `EXAMPLES` (`example-*` IDs), 12 interactive demos + `.txt` prose files (`Basic`, `Meter`, `Template`, `Toggle Mask`, `Clear Icon`, `Sizes`, `Invalid`, `Disabled`, `Signal Forms`, `Template Driven`, `Reactive Forms`, `Accessibility`), and add `e2e/site/password-docs.spec.ts`.

### Out of scope

- Pass Through (`pt`), Styled/Unstyled modes, Document wrapper, and `variant="filled"` (MedraUi uses `inputTextVariants` with `size` and `invalid`).
- Breaking changes to the existing public API.

## Track

**Track:** full
**Rationale:** Adds new public API surface (`value` model, `#header`/`#footer` templates) and 12 documentation demos with E2E coverage.

## Capabilities

| Capability | Action | Requirements |
| --- | --- | --- |
| form-text-inputs | modified | TXT-020, TXT-021 |

## Impact

- **Code:** `projects/medra/ui/src/lib/password/password.component.ts`, `projects/medra/ui/src/lib/password/password-feedback-panel.component.ts`, `projects/medra/ui/src/lib/password/password.component.spec.ts`, `.changeset/password-parity.md`, `projects/site/src/app/pages/docs/components/password.page.ts`, and `e2e/site/password-docs.spec.ts`.
- **Interfaces:** Public `value = model('')`, `#header` and `#footer` `TemplateRef` projection on `PasswordComponent`.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
