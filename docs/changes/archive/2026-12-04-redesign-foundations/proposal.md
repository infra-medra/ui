# Proposal: redesign-foundations

## Why

The Foundations section of the documentation site currently renders plain markdown files with no visual demonstrations, no interactive token inspection, and no live theming tool to show how to replace the default `teal` brand color. Users evaluating or adopting MedraUi need a visual, interactive Foundations experience that explains design tokens, color ramps, shape/elevation, accessibility guarantees, and provides a live brand-color generator that outputs the exact CSS overrides required.

## What Changes

- Restructure Foundations navigation in `site-nav.ts` into five groups (`Foundations`, `Brand`, `Design language`, `Theming`, `Principles`) adding `Overview`, `Color`, `Typography`, `Spacing`, `Shape & elevation`, `Motion`, and `Iconography` alongside all existing Foundations slugs.
- Redesign Foundations pages with a shared editorial layout (breadcrumbs, Space Grotesk display title, lead summary, metadata chips, interactive/visual sections, right-hand table of contents on detail pages, and prev/next navigation).
- Implement an interactive **Color** page with `Utility | CSS variable | Hex` mode toggle, click-to-copy 11-step brand swatches, severity previews using `@medra.dev/ui` components, light/dark surface contrast cards, and Do/Don't guidance.
- Implement an interactive **Theming & dark mode** playground featuring preset Tailwind palettes and a custom color picker that generates a full `50`–`950` brand ramp from any selected color, previews real `@medra.dev/ui` components in Light/Dark/Both modes, supports `:root` vs `.my-theme` scope and radius presets, and displays the exact copyable CSS variables to change in `styles.css`.
- Implement visual **Overview**, **Shape & elevation**, **Accessibility**, **Typography**, **Spacing**, **Motion**, **Iconography**, **Brand identity**, **Design tokens**, **Forms**, **Overlays**, and **Internationalization** pages.

## Scope

### In scope

- Navigation model updates in `projects/site/src/app/nav/site-nav.ts` and `NEW` badge support in `projects/site/src/app/shell/site-sidebar.ts`.
- Foundations page components and brand-color ramp generator utilities under `projects/site/src/app/pages/docs/foundations/`.
- Updated Foundations content/prose and Playwright e2e + Jest unit tests covering the new routes, color swatch copy, and theming playground CSS generation.

### Out of scope

- Modifying `@medra.dev/ui` library component APIs or `tailwind-theme-medraui.css` tokens (the documentation site documents and previews the existing tokens).

## Track

**Track:** fast
**Rationale:** Documentation site UI redesign and interactive playground within `projects/site`; no library component API or architecture changes.
**Security:** not-relevant
**Security rationale:** Pure client/SSR documentation UI with static navigation allowlist (`isFoundationsSlug`), clipboard write, and local CSS custom property preview; no auth, persistence backend, or untrusted HTML injection.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `site-foundations` | new | FND-001, FND-002, FND-003 |

## Impact

- **Code:** `projects/site/src/app/nav/site-nav.ts`, `projects/site/src/app/shell/site-sidebar.ts`, `projects/site/src/app/pages/docs/foundations/`, `e2e/site/foundations.spec.ts`
- **Interfaces:** None.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
