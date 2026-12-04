# Proposal: enhance-toggle-button-parity

## Why

`/docs/components/toggle-button` currently renders only `Basic` without `EXAMPLES` or an "On this page" TOC. `ToggleButtonComponent` already supports `onLabel`, `offLabel`, `onIcon`, `offIcon`, `iconPos`, `size`, `invalid`, `disabled`, `readonly`, `allowEmpty`, `inputId`, and `ControlValueAccessor`, but lacks a public `checked = model(false)` for two-way `[(checked)]` and Angular Signal Forms `[formField]` binding, as well as structured parity documentation and Playwright E2E coverage.

## What Changes

## Scope

### In scope

1. Update `ToggleButtonComponent`:
   - Expose `readonly checked = model(false)` synchronized with `ControlValueAccessor` (`writeValue`, `registerOnChange`, `registerOnTouched`, `setDisabledState`) (`CHO-101`).
   - Add Jest unit tests and `.changeset/toggle-button-parity.md` (`minor` on `@medra.dev/ui`).
2. Update `projects/site/src/app/pages/docs/components/toggle-button.page.ts` with `EXAMPLES` (`example-*` IDs), 10 interactive demos + `.txt` prose files (`Basic`, `Customized`, `Sizes`, `Invalid`, `Disabled`, `ReadOnly`, `Signal Forms`, `Template Driven`, `Reactive Forms`, `Accessibility`), and add `e2e/site/toggle-button-docs.spec.ts`.

### Out of scope

- Pass Through (`pt`), Styled/Unstyled modes, and custom `#content` template slots (button label/icon are driven via `onLabel`/`offLabel`/`onIcon`/`offIcon`).
- Breaking changes to the existing public API.

## Track

**Track:** full
**Rationale:** Exposes `checked = model(false)` on `ToggleButtonComponent` for Signal Forms parity and adds 10 documentation sections with E2E coverage.

## Capabilities

| Capability | Action | Requirements |
| --- | --- | --- |
| form-choice-inputs | modified | CHO-101 |

## Impact

- **Code:** `projects/medra/ui/src/lib/toggle-button/toggle-button.component.ts`, `projects/medra/ui/src/lib/toggle-button/toggle-button.component.spec.ts`, `.changeset/toggle-button-parity.md`, `projects/site/src/app/pages/docs/components/toggle-button.page.ts`, and `e2e/site/toggle-button-docs.spec.ts`.
- **Interfaces:** Public `checked = model(false)` on `ToggleButtonComponent`.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
