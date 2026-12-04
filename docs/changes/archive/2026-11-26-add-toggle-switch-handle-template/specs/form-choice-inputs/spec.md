# Delta: form-choice-inputs

**Capability:** `form-choice-inputs`

## ADDED Requirements

### REQ CHO-099: ToggleSwitch custom handle template

`ToggleSwitchComponent` SHALL support an optional `<ng-template #handle let-checked="checked">` content child that renders inside the switch thumb with `{ $implicit: boolean, checked: boolean }` context.

#### Scenario CHO-099.S1: Custom handle template renders and updates on toggle

- **Given** a `<med-toggle-switch>` with `<ng-template #handle let-checked="checked">`
- **When** the switch is unchecked and then toggled to checked
- **Then** the custom handle content renders inside the thumb with `checked` equal to `false` initially and `true` after toggling
