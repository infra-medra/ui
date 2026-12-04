# Proposal: enhance-galleria-parity

## Why

`GalleriaComponent` (`projects/medra/ui/src/lib/galleria/galleria.component.ts`) currently renders full-height `inset-y-0` prev/next hit strips with small `mini` chevrons, lacks `showItemNavigatorsOnHover`, `changeItemOnIndicatorHover`, `showIndicatorsOnItem`, `GalleriaItem.title` / `#caption`, `#item`/`#thumbnail`/`#header`/`#footer` templates, and `(itemClick)`, and `galleria.page.ts` only documents Basic and Autoplay without `EXAMPLES`.

## What Changes

1. **Relayout:** Replace the `inset-y-0` navigator strips with centered circular glassmorphic buttons (`size-10`, `top-1/2 -translate-y-1/2`, `backdrop-blur-md`, `ring-1 ring-white/20`, `chevron-left`/`chevron-right` `outline` `size-5` icons), pill indicator tray (`w-5` active dot), centered thumbnail strip with active `ring-2 ring-brand-500`, and subtle dark gradient caption scrim (`bg-gradient-to-t from-surface-950/80`).
2. **PrimeNG Parity (`GalleriaComponent`, `GalleriaItem`):** Add `showItemNavigatorsOnHover`, `changeItemOnIndicatorHover`, `showIndicatorsOnItem`, `GalleriaItem.title`, `#item`/`#thumbnail`/`#caption`/`#header`/`#footer` `<ng-template>` slots, and `(itemClick)` output, plus register `chevronLeft`/`chevronRight` `outline` icons in `projects/site/src/app/app.config.ts` and add `.changeset/galleria-parity.md` (`minor`).
3. **Docs & E2E:** Update `projects/site/src/app/pages/docs/components/galleria.page.ts` with `EXAMPLES` (`example-*` IDs) and 12 sections (`Basic`, `Controlled`, `Indicators`, `Position`, `Responsive`, `Full Screen`, `Navigator`, `Hover Event`, `Caption`, `Template`, `AutoPlay`, `Accessibility`), demos, `.txt` files, `e2e/site/galleria-docs.spec.ts`, and `NO_EXAMPLES_URL` in `e2e/site/component-toc.spec.ts` (or remove `NO_EXAMPLES_URL` / point to a page without examples — let's check if any page without `EXAMPLES` remains or check `component-toc.spec.ts`!).

## Scope

### In scope

- `projects/medra/ui/src/lib/galleria/galleria.types.ts`, `galleria.component.ts`, `galleria.component.spec.ts`, `.changeset/galleria-parity.md`.
- `projects/site/src/app/app.config.ts` (register `chevronLeft` / `chevronRight` outline icons).
- `projects/site/src/app/pages/docs/components/galleria.page.ts`, `demos/galleria-*.demo.{ts,html}`, `content/docs/galleria-*.txt`, `e2e/site/galleria-docs.spec.ts`.

### Out of scope

- Non-applicable PrimeNG sections (`Pass Through`, `Styled`/`Unstyled`, `Document`).

## Track

**Track:** full
**Rationale:** Adds public inputs, outputs, template slots, `GalleriaItem.title`, and visual relayout to `@medra.dev/ui`.

## Capabilities

| Capability | Action | Requirements |
|---|---|---|
| content-containers | modified | CNT-100, CNT-101, CNT-102 |

## Impact

- **Code:** `projects/medra/ui/src/lib/galleria/*`, `projects/site/src/app/app.config.ts`, `projects/site/src/app/pages/docs/components/galleria.page.ts`, `demos/galleria-*.demo.{ts,html}`, `content/docs/galleria-*.txt`, `e2e/site/galleria-docs.spec.ts`, `.changeset/galleria-parity.md`.
- **Interfaces:** Public inputs/outputs/templates on `GalleriaComponent` and `GalleriaItem.title`.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
