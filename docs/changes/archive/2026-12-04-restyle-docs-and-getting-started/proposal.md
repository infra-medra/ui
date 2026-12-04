# Proposal: restyle-docs-and-getting-started

## Why

While Home and the first batch of Foundations pages (`Overview`, `Color`, `Shape & elevation`, `Theming & dark mode`, `Accessibility`) now share a polished editorial layout, five Foundations pages (`Brand identity`, `Design tokens`, `Forms`, `Overlays`, `Internationalization`) and all four `Getting started` pages (`Introduction`, `Installation`, `Quick start`, `Icons`) still render plain markdown, and the docs shell (`docs.page.ts`) is left-aligned instead of centered like Home. Centering the docs container and upgrading these remaining pages will deliver a cohesive, clear documentation experience across the entire site.

## What Changes

- Center the docs shell (`docs.page.ts`), header inner container (`site-header.ts`), and footer inner container (`app.ts`) using `mx-auto max-w-7xl` so Foundations, Getting started, Components, and Home share the same horizontal alignment.
- Upgrade `brand-identity`, `design-tokens`, `forms`, `overlays`, and `i18n` in `FoundationsVisualPagesComponent` (or dedicated visual components) with structured cards, live `@medra.dev/ui` demonstrations, token tables, and clear Do/Don't or pattern references.
- Restyle `Introduction`, `Installation`, `Quick start`, and `Icons` in `projects/site/src/app/pages/docs/getting-started/` with a shared editorial layout (breadcrumbs, display `h1`, lead summary, metadata chips, clear step-by-step instructions, interactive `@medra.dev/ui` examples, and Prev/Next navigation).

## Scope

### In scope

- `projects/site/src/app/app.ts`, `projects/site/src/app/shell/site-header.ts`, `projects/site/src/app/pages/docs.page.ts` for `max-w-7xl mx-auto` alignment.
- `projects/site/src/app/pages/docs/foundations/foundations-visual-pages.component.ts` (and/or dedicated Foundations subcomponents) for `brand-identity`, `design-tokens`, `forms`, `overlays`, `i18n`.
- `projects/site/src/app/pages/docs/getting-started/` (`introduction.page.ts`, `installation.page.ts`, `quick-start.page.ts`, `icons.page.ts`, and shared layout helper).
- Playwright e2e tests in `e2e/site/getting-started.spec.ts` and `e2e/site/foundations.spec.ts`.

### Out of scope

- Modifying `@medra.dev/ui` library components or `ComponentDoc` layout.

## Track

**Track:** fast
**Rationale:** Documentation site layout alignment and page restyling within `projects/site`; no library component API or architecture changes.
**Security:** not-relevant
**Security rationale:** Static/SSR Angular documentation templates and local interactive component demos; no auth, persistence, or untrusted input handling.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `site-docs-polish` | new | DOC-001, DOC-002, DOC-003 |

## Impact

- **Code:** `projects/site/src/app/app.ts`, `projects/site/src/app/shell/site-header.ts`, `projects/site/src/app/pages/docs.page.ts`, `projects/site/src/app/pages/docs/foundations/`, `projects/site/src/app/pages/docs/getting-started/`, `e2e/site/foundations.spec.ts`, `e2e/site/getting-started.spec.ts`
- **Interfaces:** None.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
