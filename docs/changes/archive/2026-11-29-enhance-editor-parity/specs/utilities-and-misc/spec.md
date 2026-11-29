# Delta: Utilities and Misc

**Capability:** `utilities-and-misc`
**ID prefix:** `UTL`

## ADDED Requirements

### REQ UTL-016: Editor model binding and Signal Forms

`EditorComponent` SHALL expose `value = model('')` so consumers can bind `[(value)]` and Angular Signal Forms `[formField]` while keeping `ControlValueAccessor` (`ngModel` and `FormControl`) and HTML sanitization synchronized.

#### Scenario UTL-016.S1: Two-way value model and Signal Forms

- **Given** a `med-editor` bound via `[(value)]` or `[formField]`
- **When** the user edits content or `value` is updated programmatically
- **Then** the rendered `contenteditable` DOM and bound `value` model stay synchronized

### REQ UTL-017: Editor read-only state

`EditorComponent` SHALL support `readonly` (`boolean`) so `contenteditable` is `"false"` and toolbar formatting actions are blocked while keeping `aria-readonly="true"` without disabled styling.

#### Scenario UTL-017.S1: Read-only mode blocks editing

- **Given** a `med-editor` with `[readonly]="true"`
- **When** it renders
- **Then** the editor surface has `contenteditable="false"` and `aria-readonly="true"`
