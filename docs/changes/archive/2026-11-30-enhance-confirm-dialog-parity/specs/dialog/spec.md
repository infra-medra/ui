# Delta: Dialog

**Capability:** `dialog`

## ADDED Requirements

### REQ DLD-008: Dialog role and description

`DialogService.open()` SHALL set the shell's `role` from the `role` option, `dialog` by default or `alertdialog`, and SHALL set `aria-describedby` to the `ariaDescribedBy` option when given and omit it otherwise.

#### Scenario DLD-008.S1: Alert dialog with a description

- **Given** a dialog opened with `role` "alertdialog" and `ariaDescribedBy` "summary"
- **When** it is rendered
- **Then** the shell has `role="alertdialog"` and `aria-describedby="summary"`

#### Scenario DLD-008.S2: Defaults

- **Given** a dialog opened without `role` or `ariaDescribedBy`
- **When** it is rendered
- **Then** the shell has `role="dialog"` and no `aria-describedby`
