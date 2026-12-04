# Delta: Utilities and Misc

**Capability:** `utilities-and-misc`
**ID prefix:** `UTL`

## ADDED Requirements

### REQ UTL-015: FileUpload model binding and Signal Forms

`FileUploadComponent` SHALL expose `value = model<File[]>([])` so consumers can bind `[(value)]` and Angular Signal Forms `[formField]` while keeping `ControlValueAccessor` (`ngModel` and `FormControl`) synchronized.

#### Scenario UTL-015.S1: Two-way value model and Signal Forms

- **Given** a `med-file-upload` bound via `[(value)]` or `[formField]`
- **When** files are selected or removed, or `value` is updated programmatically
- **Then** the pending file list and bound `value` model stay synchronized
