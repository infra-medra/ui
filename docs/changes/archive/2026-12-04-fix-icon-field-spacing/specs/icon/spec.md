# Delta: Icon

**Capability:** `icon`
**ID prefix:** `ICO`
**Paths:** `projects/medra/ui/src/lib/icon/**`, `projects/medra/ui/src/lib/icon-field/**`

## ADDED Requirements

### REQ ICO-003: IconField default icon sizing and clearance

`IconFieldIconDirective` (`[medIconFieldIcon]`) SHALL set `[--icon-size:1rem]` by default so projected `<med-icon>` instances render at `16px` (`1rem`) unless overridden by consumer `size-*` or `--icon-size` classes, leaving clear horizontal separation from input padding (`pl-8`/`pl-9`/`pl-10`).

#### Scenario ICO-003.S1: Default 16px icon size on medIconFieldIcon

- **Given** `<med-icon name="fa-solid fa-envelope" medIconFieldIcon />` inside `<med-icon-field>`
- **When** the component renders
- **Then** the `[medIconFieldIcon]` element carries `[--icon-size:1rem]` and renders the icon at `16px`
