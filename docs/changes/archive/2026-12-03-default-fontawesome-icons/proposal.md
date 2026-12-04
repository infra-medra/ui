# Proposal: default-fontawesome-icons

## Why

MedraUi currently ships Heroicons as its default icon library (`heroicons` devDependency, `hero*Icons` exports, and Heroicons-specific internal names like `x-mark`, `bars-3`, and `funnel`), requiring every consumer to register Heroicons via `provideIcons()` before components render icons. Switching the default across `@medra.dev/ui`, the documentation site, and the showcase app to Font Awesome CSS/CDN classes (`fa-solid fa-...`, `fa-regular fa-...`) while removing the bundled `heroicons` dependency removes that boilerplate and standardizes every internal icon on Font Awesome, while preserving generic SVG and `provideIcons()` support in `<med-icon>`.

## What Changes

- Remove the `heroicons` devDependency, `generate:icons` script, `projects/medra/ui/tools/generate-icons.mjs`, generated `projects/medra/ui/src/lib/icon/icons/{outline,solid,mini,micro}.ts`, and the `heroOutlineIcons`, `heroSolidIcons`, `heroMiniIcons`, and `heroMicroIcons` exports from `@medra.dev/ui`.
- Standardize all internal `<med-icon>` usages and default icon inputs across `@medra.dev/ui` components (including `MESSAGE_SEVERITY_ICON`, `Accordion`, `AutoComplete`, `Avatar`, `Breadcrumb`, `Carousel`, `CascadeSelect`, `Checkbox`, `Chip`, `ConfirmDialog`, `ConfirmPopup`, `DataTable`, `DataView`, `DatePicker`, `Dialog`, `Drawer`, `Editor`, `Fieldset`, `FileUpload`, `Galleria`, `Image`, `ImageCompare`, `ImagePreview`, `InlineMessage`, `Inplace`, `InputNumber`, `Listbox`, `MegaMenu`, `Menubar`, `Message`, `MultiSelect`, `OrderList`, `OrganizationChart`, `Paginator`, `Panel`, `PanelMenu`, `Password`, `PickList`, `Rating`, `Select`, `SelectPanel`, `SpeedDial`, `SplitButton`, `Stepper`, `Steps`, `Tabs`, `TieredMenu`, `Tree`, `TreeSelect`, `TreeTable`) on Font Awesome CSS classes (`fa-solid fa-...`, `fa-regular fa-...`).
- Keep `<med-icon>` support for `provideIcons()`, custom SVG strings, `CustomIconData`, and `FontAwesomeIconDefinition` objects so consumers who register custom SVG sets (including Heroicons) continue to work.
- Configure Font Awesome 7 CSS CDN (`7.3.1`) in `projects/site/index.html` and `projects/showcase/src/index.html`, remove `hero*Icons` `provideIcons()` registrations from `projects/site/src/app/app.config.ts` and `projects/showcase/src/app/app.config.ts`, and update all site demos, showcase templates, and getting-started/component documentation to use Font Awesome 7 CSS classes as the default.
- Update unit tests (`projects/medra/ui/src/**/*.spec.ts`, `projects/showcase/src/app/app.spec.ts`) and Playwright E2E tests (`e2e/site/*.spec.ts`) to reflect Font Awesome CSS class defaults and verify real-browser rendering.

## Scope

### In scope

- Removing `heroicons` dependency, generator script, and `hero*Icons` public exports from `@medra.dev/ui`
- Migrating all `@medra.dev/ui` component internal `<med-icon>` names and default icon inputs to Font Awesome CSS classes (`fa-solid fa-...`, `fa-regular fa-...`), plus ensuring `<med-icon>` sizes `<i>` font icons cleanly with `--icon-size` / utility classes
- Updating `projects/site` (`index.html`, `app.config.ts`, `getting-started/icons`, `docs/index.page.ts`, `code-block.ts`, all demos and doc prose) and `projects/showcase` (`app.config.ts`, `app.html`) to use Font Awesome CDN by default
- Updating unit and Playwright E2E suites for the new default

### Out of scope

- Bundling `@fortawesome/fontawesome-free` or `@fortawesome/free-solid-svg-icons` as npm runtime dependencies of `@medra.dev/ui` (Font Awesome is loaded via CDN CSS by default, keeping 0 KB icon payload in the library bundle)
- Bumping `@medra.dev/ui` major version (no Angular major baseline change; Article X)

## Track

**Track:** full
**Rationale:** Modifies `@medra.dev/ui` public exports (`hero*Icons` removal) and updates internal icon contracts across multiple component capabilities, documentation, showcase, and E2E suites.
**Security:** not-relevant
**Security rationale:** Only changes icon class defaults, static CDN stylesheet link in the docs site, and build-time icon exports; no auth, user input sanitization changes, or secrets involved.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `icon` | new | — |

## Impact

- **Code:** `package.json`, `projects/medra/ui/src/public-api.ts`, `projects/medra/ui/src/lib/icon/**`, `projects/medra/ui/tools/generate-icons.mjs`, component templates/inputs across `projects/medra/ui/src/lib/**`, `projects/site/**`, `projects/showcase/**`, `e2e/site/**`
- **Interfaces:** Removes `heroOutlineIcons`, `heroSolidIcons`, `heroMiniIcons`, `heroMicroIcons` exports from `@medra.dev/ui`; changes default `name` / icon input string values on internal `<med-icon>` usages from Heroicons names to Font Awesome CSS classes (`fa-solid fa-...`, `fa-regular fa-...`).
- **Data:** None.
- **Dependencies:** Removes `heroicons` devDependency from root `package.json`.

## Open Questions

None.
