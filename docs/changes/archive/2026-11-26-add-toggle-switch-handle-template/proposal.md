# Proposal: add-toggle-switch-handle-template

## Why

PrimeNG ToggleSwitch supports a `#handle` template (`<ng-template #handle let-checked="checked">`) to customize the thumb icon/content based on the checked state. `ToggleSwitchComponent` in MedraUi does not yet support custom handle templates.

## What Changes

Add `<ng-template #handle let-checked="checked">` support (`handleTemplate` content child + `ToggleSwitchHandleContext` exported in `public-api.ts`), unit tests, TSDoc, changeset (`minor`), and the `Template` section (`example-template`) in `toggle-switch.page.ts` with Playwright E2E coverage.

## Scope

### In scope

- Add `handleTemplate = contentChild<TemplateRef<ToggleSwitchHandleContext>>('handle')` and `ToggleSwitchHandleContext` interface (`$implicit: boolean; checked: boolean`) to `projects/medra/ui/src/lib/toggle-switch/toggle-switch.component.ts` and export `ToggleSwitchHandleContext` from `projects/medra/ui/src/public-api.ts`.
- Render the custom handle template inside the thumb `<span>` when provided, keeping `aria-hidden="true"` on the decorative thumb.
- Add unit tests in `projects/medra/ui/src/lib/toggle-switch/toggle-switch.component.spec.ts`.
- Add `Template` (`example-template`) demo, `.txt` prose, and `EXAMPLES` entry in `projects/site/src/app/pages/docs/components/toggle-switch.page.ts` + E2E assertion in `e2e/site/toggle-switch-docs.spec.ts`.
- Add `.changeset/toggle-switch-handle-template.md` (`minor`).

### Out of scope

- Breaking changes to existing `ToggleSwitchComponent` inputs/CVA.
- `Customization` (PrimeNG PassThrough / CSS variable theming).

## Track

**Track:** full
**Rationale:** Adds a new public template API (`#handle` + `ToggleSwitchHandleContext`) to `@medra.dev/ui`.

## Capabilities

| Capability | Action | Requirements |
| --- | --- | --- |
| form-choice-inputs | modified | CHO-099 |

## Impact

- **Code:** `projects/medra/ui/src/lib/toggle-switch/toggle-switch.component.ts`, `projects/medra/ui/src/lib/toggle-switch/toggle-switch.component.spec.ts`, `projects/medra/ui/src/public-api.ts`, `projects/site/src/app/pages/docs/components/toggle-switch.page.ts`, `projects/site/src/app/pages/docs/components/demos/toggle-switch-template.demo.{ts,html}`, `projects/site/src/content/docs/toggle-switch-template.txt`, `e2e/site/toggle-switch-docs.spec.ts`, `.changeset/toggle-switch-handle-template.md`
- **Interfaces:** `ToggleSwitchHandleContext` exported from `@medra.dev/ui`; `#handle` `TemplateRef<ToggleSwitchHandleContext>` content child on `ToggleSwitchComponent`.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
