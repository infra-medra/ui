# Delta: Form Choice Inputs

**Capability:** `form-choice-inputs`
**ID prefix:** `CHO`

## ADDED Requirements

### REQ CHO-100: ColorPicker model binding and Signal Forms

`ColorPickerComponent` SHALL expose `value = model('#000000')` so consumers can bind `[(value)]` and Angular Signal Forms `[formField]` while keeping `ControlValueAccessor` (`ngModel` and `FormControl`) and `format` (`'hex' | 'rgb' | 'hsb'`) synchronized.

#### Scenario CHO-100.S1: Two-way value model and Signal Forms

- **Given** a `med-color-picker` bound via `[(value)]` or `[formField]`
- **When** the bound value is initialized or updated, or a color is committed from the picker panel
- **Then** the swatch background reflects the bound color and `value` updates with the formatted string
