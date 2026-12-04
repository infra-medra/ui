# Icon

**Capability:** `icon`
**ID prefix:** `ICO`
**Paths:** `projects/medra/ui/src/styles/tailwind-theme-medraui.css`, `projects/medra/ui/src/lib/icon/**`, `projects/medra/ui/src/lib/button/button.styles.ts`, `projects/medra/ui/src/lib/paginator/paginator.component.ts`

## Purpose

Provides `<med-icon>` and `provideIcons()` as the shared icon primitive for MedraUi, defaulting to Font Awesome CSS classes (`fa-solid fa-...`, `fa-regular fa-...`) while preserving generic SVG registration and direct SVG/FontAwesome object rendering.

## Requirements

### REQ ICO-001: Font Awesome CSS class default and rendering

`<med-icon>` SHALL render CSS font icon classes (`fontIcon` or `name` containing spaces or `fa-`/`pi-`/`ri-`/`bi-`/`ti-` prefixes, such as `fa-solid fa-xmark` or `fa-regular fa-star`) as an `<i>` element carrying `[--fa-display:inline-flex]`, `[--fa-width:1em]`, `inline-flex items-center justify-center`, `leading-none`, proportional font sizing matching any `size-*` class (or `--icon-size` when unset), the resolved font classes, and merged consumer `class`, and all internal MedraUi component icons SHALL default to Font Awesome CSS classes so components render icons without requiring `provideIcons()`.

#### Scenario ICO-001.S1: Font Awesome class via name

- **Given** `<med-icon name="fa-solid fa-xmark" />`
- **When** the component renders
- **Then** an `<i>` element with classes `fa-solid`, `fa-xmark`, `inline-flex`, `items-center`, `justify-center`, `leading-none`, `[--fa-display:inline-flex]`, and `[--fa-width:1em]` is rendered and no `<svg>` is rendered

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

### REQ ICO-003: IconField default icon sizing and clearance

`IconFieldIconDirective` (`[medIconFieldIcon]`) SHALL set `[--icon-size:1rem]` by default so projected `<med-icon>` instances render at `16px` (`1rem`) unless overridden by consumer `size-*` or `--icon-size` classes, leaving clear horizontal separation from input padding (`pl-8`/`pl-9`/`pl-10`).

#### Scenario ICO-003.S1: Default 16px icon size on medIconFieldIcon

- **Given** `<med-icon name="fa-solid fa-envelope" medIconFieldIcon />` inside `<med-icon-field>`
- **When** the component renders
- **Then** the `[medIconFieldIcon]` element carries `[--icon-size:1rem]` and renders the icon at `16px`

### REQ ICO-004: Proportional default icon size and button size scaling

The default `--icon-size` token in `tailwind-theme-medraui.css` and `IconComponent` fallback SHALL be `1rem` (`16px`), `buttonVariants` SHALL scope `--icon-size` per size (`sm`: `0.875rem`, `default`: `1rem`, `lg`: `1.25rem`), and `PaginatorComponent` navigation icons SHALL use `size-4`.

#### Scenario ICO-004.S1: Default icon size and button size icon scaling apply automatically

- **Given** a `<med-icon name="fa-regular fa-copy" />` with no explicit `size-*` class and buttons with `size="sm"`, `default`, and `size="lg"`
- **When** they are rendered
- **Then** the standalone icon uses `size-[var(--icon-size,1rem)]` and `text-[length:var(--icon-size,1rem)]`, and the buttons include `[--icon-size:0.875rem]`, `[--icon-size:1rem]`, and `[--icon-size:1.25rem]` respectively
