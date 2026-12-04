# Delta: Form Text Inputs

**Capability:** `form-text-inputs`
**ID prefix:** `TXT`

## ADDED Requirements

### REQ TXT-020: Password model binding and Signal Forms

`PasswordComponent` SHALL expose `value = model('')` so consumers can bind `[(value)]` and Angular Signal Forms `[formField]` while keeping `ControlValueAccessor` (`ngModel` and `FormControl`) synchronized.

#### Scenario TXT-020.S1: Two-way value model and Signal Forms

- **Given** a `med-password` bound via `[(value)]` or `[formField]`
- **When** the user types a password or clears it
- **Then** the bound `value` model updates immediately and programmatic updates reflect in the native `<input>`

### REQ TXT-021: Password feedback panel header and footer templates

`PasswordComponent` SHALL project optional `#header` and `#footer` `TemplateRef`s into `PasswordFeedbackPanelComponent` when `feedback` is enabled.

#### Scenario TXT-021.S1: Custom feedback header and footer templates

- **Given** a `med-password` with `[feedback]="true"` and `<ng-template #header>` / `<ng-template #footer>` children
- **When** the user focuses the password input
- **Then** the feedback overlay panel (`role="status"`) renders both the custom header and footer templates alongside the strength meter
