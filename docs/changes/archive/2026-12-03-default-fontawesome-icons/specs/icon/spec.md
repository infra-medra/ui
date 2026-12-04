# Delta: Icon

**Capability:** `icon`
**ID prefix:** `ICO`
**Paths:** `projects/medra/ui/src/lib/icon/**`, `projects/medra/ui/src/lib/icon-field/**`

## Purpose

Provides `<med-icon>` and `provideIcons()` as the shared icon primitive for MedraUi, defaulting to Font Awesome CSS classes (`fa-solid fa-...`, `fa-regular fa-...`) while preserving generic SVG registration and direct SVG/FontAwesome object rendering.

## ADDED Requirements

### REQ ICO-001: Font Awesome CSS class default and rendering

`<med-icon>` SHALL render CSS font icon classes (`fontIcon` or `name` containing spaces or `fa-`/`pi-`/`ri-`/`bi-`/`ti-` prefixes, such as `fa-solid fa-xmark` or `fa-regular fa-star`) as an `<i>` element carrying the resolved font classes and merged consumer `class`, and all internal MedraUi component icons SHALL default to Font Awesome CSS classes so components render icons without requiring `provideIcons()`.

#### Scenario ICO-001.S1: Font Awesome class via name

- **Given** `<med-icon name="fa-solid fa-xmark" />`
- **When** the component renders
- **Then** an `<i>` element with classes `fa-solid` and `fa-xmark` is rendered and no `<svg>` is rendered

#### Scenario ICO-001.S2: Font Awesome class via fontIcon

- **Given** `<med-icon fontIcon="fa-regular fa-star" class="text-amber-500" />`
- **When** the component renders
- **Then** an `<i>` element with `fa-regular`, `fa-star`, and `text-amber-500` is rendered

#### Scenario ICO-001.S3: Accessibility attributes on font icons

- **Given** `<med-icon name="fa-solid fa-check" />` without `ariaLabel`, and `<med-icon name="fa-solid fa-check" ariaLabel="Done" />`
- **When** both render
- **Then** the unlabeled icon has `aria-hidden="true"` and no `role`, while the labeled icon has `role="img"` and `aria-label="Done"`

### REQ ICO-002: Generic SVG and provideIcons support

`<med-icon>` and `provideIcons()` SHALL support custom SVG strings, `CustomIconData`, and `FontAwesomeIconDefinition` objects registered via `MED_ICONS` or passed via `[icon]`, with `provideIcons()` taking precedence over CSS font class detection when a matching icon is registered. `@medra.dev/ui` SHALL NOT bundle or export `heroicons` sets (`heroOutlineIcons`, `heroSolidIcons`, `heroMiniIcons`, `heroMicroIcons`).

#### Scenario ICO-002.S1: Registered SVG overrides font class

- **Given** `provideIcons({ outline: { 'fa-solid fa-check': '<path d="M5 13l4 4L19 7"/>' } })` and `<med-icon name="fa-solid fa-check" />`
- **When** the component renders
- **Then** an `<svg>` element containing the registered `<path>` is rendered instead of `<i>`

#### Scenario ICO-002.S2: Unregistered SVG name shows placeholder

- **Given** `<med-icon name="nonexistent-icon" />` with no matching `provideIcons()` entry
- **When** the component renders
- **Then** an `<svg>` dashed placeholder `<rect stroke-dasharray="3 2">` is rendered and a console warning is emitted
