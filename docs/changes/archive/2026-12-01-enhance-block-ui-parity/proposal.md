# Proposal: enhance-block-ui-parity

## Why

`med-block-ui` blocks the content it wraps (the content becomes `inert` under a mask with a spinner or a custom template) or, through `target`, an external element. PrimeNG's BlockUI can also block the whole document, and it manages `aria-busy` on the blocked region. Our `target` mode only covers the element visually: the element is not made inert, so keyboard users can still tab into it. The mask's `z-10` is fixed and the consumer `class` lands on the host, so content with a higher z-index shows through the mask. The docs page has two demos, no "On this page" index and no E2E coverage. This change closes those gaps.

## What Changes

- `med-block-ui` gains:
  - `fullScreen`: while blocked, a mask covers the whole page through `OverlayService`, with a backdrop, a focus trap and page scrolling locked; Escape and backdrop clicks do not unblock. Focus returns where it was on unblock.
  - `maskClass`, merged onto the mask (or, in full-screen mode, its backdrop) through `mergeClasses`, to change its z-index, color or blur.
- While blocked, the blocked region gets `aria-busy="true"`: the wrapped content, the `target`, or the `body` in full-screen mode; it is removed on unblock or destroy.
- With `target`, the target is made `inert` while blocked and its previous `inert` state is restored on unblock or destroy.
- The class TSDoc is rewritten.
- The docs page moves to the current pattern: an `EXAMPLES` index and five sections (Basic, Target, Full Screen, Template, Accessibility), each with prose, a demo and a code block, and a new E2E spec.

## Scope

### In scope

- `block-ui.component.ts` changes above, with Jest tests first in a new spec file; existing tests keep their assertions.
- `.changeset/block-ui-parity.md` (`minor`, `@medra.dev/ui`).
- `projects/site/src/app/pages/docs/components/block-ui.page.ts`, demos `demos/block-ui-{basic,target,full-screen,template,accessibility}.demo.{ts,html}`, prose `content/docs/block-ui-*.txt`.
- New `e2e/site/block-ui-docs.spec.ts`.

### Out of scope

- `autoZIndex` and `baseZIndex`: the element mask stacks within its own element, `maskClass` changes its z-index, and the full-screen overlay uses the CDK overlay container's stacking, as Dialog, Drawer, Popover and Toast do.
- Requiring a `#content` name on the mask template: the unnamed `ng-template` keeps working.
- Pass-through, design-token and unstyled modes.

## Track

**Track:** full
**Rationale:** Adds inputs and a full-screen mode to `med-block-ui` in `@medra.dev/ui` and changes what the `target` mode does to the target, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** UI blocking and ARIA state on consumer elements; no authentication, sensitive data, new external input, secrets, infrastructure or dependency change.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `overlays` | modified | OVL-022, OVL-036 |

## Impact

- **Code:** `projects/medra/ui/src/lib/block-ui/**`, `.changeset/block-ui-parity.md`, `projects/site/src/app/pages/docs/components/block-ui.page.ts`, `demos/block-ui-*`, `content/docs/block-ui-*.txt`, `e2e/site/block-ui-docs.spec.ts`.
- **Interfaces:** new `med-block-ui` inputs `fullScreen` and `maskClass`; `aria-busy` on the blocked region; a blocked `target` becomes `inert`.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
