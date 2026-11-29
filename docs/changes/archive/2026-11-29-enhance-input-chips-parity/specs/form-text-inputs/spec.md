# Delta: Form Text Inputs

**Capability:** `form-text-inputs`
**ID prefix:** `TXT`

## ADDED Requirements

### REQ TXT-022: InputChips model binding and Signal Forms

`InputChipsComponent` SHALL expose `value = model<readonly string[]>([])` so consumers can bind `[(value)]` and Angular Signal Forms `[formField]` while keeping `ControlValueAccessor` (`ngModel` and `FormControl`) synchronized.

#### Scenario TXT-022.S1: Two-way value model and Signal Forms

- **Given** a `med-input-chips` bound via `[(value)]` or `[formField]`
- **When** chips are added or removed, or `value` is updated programmatically
- **Then** the rendered chip list and bound `value` model stay synchronized
