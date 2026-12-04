# Plan: add-toggle-switch-handle-template

## Summary

Add `<ng-template #handle let-checked="checked">` support (`handleTemplate` content child + `ToggleSwitchHandleContext` exported in `public-api.ts`), unit tests, TSDoc, changeset (`minor`), and the `Template` (`example-template`) docs section + E2E coverage.

## Constitution Check

| Article | Gate | Result | Note |
| --- | --- | --- | --- |
| I | Standalone & signal APIs | pass | Uses Angular `contentChild` + `NgTemplateOutlet` standalone/signal API |
| II | Design tokens & CVA | pass | Preserves existing CVA and `mergeClasses` styling |
| III | Shared wrappers | pass | No new overlays or private icon wrappers |
| IV | CVA & field states | pass | Existing `ControlValueAccessor` and field states preserved |
| V | TDD & real-browser | pass | `T001 [TEST]` unit test before `T002`; Playwright verifies `example-template` |
| VI | Accessibility | pass | Thumb retains `aria-hidden="true"`, native `<input role="switch">` unchanged |
| VII | Originality & English | pass | All code, TSDoc, prose, demos, and tests written in English |
| VIII | Overridable UI strings | n/a | No new internal UI strings added |
| X | Versioning & changeset | pass | Adds `.changeset/toggle-switch-handle-template.md` (`minor`) |
| XI | Scenario assertions | pass | Unit and Playwright tests assert custom handle rendering |
| XII | No extra deps | pass | No external dependencies added |

## Complexity Tracking

None.

## Test Strategy

| Scenario | Level | Test File |
| --- | --- | --- |
| `CHO-099.S1` | Unit (Jest) | `projects/medra/ui/src/lib/toggle-switch/toggle-switch.component.spec.ts` |

- **E2E (`e2e/site/toggle-switch-docs.spec.ts`):** verify `example-template` section, TOC link, and custom handle rendering in Chromium.

## Architecture

1. `projects/medra/ui/src/lib/toggle-switch/toggle-switch.component.ts`: export `ToggleSwitchHandleContext`, add `handleTemplate = contentChild<TemplateRef<ToggleSwitchHandleContext>>('handle')`, render via `NgTemplateOutlet` inside the thumb `<span>`.
2. `projects/medra/ui/src/public-api.ts`: export `ToggleSwitchHandleContext`.
3. `projects/site/src/app/pages/docs/components/toggle-switch.page.ts`: add `example-template` to `EXAMPLES` and render `ToggleSwitchTemplateDemo`.

## Decisions

- Use `#handle` template name to match PrimeNG ToggleSwitch API.
