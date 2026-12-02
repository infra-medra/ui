# Proposal: enhance-divider-parity

## Why

`med-divider` covers PrimeNG Divider's orientation and line types, but its content mode is broken: with `align` set, the host turns into a plain flex container, so projected text shows with no line on either side and `type` is ignored; without `align`, projected text is squeezed into the 1px line. The TSDoc and the docs prose still say there is no inline label, which contradicts the `align` input. The line color can only be changed by overriding background or border classes, while PrimeNG exposes it as a token, and the content has no styling hook (PrimeNG `content` pass-through). The docs page has two demos, no "On this page" index and no E2E coverage. This change closes those gaps.

## What Changes

- The divider renders two line segments around a content wrapper. Without content the wrapper is hidden and the segments join into one continuous line; with content the line runs on both sides of it, in both orientations, and `type` applies to both segments.
- `align` (`start`, `center`, `end`) only sets the segments' proportions, and defaults to `center`, so projected content is centered without setting it.
- The line color comes from the `--med-divider-color` custom property, with the surface tokens as light and dark fallbacks, so setting the property alone recolors the line in both modes.
- New `contentClass` input, merged into the content wrapper.
- The TSDoc is rewritten.
- The docs page moves to the current pattern: an `EXAMPLES` index and six sections (Basic, Vertical, Type, Content, Custom, Accessibility), each with prose, a demo and a code block, and a new E2E spec.

## Scope

### In scope

- `projects/medra/ui/src/lib/divider/divider.component.ts`, with Jest tests first in a new spec file; `divider.component.spec.ts` keeps its cases, with its class assertions moved from the host to the line segments.
- `.changeset/divider-parity.md` (`minor`, `@medra.dev/ui`).
- `projects/site/src/app/pages/docs/components/divider.page.ts`, demos `demos/divider-*.demo.{ts,html}`, prose `content/docs/divider-*.txt`, replacing the old demos and prose.
- New `e2e/site/divider-docs.spec.ts`.

### Out of scope

- Renaming `orientation` to `layout` and `start`/`end` to `left`/`right`/`top`/`bottom`: the current names cover both orientations and match the rest of the library.
- Pass-through, design-token and unstyled options.

## Track

**Track:** full
**Rationale:** Changes the rendering and adds inputs and a styling hook to `med-divider` in `@medra.dev/ui`, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** A presentational separator; no user data, URL, authentication, secret or dependency is involved.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `content-containers` | modified | CNT-009, CNT-107 |

## Impact

- **Code:** `projects/medra/ui/src/lib/divider/**`, `.changeset/divider-parity.md`, `projects/site/src/app/pages/docs/components/divider.page.ts`, `demos/divider-*`, `content/docs/divider-*.txt`, `e2e/site/divider-docs.spec.ts`.
- **Interfaces:** `DividerComponent` gains `contentClass` and the CSS custom property `--med-divider-color`; `align` defaults to `center`.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
