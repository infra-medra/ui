# Proposal: enhance-toolbar-parity

## Why

`med-toolbar` already covers the core of PrimeNG Toolbar: start, centre and end regions filled by content projection, a centre that stays at the visual centre, wrapping on narrow screens, `role="toolbar"`, an optional `ariaLabel` and a consumer `class`. These gaps remain:

- The toolbar cannot be labelled by another element (PrimeNG `ariaLabelledBy`).
- The regions cannot be styled one by one, which PrimeNG offers through its pass-through options and uses in its Custom example.
- The centre region is always rendered, so a toolbar without centre content still carries an empty region and an extra gap between start and end.

The docs page has one demo, no "On this page" index and no E2E coverage. This change closes those gaps.

## What Changes

- New `ariaLabelledBy` labels the toolbar instead of `ariaLabel`; while it is set, the toolbar has no `aria-label`.
- New `startClass`, `centerClass` and `endClass` inputs merge consumer classes into each region.
- The centre region is rendered only when the toolbar has `medToolbarCenter` content. The start and end regions are always rendered, so the centre stays centred and end content stays at the end.
- The TSDoc is rewritten to match; the toolbar still has no roving tabindex, like PrimeNG.
- The docs page moves to the current pattern: an `EXAMPLES` index and three sections (Basic, Custom, Accessibility), each with prose, a demo and a code block, and a new E2E spec.

## Scope

### In scope

- `projects/medra/ui/src/lib/toolbar/toolbar.component.ts`, with Jest tests first in new spec files; `toolbar.component.spec.ts` keeps its assertions.
- `.changeset/toolbar-parity.md` (`minor`, `@medra.dev/ui`).
- `projects/site/src/app/pages/docs/components/toolbar.page.ts`, demos `demos/toolbar-*.demo.{ts,html}`, prose `content/docs/toolbar-*.txt`, replacing the old demo and prose.
- New `e2e/site/toolbar-docs.spec.ts`.

### Out of scope

- `#start`, `#center` and `#end` templates: the attribute projection already fills the same regions (D-01).
- Roving-tabindex arrow-key navigation: PrimeNG has none and BTN-014 keeps the normal Tab order.
- `aria-orientation`, which PrimeNG does not set either.
- Pass-through, design-token and unstyled options.

## Track

**Track:** full
**Rationale:** Adds inputs and changes the rendered regions of `med-toolbar` in `@medra.dev/ui`, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** Layout and ARIA naming of a container; no user data, URL, authentication, secret or dependency is involved.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `buttons-and-actions` | modified | BTN-013, BTN-014, BTN-016 |

## Impact

- **Code:** `projects/medra/ui/src/lib/toolbar/**`, `.changeset/toolbar-parity.md`, `projects/site/src/app/pages/docs/components/toolbar.page.ts`, `demos/toolbar-*`, `content/docs/toolbar-*.txt`, `e2e/site/toolbar-docs.spec.ts`.
- **Interfaces:** `ToolbarComponent` gains `ariaLabelledBy`, `startClass`, `centerClass` and `endClass`; the centre region is no longer rendered without centre content.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
