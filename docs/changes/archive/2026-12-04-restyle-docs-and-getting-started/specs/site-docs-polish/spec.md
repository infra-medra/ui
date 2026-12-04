# Delta: Site Docs Polish

**Capability:** `site-docs-polish`
**ID prefix:** `DOC`
**Paths:** `projects/site/src/app/app.ts`, `projects/site/src/app/shell/site-header.ts`, `projects/site/src/app/pages/docs.page.ts`, `projects/site/src/app/pages/docs/foundations/**`, `projects/site/src/app/pages/docs/getting-started/**`, `e2e/site/foundations.spec.ts`, `e2e/site/getting-started.spec.ts`

## Purpose

Ensures consistent `max-w-7xl mx-auto` centering across the docs shell and upgrades the remaining Foundations (`brand-identity`, `design-tokens`, `forms`, `overlays`, `i18n`) and Getting Started (`introduction`, `installation`, `quick-start`, `icons`) pages with clear, structured visual documentation.

## ADDED Requirements

### REQ DOC-001: Centered docs shell alignment matching Home

The docs shell (`docs.page.ts`), site header inner bar (`site-header.ts`), and footer inner bar (`app.ts`) SHALL constrain and center their content within `max-w-7xl mx-auto` so Foundations and Getting Started pages align horizontally with the Home page on wide desktop viewports.

#### Scenario DOC-001.S1: Docs container is horizontally centered on wide viewports

- **Given** a visitor opens `/docs/foundations/overview` at a 1440px viewport width
- **When** the page finishes rendering
- **Then** the docs shell container has symmetrical left and right margins matching `max-w-7xl mx-auto` with zero horizontal overflow

### REQ DOC-002: Restyled visual Foundations pages for Brand identity, Design tokens, Forms, Overlays, and Internationalization

The Foundations pages for `brand-identity`, `design-tokens`, `forms`, `overlays`, and `i18n` SHALL render structured visual sections (color/logo lockups, token reference cards, live `@medra.dev/ui` form validation/overlay/locale examples, and right-hand TOC links) inside `FoundationsLayoutComponent`.

#### Scenario DOC-002.S1: Remaining Foundations pages render structured sections and live examples

- **Given** a visitor navigates to `/docs/foundations/brand-identity`, `/docs/foundations/design-tokens`, `/docs/foundations/forms`, `/docs/foundations/overlays`, and `/docs/foundations/i18n`
- **When** each page loads
- **Then** each page displays its structured visual sections (`h2` section headings and interactive/visual cards) with HTTP 200 and zero console errors

### REQ DOC-003: Restyled Getting Started documentation pages

The Getting Started pages (`/docs/getting-started/introduction`, `/docs/getting-started/installation`, `/docs/getting-started/quick-start`, `/docs/getting-started/icons`) SHALL present clear step-by-step instructions, breadcrumbs, display headings, metadata chips, copyable code blocks, live `@medra.dev/ui` component previews where applicable, and Prev/Next navigation.

#### Scenario DOC-003.S1: Getting Started pages render clear step-by-step layout and navigation

- **Given** a visitor navigates through `/docs/getting-started/introduction`, `/docs/getting-started/installation`, `/docs/getting-started/quick-start`, and `/docs/getting-started/icons`
- **When** each page loads
- **Then** each page displays its `h1`, structured sections, code blocks, and Prev/Next navigation links with HTTP 200 and zero horizontal overflow
