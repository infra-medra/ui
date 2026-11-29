# Delta: Form Choice Inputs

**Capability:** `form-choice-inputs`
**ID prefix:** `CHO`

## ADDED Requirements

### REQ CHO-101: ToggleButton model binding and Signal Forms

`ToggleButtonComponent` SHALL expose `checked = model(false)` so consumers can bind `[(checked)]` and Angular Signal Forms `[formField]` while keeping `ControlValueAccessor` (`ngModel` and `FormControl`) synchronized.

#### Scenario CHO-101.S1: Two-way checked model and Signal Forms

- **Given** a `med-toggle-button` bound via `[(checked)]` or `[formField]`
- **When** the user clicks the button or `checked` is updated programmatically
- **Then** `aria-pressed`, label, styling, and the bound `checked` model stay synchronized
