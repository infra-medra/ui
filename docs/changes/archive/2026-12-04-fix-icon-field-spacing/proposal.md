# Proposal: fix-icon-field-spacing

## Why

`IconFieldIconDirective` currently does not set `--icon-size`, so projected `<med-icon medIconFieldIcon />` icons default to `24px` (`1.5rem` from `:root`), leaving `0px` clearance next to `pl-9` (`36px`) inputs and overlapping `sm` (`pl-8`) inputs, while the `IconField` Sizes demo renders the same `24px` icon across `sm`, `default`, and `lg` inputs. Setting `[--icon-size:1rem]` on `IconFieldIconDirective` and proportional `size-3.5` / `size-4` / `size-5` classes in the Sizes demo restores balanced `6px–8px` spacing and proportional icon sizing.

## What Changes

- Update `IconFieldIconDirective` (`projects/medra/ui/src/lib/icon-field/icon-field-icon.directive.ts`) to include `[--icon-size:1rem]` (`16px` default) so `<med-icon medIconFieldIcon />` leaves clear breathing room inside `pl-9`/`pr-9` inputs.
- Update `projects/site/src/app/pages/docs/components/demos/icon-field-sizes.demo.html` to pair `size="sm"` with `class="size-3.5"` (`14px`), `size="default"` with `16px` (`size-4`/default), and `size="lg"` with `class="size-5"` (`20px`).
- Add unit tests in `projects/medra/ui/src/lib/icon-field/icon-field.component.spec.ts` and real-browser Playwright layout assertions in `e2e/site/icon-field-docs.spec.ts` verifying icon-to-text clearance and proportional `sm`/`default`/`lg` icon sizing.

## Scope

### In scope

- `IconFieldIconDirective` default `--icon-size: 1rem`
- `icon-field-sizes.demo.html` proportional icon sizing
- Unit and Playwright real-browser verification

### Out of scope

- Auto-injecting padding onto consumer `<input>` elements (consumers control `pl-*`/`pr-*` per existing `IconField` spec)

## Track

**Track:** fast
**Rationale:** Localized styling default on `IconFieldIconDirective` and demo sizing update with no breaking API changes.
**Security:** not-relevant
**Security rationale:** Pure CSS custom property default and demo template classes.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `icon` | modified | `ICO-003` |

## Impact

- **Code:** `projects/medra/ui/src/lib/icon-field/icon-field-icon.directive.ts`, `projects/site/src/app/pages/docs/components/demos/icon-field-sizes.demo.html`, `projects/medra/ui/src/lib/icon-field/icon-field.component.spec.ts`, `e2e/site/icon-field-docs.spec.ts`.
- **Interfaces:** None.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
