# Proposal: enhance-scroll-panel-parity

## Why

`med-scroll-panel` already covers the core of PrimeNG ScrollPanel with a different technique: the host is a keyboard-focusable `region` whose native scrollbar is themed, so wheel, touch, keyboard and momentum scrolling stay native, and it offers `scrollTop()` and `refresh()`. These gaps remain:

- The arrow keys always scroll by the browser's step (PrimeNG `step`).
- The scrollbar's color and thickness are fixed, so PrimeNG's Custom example, a scrollbar in the brand color, cannot be reproduced without overriding pseudo-element classes.
- The region cannot be named by another element.
- The TSDoc says there is deliberately no `refresh()`, while the method exists.

The docs page has two demos, no "On this page" index and no E2E coverage. This change closes those gaps.

## What Changes

- New `step` input (pixels, default `null`). When set, the arrow keys scroll the panel by `step` on their axis instead of the browser's step; when unset, keys keep their native behavior.
- The scrollbar's thumb color and thickness come from the CSS custom properties `--med-scrollbar-thumb` and `--med-scrollbar-size`, with the current values as defaults in light and dark, so a consumer can restyle the scrollbar with a class or a `style`.
- New `ariaLabelledBy` input names the region by another element instead of `ariaLabel`.
- The TSDoc is rewritten to match, including `refresh()`.
- The docs page moves to the current pattern: an `EXAMPLES` index and six sections (Basic, Horizontal, Custom, Scroll to, Keyboard step, Accessibility), each with prose, a demo and a code block, and a new E2E spec.

## Scope

### In scope

- `projects/medra/ui/src/lib/scroll-panel/scroll-panel.component.ts`, with Jest tests first in a new spec file; `scroll-panel.component.spec.ts` keeps its assertions.
- `.changeset/scroll-panel-parity.md` (`minor`, `@medra.dev/ui`).
- `projects/site/src/app/pages/docs/components/scroll-panel.page.ts`, demos `demos/scroll-panel-*.demo.{ts,html}`, prose `content/docs/scroll-panel-*.txt`, replacing the old demos and prose.
- New `e2e/site/scroll-panel-docs.spec.ts`.

### Out of scope

- Synthetic scrollbars with `role="scrollbar"`, `aria-controls` and `aria-orientation`: the native scrollbar stays (D-01).
- The `#content` template: projected content fills the panel.
- Pass-through, design-token and unstyled options.

## Track

**Track:** full
**Rationale:** Adds inputs, key handling and styling hooks to `med-scroll-panel` in `@medra.dev/ui`, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** Scrolling, naming and styling of a container; no user data, URL, authentication, secret or dependency is involved.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `data-display` | modified | DAT-023, DAT-094 |

## Impact

- **Code:** `projects/medra/ui/src/lib/scroll-panel/**`, `.changeset/scroll-panel-parity.md`, `projects/site/src/app/pages/docs/components/scroll-panel.page.ts`, `demos/scroll-panel-*`, `content/docs/scroll-panel-*.txt`, `e2e/site/scroll-panel-docs.spec.ts`.
- **Interfaces:** `ScrollPanelComponent` gains `step` and `ariaLabelledBy`, and the CSS custom properties `--med-scrollbar-thumb` and `--med-scrollbar-size`.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
