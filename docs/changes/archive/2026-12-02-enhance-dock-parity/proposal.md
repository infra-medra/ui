# Proposal: enhance-dock-parity

## Why

`med-dock` already covers the core of PrimeNG Dock: a row of `MenuItem` launchers that magnify on hover and keyboard focus, a `position` of `bottom` or `top`, item commands, disabled items, a `role="toolbar"` with a roving tabindex, an `#item` template and a tooltip with each item's label. These gaps remain:

- The dock cannot stand against the left or right edge (PrimeNG `position` `left` and `right`), and it does not tell assistive technology its orientation.
- Items cannot be links: `url`, `target` and `routerLink` of `MenuItem` are ignored, and so is `visible`.
- The dock cannot be labelled by another element (PrimeNG `ariaLabelledBy`).
- Consumers cannot react to focus entering or leaving the dock (PrimeNG `onFocus` and `onBlur`).
- Tooltips always open on the same side, so a dock at the top hides them behind its edge; there is no way to choose the side.
- The `#item` template does not receive the item's index.

The docs page has two demos, no "On this page" index and no E2E coverage. This change closes those gaps.

## What Changes

- `position` gains `left` and `right`, which stack the items in a column and magnify them away from that edge. The toolbar gets `aria-orientation` (`horizontal` for `bottom` and `top`, `vertical` for `left` and `right`).
- An item with `routerLink` renders as a Router link through `provideMedraMenuRouterLinks()`, an item with `url` as an `<a href>` with its `target`; both keep the item's command, the magnification and the roving tabindex. A disabled link item renders as a disabled button. An item with `visible: false` is not rendered.
- New `ariaLabelledBy` labels the toolbar instead of `ariaLabel`.
- New outputs `dockFocus` and `dockBlur` (`FocusEvent`) emit when focus enters the dock from outside and when it leaves the dock, not when it moves between items.
- Tooltips open on the side away from the dock's edge by default (`top` for a bottom dock, `bottom` for a top dock, `right` for a left dock, `left` for a right dock); new `tooltipPosition` overrides that side.
- The `#item` template context gains `index`, through a new exported `DockItemTemplateContext`.
- The TSDoc is rewritten to match.
- The docs page moves to the current pattern: an `EXAMPLES` index and five sections (Basic, Vertical, Template, Router, Accessibility), each with prose, a demo and a code block, and a new E2E spec.

## Scope

### In scope

- `projects/medra/ui/src/lib/dock/dock.component.ts`, with Jest tests first in new spec files; `dock.component.spec.ts` keeps its assertions.
- `.changeset/dock-parity.md` (`minor`, `@medra.dev/ui`).
- `projects/site/src/app/pages/docs/components/dock.page.ts`, demos `demos/dock-*.demo.{ts,html}`, prose `content/docs/dock-*.txt`, replacing the old demos and prose.
- New `e2e/site/dock-docs.spec.ts`.

### Out of scope

- The `menu`/`menuitem` roles PrimeNG uses: the toolbar pattern stays (D-01).
- `breakpoint`: PrimeNG does not document what it does.
- The Advanced mock-desktop example and per-item `tooltipOptions`.
- Pass-through, design-token and unstyled options.

## Track

**Track:** full
**Rationale:** Adds position values, link items, an input, outputs and a template context to `med-dock` in `@medra.dev/ui`, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** Layout, keyboard and ARIA of a launcher bar; link items reuse the existing router-link integration, whose `href` comes from the Router, and plain `url` items render the consumer's own URL like the other menus do; no authentication, secret or dependency is added.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `menus-and-navigation` | modified | NAV-020, NAV-038, NAV-039 |

## Impact

- **Code:** `projects/medra/ui/src/lib/dock/**`, `.changeset/dock-parity.md`, `projects/site/src/app/pages/docs/components/dock.page.ts`, `demos/dock-*`, `content/docs/dock-*.txt`, `e2e/site/dock-docs.spec.ts`.
- **Interfaces:** `DockComponent` `position` gains `left` and `right`; new inputs `ariaLabelledBy` and `tooltipPosition`; new outputs `dockFocus` and `dockBlur`; new exported `DockPosition` and `DockItemTemplateContext`.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
