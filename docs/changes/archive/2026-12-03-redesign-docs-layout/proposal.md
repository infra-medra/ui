# Proposal: redesign-docs-layout

## Why

On desktop viewports, the component documentation pages suffer from three layout ergonomics issues:
1. **Unconstrained right sidebar (`On this page`):** `<ul class="sticky top-24 ...">` has no `max-height` or internal `overflow-y-auto`, so long example lists (such as `DataTable` with 28+ examples) extend past the bottom of the viewport and force full-window scrolling to reach lower TOC items.
2. **Left sidebar initial clipping & non-sticky header:** Because `SiteHeader` scrolls away and `DocsLayout` applies `py-12` above `<aside>`, the left sidebar is pushed below the bottom of the viewport at `scrollY = 0` until the user scrolls down.
3. **Unconstrained center reading width & flat long-page navigation:** The main `<article>` stretches across ultra-wide viewports without a comfortable `max-width`, and long pages lack quick section navigation tabs, breadcrumbs, and a `Back to top` control.

## What Changes

Implement the **Option 2** documentation shell layout approved by the user:
1. **Sticky `SiteHeader` (`site-header.ts`):** Pin the top navigation bar (`sticky top-0 z-30`) with subtle backdrop blur and display a `⌘K` shortcut hint inside the `Search` button.
2. **Viewport-locked sidebars (`docs.page.ts`, `site-sidebar.ts`, `component-doc.ts`):**
   - Lock the left sidebar (`aside`) to `calc(100dvh - header)` starting directly below the sticky header (`top-20 max-h-[calc(100dvh-6rem)]`), with `Filter…` pinned at the top and independent vertical scroll + active pill styling on the component list.
   - Lock the right `On this page` `<nav>` to `max-h-[calc(100dvh-6rem)]` with independent `overflow-y-auto` on the anchor list, a continuous left track border with active brand indicator, and a pinned `↑ Back to top` button at the bottom of the sidebar.
3. **Modern `ComponentDocComponent` header & reading ergonomics (`component-doc.ts`):**
   - Add a `Components / <Group> / <Component>` breadcrumb above `<h1>`.
   - Constrain `<article>` to a comfortable `max-w-4xl` reading width while keeping the outer `app-docs-layout` container full-width.
   - Add clean horizontal underlined quick-jump tabs (`Examples`, `API reference`, `Accessibility`, `Theming`) with scroll-spy active state that smoothly scroll to each section while keeping all `#examples`, `#api-reference`, `#accessibility`, and `#theming` sections rendered in the DOM for existing E2E and anchor contracts.

## Scope

### In scope

- `projects/site/src/app/shell/site-header.ts`
- `projects/site/src/app/shell/site-sidebar.ts`
- `projects/site/src/app/pages/docs.page.ts`
- `projects/site/src/app/shared/component-doc.ts`
- Playwright E2E tests in `e2e/site/component-toc.spec.ts` / `e2e/site/layout.spec.ts` verifying viewport-locked right TOC scrolling, breadcrumb, quick-jump tabs, and `Back to top`.

### Out of scope

- Rewriting individual component `*.demo.ts` / `*.demo.html` files or `@medra.dev/ui` library components.
- Hiding `#api-reference` / `#accessibility` / `#theming` from the DOM (all sections remain rendered to preserve `SITE-013`, `SITE-021`, and per-component doc E2E tests).

## Track

**Track:** fast
**Rationale:** Site shell and documentation layout enhancement confined to 4 files in `projects/site/src/app/` and Playwright layout/TOC tests, with no `@medra.dev/ui` public API changes.
**Security:** not-relevant
**Security rationale:** Pure Angular template, Tailwind CSS layout, and scroll-position UI updates; no user input parsing, auth, network, or new dependencies.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|

## Impact

- **Code:** `projects/site/src/app/shell/site-header.ts`, `projects/site/src/app/shell/site-sidebar.ts`, `projects/site/src/app/pages/docs.page.ts`, `projects/site/src/app/shared/component-doc.ts`, `e2e/site/layout.spec.ts`, `e2e/site/component-toc.spec.ts`.
- **Interfaces:** None (`@medra.dev/ui` unchanged).
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
