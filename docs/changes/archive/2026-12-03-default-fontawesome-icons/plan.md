# Plan: default-fontawesome-icons

## Summary

Remove the `heroicons` devDependency, `projects/medra/ui/tools/generate-icons.mjs`, generated `projects/medra/ui/src/lib/icon/icons/{outline,solid,mini,micro}.ts`, and the `heroOutlineIcons`/`heroSolidIcons`/`heroMiniIcons`/`heroMicroIcons` exports from `projects/medra/ui/src/public-api.ts`, while keeping `provideIcons()`, `CustomIconData`, `FontAwesomeIconDefinition`, and generic SVG rendering in `IconComponent`. Migrate all internal `<med-icon>` usages, `MESSAGE_SEVERITY_ICON`, and default icon inputs across `@medra.dev/ui` components to Font Awesome 7 CSS classes (`fa-solid fa-...`, `fa-regular fa-...`) so components render icons out of the box with Font Awesome 7 CSS loaded. Update `projects/site/index.html` and `projects/showcase/src/index.html` to load Font Awesome 7.3.1 CSS from cdnjs, remove `hero*Icons` `provideIcons()` calls from both `app.config.ts` files, update all site demos, showcase templates, and getting-started/component documentation, and update unit and Playwright E2E suites.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Modern Angular only | pass | All touched components remain standalone with signal inputs/computed; no NgModule or zone.js reliance added. |
| II | Self-contained styling and class override | pass | `IconComponent` merges consumer `class` via `mergeClasses` on both `<i>` and `<svg>` and preserves token/dark-mode styling. |
| III | Shared primitives first | pass | All components continue to use `<med-icon>` (`IconComponent`) as the shared icon primitive. |
| IV | Form controls follow the CVA contract | n/a | No ControlValueAccessor contract behavior is altered; only internal `<med-icon>` names in form wrappers change. |
| V | Test-first, with real-browser verification | pass | `ICO-001` and `ICO-002` scenarios map to Jest unit specs in `icon.component.spec.ts` and real-browser Playwright checks in `e2e/site/`. |
| VI | Accessibility and keyboard operation | pass | `IconComponent` preserves `aria-hidden="true"` for decorative icons and `role="img"` + `aria-label` when `ariaLabel` is set. |
| VII | Original work, in English | pass | All code, docs, demos, specs, and tests added or modified are original and written in English. |
| VIII | Text through inputs, not a translation service | pass | All icon inputs remain plain string/object inputs with English/Font Awesome defaults; no translation service added. |
| X | Version follows the Angular major | pass | `@medra.dev/ui` major version and Angular peer ranges remain unchanged. |
| XI | Tests assert every clause of the scenario they cover | pass | Unit tests tagged with `ICO-001.S1..S3` and `ICO-002.S1..S2` assert each Given/Then clause explicitly. |
| XII | The publish job never builds | pass | Release workflows are untouched. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/icon/icon.component.spec.ts` and `npm test` (full unit suite), plus `npx playwright test --project=site`
- **Framework:** Jest (`@testing-library/angular`) and Playwright

| Scenario | Level | Test location |
|---|---|---|
| `ICO-001.S1` | unit | `projects/medra/ui/src/lib/icon/icon.component.spec.ts` |
| `ICO-001.S2` | unit | `projects/medra/ui/src/lib/icon/icon.component.spec.ts` |
| `ICO-001.S3` | unit | `projects/medra/ui/src/lib/icon/icon.component.spec.ts` |
| `ICO-002.S1` | unit | `projects/medra/ui/src/lib/icon/icon.component.spec.ts` |
| `ICO-002.S2` | unit | `projects/medra/ui/src/lib/icon/icon.component.spec.ts` |
| Site & component icon rendering | e2e | `e2e/site/*.spec.ts` |

## Migration Architecture

1. **IconComponent (`projects/medra/ui/src/lib/icon/icon.component.ts`):**
   - Extend `isFontClassString` prefix check to `/^(fa|pi|ri|bi|ti)-/` alongside space-separated class strings.
   - Ensure `<i>` font icons respect `--icon-size` and size classes cleanly (e.g. `inline-flex items-center justify-center leading-none` with merged `this.class()`), and verify sizing in components that set `--icon-size` or `size-*` classes (`Message`, `InlineMessage`, `Avatar`, `Rating`, `Image`, `DataTable`, etc.).
   - Keep `findIconInSets` lookup ahead of `isFontClassString` so consumers registering custom SVG overrides via `provideIcons()` still take precedence.
2. **Heroicons Removal (`package.json`, `projects/medra/ui/`):**
   - Remove `"heroicons"` from `package.json` `devDependencies` and `"generate:icons"` from `scripts`.
   - Delete `projects/medra/ui/tools/generate-icons.mjs` and `projects/medra/ui/src/lib/icon/icons/{outline,solid,mini,micro}.ts`.
   - Remove `heroOutlineIcons`, `heroSolidIcons`, `heroMiniIcons`, `heroMicroIcons` exports from `projects/medra/ui/src/public-api.ts`.
3. **Internal Component Migration (`projects/medra/ui/src/lib/**`):**
   - Update `MESSAGE_SEVERITY_ICON` (`info` -> `fa-solid fa-circle-info`, `success` -> `fa-solid fa-circle-check`, `warn` -> `fa-solid fa-triangle-exclamation`, `danger` -> `fa-solid fa-circle-xmark`, `secondary` -> `fa-solid fa-comment-dots`, `contrast` -> `fa-solid fa-bullhorn`).
   - Update all component templates and default `input()` icon values (`chevron-down` -> `fa-solid fa-chevron-down`, `x-mark` -> `fa-solid fa-xmark`, `bars-3` -> `fa-solid fa-bars`, `pencil-square` -> `fa-solid fa-pen-to-square`, `funnel` -> `fa-solid fa-filter`, `arrow-path` -> `fa-solid fa-arrows-rotate`, `magnifying-glass` -> `fa-solid fa-magnifying-glass`, `magnifying-glass-plus` -> `fa-solid fa-magnifying-glass-plus`, `magnifying-glass-minus` -> `fa-solid fa-magnifying-glass-minus`, `photo` -> `fa-regular fa-image`, `cloud-arrow-up` -> `fa-solid fa-cloud-arrow-up`, `arrows-pointing-in` -> `fa-solid fa-compress`, `arrows-pointing-out` -> `fa-solid fa-expand`, `arrows-up-down` -> `fa-solid fa-arrows-up-down`, `list-bullet` -> `fa-solid fa-list-ul`, `numbered-list` -> `fa-solid fa-list-ol`, `arrow-uturn-left` -> `fa-solid fa-rotate-left`, `arrow-uturn-right` -> `fa-solid fa-rotate-right`, `chevron-double-left/right/up/down` -> `fa-solid fa-angles-left/right/up/down`, `star` -> `fa-solid fa-star` / `fa-regular fa-star`, etc.).
4. **Site & Showcase (`projects/site/`, `projects/showcase/`):**
   - Add `<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.3.1/css/all.min.css" crossorigin="anonymous" referrerpolicy="no-referrer" />` to `projects/site/index.html` and update `projects/showcase/src/index.html` from `6.5.2` to `7.3.1`.
   - Remove `hero*Icons` imports and `provideIcons(...)` calls from `projects/site/src/app/app.config.ts` and `projects/showcase/src/app/app.config.ts`.
   - Update `projects/site/src/app/shared/code-block.ts`, `projects/site/src/app/pages/docs/index.page.ts`, `projects/site/src/app/pages/docs/getting-started/icons.page.ts`, all `projects/site/src/app/pages/docs/components/demos/*.demo.{html,ts}`, `projects/site/src/content/docs/*.txt`, and `projects/showcase/src/app/app.html` to use Font Awesome 7 CSS classes.
5. **Unit & E2E Tests:**
   - Add `ICO-001` / `ICO-002` tests to `icon.component.spec.ts` and update affected component unit specs and `e2e/site/*.spec.ts` selectors from Heroicons names/SVGs to Font Awesome `<i>` classes.

## Decisions

### D-01: Font Awesome 7.3.1 CDN CSS classes as the default

**Choice:** Use Font Awesome 7.3.1 CSS classes (`fa-solid fa-...`, `fa-regular fa-...`) via cdnjs in `site` and `showcase`, and as default `<med-icon>` `name`/input values across `@medra.dev/ui`.
**Alternatives:** Bundling `@fortawesome/free-solid-svg-icons` JS/SVG packages as npm dependencies or shipping generated Font Awesome TS icon maps.
**Rationale:** Keeps `@medra.dev/ui` bundle overhead at 0 KB for icons while allowing every component to render icons immediately with a single Font Awesome 7 CSS `<link>`.

### D-02: Migrate internal component icon names directly to Font Awesome classes

**Choice:** Replace Heroicons-specific internal names (`x-mark`, `bars-3`, `funnel`, etc.) in `@medra.dev/ui` templates and default inputs with standard Font Awesome CSS classes (`fa-solid fa-xmark`, `fa-solid fa-bars`, `fa-solid fa-filter`, etc.).
**Alternatives:** Maintaining an internal Heroicons-to-FontAwesome alias map inside `IconComponent`.
**Rationale:** Enforces a single, unambiguous icon naming standard across the library, demos, and documentation without hidden translation tables.

### D-03: Remove `heroicons` package and `hero*Icons` exports while keeping `provideIcons()`

**Choice:** Remove `heroicons` from `package.json` and remove `heroOutlineIcons`, `heroSolidIcons`, `heroMiniIcons`, and `heroMicroIcons` from `public-api.ts`, while keeping `provideIcons()`, `CustomIconData`, `FontAwesomeIconDefinition`, and SVG string support in `IconComponent`.
**Alternatives:** Keeping `hero*Icons` exported or removing `provideIcons()` altogether.
**Rationale:** Eliminates the Heroicons dependency and ~580 KB of generated icon files from the repo while preserving full extensibility for consumers who want to register Heroicons or custom SVGs.
