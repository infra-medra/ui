# Delta: Site Home

**Capability:** `site-home`
**ID prefix:** `HOM`
**Paths:** `projects/site/src/app/pages/index.page.ts`, `e2e/site/home.spec.ts`

## Purpose

Defines the MedraUi marketing and documentation landing page (`/`), showcasing live interactive `@medra.dev/ui` components, accessibility engineering, Tailwind v4 customization, and direct navigation to docs.

## ADDED Requirements

### REQ HOM-001: Redesigned MedraUi landing page with live interactive components

The home page (`/`) SHALL present the split hero with live interactive `@medra.dev/ui` components, copyable install bar, 4-stat strip, differentiators bento grid, dark accessibility showcase band, Tailwind customization split, support strip, component category grid, and final CTA banner, with zero SSR hydration errors and zero horizontal overflow on desktop and mobile viewports.

#### Scenario HOM-001.S1: Hero, live controls, and sections render cleanly

- **Given** a visitor navigates to `/`
- **When** the page loads
- **Then** the hero headline, `Get started` and `Browse components` links, live `Workspace settings` interactive controls, differentiators grid, accessibility showcase, category grid, and final CTA render with zero console/hydration errors and zero horizontal overflow

#### Scenario HOM-001.S2: Interactive Workspace controls and install copy work

- **Given** the visitor is on `/`
- **When** the visitor clicks the install `Copy` button and toggles a live control (`SelectButton` plan or `Checkbox`)
- **Then** the copy button reflects copied state and the live component state updates
