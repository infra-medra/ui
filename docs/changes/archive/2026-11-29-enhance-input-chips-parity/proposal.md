# Proposal: enhance-input-chips-parity

## Why

`/docs/components/input-chips` currently renders only `Basic` without `EXAMPLES` or an "On this page" TOC. `InputChipsComponent` already supports `separator`, `max`, `allowDuplicates`, `addOnTab`, `size` (`'sm' | 'default' | 'lg'`), `invalid`, `disabled`, roving chip keyboard navigation, `aria-live="polite"`, and `ControlValueAccessor`, but lacks a public `value = model<readonly string[]>([])` for two-way `[(value)]` and Angular Signal Forms `[formField]` binding, as well as structured parity documentation and Playwright E2E coverage.

## What Changes

## Scope

### In scope

1. Update `InputChipsComponent`:
   - Expose `readonly value = model<readonly string[]>([])` synchronized with `ControlValueAccessor` (`writeValue`, `registerOnChange`, `registerOnTouched`, `setDisabledState`) (`TXT-022`).
   - Add Jest unit tests and `.changeset/input-chips-parity.md` (`minor` on `@medra.dev/ui`).
2. Update `projects/site/src/app/pages/docs/components/input-chips.page.ts` with `EXAMPLES` (`example-*` IDs), 12 interactive demos + `.txt` prose files (`Basic`, `Separator`, `Max`, `Allow Duplicates`, `Add On Tab`, `Sizes`, `Invalid`, `Disabled`, `Signal Forms`, `Template Driven`, `Reactive Forms`, `Accessibility`), and add `e2e/site/input-chips-docs.spec.ts`.

### Out of scope

- Pass Through (`pt`), Styled/Unstyled modes, and custom chip `TemplateRef` projection (chips reuse `ChipComponent` directly).
- Breaking changes to the existing public API.

## Track

**Track:** full
**Rationale:** Exposes `value = model<readonly string[]>([])` on `InputChipsComponent` for Signal Forms parity and adds 12 documentation sections with E2E coverage.

## Capabilities

| Capability | Action | Requirements |
| --- | --- | --- |
| form-text-inputs | modified | TXT-022 |

## Impact

- **Code:** `projects/medra/ui/src/lib/input-chips/input-chips.component.ts`, `projects/medra/ui/src/lib/input-chips/input-chips.component.spec.ts`, `.changeset/input-chips-parity.md`, `projects/site/src/app/pages/docs/components/input-chips.page.ts`, and `e2e/site/input-chips-docs.spec.ts`.
- **Interfaces:** Public `value = model<readonly string[]>([])` on `InputChipsComponent`.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
