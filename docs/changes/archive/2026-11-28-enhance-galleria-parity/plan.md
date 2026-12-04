# Plan: enhance-galleria-parity

## Summary

Relayout `GalleriaComponent` with centered circular glassmorphic `outline` chevron navigators, pill indicator bar, centered thumbnail strip, and caption gradient scrim, and add PrimeNG parity features (`showItemNavigatorsOnHover`, `changeItemOnIndicatorHover`, `showIndicatorsOnItem`, `GalleriaItem.title`, `#item`/`#thumbnail`/`#caption`/`#header`/`#footer` templates, `(itemClick)`), `.changeset/galleria-parity.md`, and full docs + E2E.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Signals & OnPush | pass | All new inputs, outputs, and `contentChild` templates use Angular signals and `OnPush`. |
| II | Tailwind & CVA Tokens | pass | Uses Tailwind surface/brand tokens, `backdrop-blur-md`, and `ring-1`. |
| III | Standalone Components | pass | `GalleriaComponent` remains standalone. |
| IV | ControlValueAccessor | n/a | `GalleriaComponent` uses `activeIndex` and `visible` models rather than CVA. |
| V | Test-First (TDD) | pass | Unit tests (`T001`) and E2E (`T002`) run red before implementation (`T003`–`T004`). |
| VI | Accessibility | pass | Preserves `aria-label` on navigators, `role="tablist"`/`role="tab"` roving tabindex, and `focus-visible` ring on circular buttons. |
| VII | SSR Compatibility | pass | Pure Angular templates; existing `afterNextRender` resize guard preserved. |
| VIII | Documentation & Demos | pass | Adds 12 PrimeNG parity sections, demos, `.txt` prose, and `.changeset/galleria-parity.md`. |
| X | Spec Traceability | pass | `CNT-100`, `CNT-101`, `CNT-102` traced in delta spec and Test Strategy. |
| XI | No Hand-Edited State | pass | All gate/task state managed via `medra` CLI. |
| XII | Changeset & Semver | pass | `.changeset/galleria-parity.md` declares `minor` bump for `@medra.dev/ui`. |

## Complexity Tracking

None.

## Test Strategy

| Scenario | Level | Test File |
|---|---|---|
| `CNT-100.S1` | Unit + E2E | `projects/medra/ui/src/lib/galleria/galleria.component.spec.ts` |
| `CNT-101.S1` | Unit + E2E | `projects/medra/ui/src/lib/galleria/galleria.component.spec.ts` |
| `CNT-102.S1` | Unit + E2E | `projects/medra/ui/src/lib/galleria/galleria.component.spec.ts` |

## Architecture & Design

- **Relayout:** Replace `inset-y-0` prev/next buttons with `top-1/2 -translate-y-1/2` `size-10` circular glassmorphic buttons (`bg-surface-950/55 text-white backdrop-blur-md ring-1 ring-white/20 shadow-lg hover:bg-surface-950/80 hover:scale-105`) and `outline` `size-5` chevrons. Add pill backdrop on indicators (`w-5` active dot) and centered rounded thumbnail strip with `ring-2 ring-brand-500` on active.
- **Templates & Events:** Add `contentChild` queries for `item`, `thumbnail`, `caption`, `header`, `footer`, plus `showItemNavigatorsOnHover`, `changeItemOnIndicatorHover`, `showIndicatorsOnItem`, `GalleriaItem.title`, and `itemClick`.

## Decisions

- Register `chevronLeft` and `chevronRight` outline icons in `projects/site/src/app/app.config.ts` so SSR prerendering emits zero unregistered icon warnings.
