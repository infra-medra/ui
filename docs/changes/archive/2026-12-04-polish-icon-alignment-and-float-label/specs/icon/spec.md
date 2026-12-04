# Delta: Icon

**Capability:** `icon`
**ID prefix:** `ICO`
**Paths:** `projects/medra/ui/src/lib/icon/**`, `projects/medra/ui/src/lib/icon-field/**`

## MODIFIED Requirements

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
