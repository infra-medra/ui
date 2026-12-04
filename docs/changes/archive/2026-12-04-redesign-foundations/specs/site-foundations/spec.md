# Delta: Site Foundations

**Capability:** `site-foundations`
**ID prefix:** `FND`
**Paths:** `projects/site/src/app/nav/site-nav.ts`, `projects/site/src/app/shell/site-sidebar.ts`, `projects/site/src/app/pages/docs/foundations/**`, `e2e/site/foundations.spec.ts`

## Purpose

Defines the MedraUi Foundations documentation section (`/docs/foundations/*`), providing visual design language references, interactive color and token inspection, and a live brand-color theming playground that generates copyable CSS overrides.

## ADDED Requirements

### REQ FND-001: Grouped Foundations navigation and prerendered pages

The Foundations section SHALL organize navigation into `Foundations` (`overview`), `Brand` (`brand-identity`), `Design language` (`color`, `typography`, `spacing`, `shape-elevation`, `motion`, `iconography`), `Theming` (`design-tokens`, `theming`), and `Principles` (`accessibility`, `forms`, `overlays`, `i18n`), rendering every route cleanly via SSR and client navigation with zero hydration errors or horizontal overflow.

#### Scenario FND-001.S1: All Foundations routes render with sidebar groups

- **Given** a visitor navigates to `/docs/foundations/overview`
- **When** each Foundations route in the sidebar is visited
- **Then** the sidebar displays the grouped Foundations links and every route returns HTTP 200 with a visible `h1` heading

### REQ FND-002: Interactive Color ramp and token copy

The Color foundations page (`/docs/foundations/color`) SHALL display the 11-step `brand` ramp (`50`–`950`), `Utility | CSS variable | Hex` format switcher, click-to-copy swatch feedback, severity ramp previews, and light/dark surface contrast tables.

#### Scenario FND-002.S1: Switching format and clicking a brand swatch copies the formatted token

- **Given** a visitor is on `/docs/foundations/color`
- **When** the visitor switches the format toggle to `CSS variable` and clicks the `500` brand swatch
- **Then** the swatch shows copied feedback for `--color-brand-500`

### REQ FND-003: Live brand-color theming playground and CSS generator

The Theming & dark mode page (`/docs/foundations/theming`) SHALL provide an interactive playground with preset Tailwind brand palettes and a custom color picker that derives a full `50`–`950` `--color-brand-*` ramp, updates live `@medra.dev/ui` preview components in Light/Dark/Both modes, supports `:root` vs `.my-theme` scope and radius presets, and displays the exact CSS overrides to copy.

#### Scenario FND-003.S1: Selecting a preset palette or custom color updates preview and generated CSS

- **Given** a visitor is on `/docs/foundations/theming`
- **When** the visitor selects a different brand preset (e.g., Indigo) or enters a custom hex color in the color picker
- **Then** the generated CSS block updates to show all `--color-brand-50` through `--color-brand-950` variables for that color and the live preview reflects the new brand tint
