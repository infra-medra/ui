# Proposal: redesign-home-landing

## Why

The current MedraUi home page (`projects/site/src/app/pages/index.page.ts`) is a minimal text-only page with outdated copy claiming only five components are documented, missing the opportunity to showcase MedraUi's 80+ live components, accessibility engineering, Tailwind v4 customization, and SSR/SPA support. Redesigning the landing page around the user-approved prototype turns `/` into a high-impact showcase with live interactive `@medra.dev/ui` components, clear differentiators, and direct navigation into Getting Started and Components.

## What Changes

- Redesign `projects/site/src/app/pages/index.page.ts` following the approved 8-section landing layout:
  1. **Split Hero** with grid/radial backdrop, component-count badge, `"The Angular design system that ships with you, not against you."` headline, `Get started` / `Browse components` CTAs, copyable `npm install @medra.dev/ui @angular/cdk` bar, 4 check highlights, and a **live interactive Workspace Settings card** (`InputText`, `SelectButton`, `AvatarGroup`, `Slider`, `ToggleSwitch`, `Checkbox`, `InlineMessage`, `Tag`, `Button`, plus floating `Rating`, `ProgressBar`, and synced `Dark mode` `ToggleSwitch`).
  2. **4-Stat Strip** (`80+` components count, `100%` signals-first & zoneless-ready, `AA` WCAG 2.1 target, `MIT` free forever).
  3. **Bento Differentiators Grid** (*"Everything a design system should give you — and nothing you have to fight."*) covering Angular 21+ signals, Tailwind v4 + CVA + `mergeClasses`, zero proprietary theming, light/dark out of the box, SSR & SPA readiness, CVA form controls, and Font Awesome 7 + custom SVG support.
  4. **Dark Accessibility Showcase Band** (*"Accessible by design — not patched in after an audit."*) with 6 accessibility pillars, 4 target pills, and an interactive `Select` keyboard/announcement preview + Light/Dark contrast swatches.
  5. **Tailwind Customization Split** (*"Customize with the classes you already write."*) pairing code with live `@medra.dev/ui` `Button` and `Tag` previews.
  6. **Support Strip** (*"Support you can see, not just promises."*) with 4 engineering pillars.
  7. **Category Grid** (*"One library for the whole app."*) linking to component groups + `"Start exploring →"` CTA card.
  8. **Final Dark CTA Banner** (*"Start building in five minutes."*) with copyable install command and documentation links.
- Add Playwright E2E coverage in `e2e/site/home.spec.ts` verifying SSR/hydration, interactive hero controls, copy command feedback, category links, and zero horizontal overflow on desktop and mobile.

## Scope

### In scope

- Full redesign of `projects/site/src/app/pages/index.page.ts` in English, responsive for mobile and desktop, supporting light and dark modes
- `e2e/site/home.spec.ts` Playwright E2E regression test

### Out of scope

- Changing `SiteHeader` or `SiteFooter` shell navigation
- Modifying library components under `projects/medra/ui`

## Track

**Track:** fast
**Rationale:** Self-contained landing page redesign in `projects/site/src/app/pages/index.page.ts` with dedicated Playwright E2E coverage.
**Security:** not-relevant
**Security rationale:** Static/interactive marketing landing page in `projects/site`; clipboard copy uses browser `navigator.clipboard` guarded by `isPlatformBrowser`.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `site-home` | new | — |

## Impact

- **Code:** `projects/site/src/app/pages/index.page.ts`, `projects/site/src/app/shell/color-scheme.service.ts`, `projects/site/src/app/shell/site-header.ts`, `e2e/site/home.spec.ts`
- **Interfaces:** None.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
