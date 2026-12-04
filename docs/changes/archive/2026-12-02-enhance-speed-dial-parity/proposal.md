# Proposal: enhance-speed-dial-parity

## Why

`med-speed-dial` already covers the core of PrimeNG SpeedDial: linear, circle, semi-circle and quarter-circle layouts with `radius`, the four straight directions, `mask`, `transitionDelay`, `disabled`, a two-way `visible`, open and close icons, item commands with `itemSelect`, focus handoff on open and close, and arrow-key navigation. These gaps remain:

- A screen reader is not told that the main button opens a menu: the button has no `aria-haspopup` or `aria-controls`, and the actions have no `menu`/`menuitem` roles.
- Items only show an icon; their name lives in `aria-label` alone, while PrimeNG shows it in a tooltip.
- The dial does not close when the user clicks elsewhere (PrimeNG `hideOnClickOutside`, on by default).
- The quarter-circle layout cannot open diagonally (`up-left`, `up-right`, `down-left`, `down-right`).
- Items cannot be links: `url`, `target` and `routerLink` of `MenuItem` are ignored, and so is `visible`.
- The main button's and the items' content cannot be customized (PrimeNG `button` and `item` templates).
- The main button and the mask take no classes, the main button cannot be labelled by another element, and the icon rotation cannot be turned off (PrimeNG `buttonClassName`, `maskClassName`, `ariaLabelledBy`, `rotateAnimation`).
- The component TSDoc still says only linear layouts exist and the dial never closes on an outside click.

The docs page has three demos, no "On this page" index and no E2E coverage. This change closes those gaps.

## What Changes

- The main button gets `aria-haspopup="menu"` and `aria-controls` pointing at a new item container with `role="menu"`, named by the main button; each item gets `role="menuitem"`. New `ariaLabelledBy` labels the main button instead of `toggleLabel`.
- New `tooltipPosition` (`top`, `bottom`, `left`, `right`; default `null`, no tooltip) shows each item's label in a `medTooltip`.
- New `hideOnClickOutside` (default `true`) closes an open dial on a pointer press outside it, without moving focus.
- `direction` gains `up-left`, `up-right`, `down-left` and `down-right`, which place a quarter circle diagonally; the other layouts use their vertical part.
- An item with `routerLink` renders as a Router link through `provideMedraMenuRouterLinks()`, an item with `url` as an `<a href>` with its `target`; both keep the item's command, `itemSelect` and closing. An item with `visible: false` is not rendered.
- A `#button` template replaces the main button's icon, with `open` in its context; an `#item` template replaces an item's icon, with the item and its index in its context. The buttons and links themselves stay the component's.
- New `buttonClass` and `maskClass` are merged onto the main button and the mask; new `rotateAnimation` (default `true`) turns off the icon rotation when `false`.
- The TSDoc is rewritten to match.
- The docs page moves to the current pattern: an `EXAMPLES` index and ten sections (Basic, Linear, Circle, Semi circle, Quarter circle, Mask, Tooltip, Template, Router, Accessibility), each with prose, a demo and a code block, and a new E2E spec.

## Scope

### In scope

- `projects/medra/ui/src/lib/speed-dial/speed-dial.component.ts` and `speed-dial.styles.ts`, with Jest tests first in new spec files; existing tests keep their assertions.
- `.changeset/speed-dial-parity.md` (`minor`, `@medra.dev/ui`).
- `projects/site/src/app/pages/docs/components/speed-dial.page.ts`, demos `demos/speed-dial-*.demo.{ts,html}`, prose `content/docs/speed-dial-*.txt`, replacing the old demos and prose.
- New `e2e/site/speed-dial-docs.spec.ts`.

### Out of scope

- PrimeNG's `onShow`, `onHide` and `onClick` events: `visibleChange` already reports opening and closing.
- `buttonProps`, `buttonStyle` and `maskStyle`: `severity`, `buttonClass` and `maskClass` cover them.
- Pass-through, design-token, unstyled and motion options.

## Track

**Track:** full
**Rationale:** Adds inputs, templates, direction values, link items and ARIA to `med-speed-dial` in `@medra.dev/ui`, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** Presentation, keyboard and ARIA of an action menu; link items reuse the existing router-link integration, whose `href` comes from the Router, and plain `url` items render the consumer's own URL like the other menus do; no authentication, secret or dependency is added.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `buttons-and-actions` | modified | BTN-009, BTN-010, BTN-012, BTN-015 |

## Impact

- **Code:** `projects/medra/ui/src/lib/speed-dial/**`, `.changeset/speed-dial-parity.md`, `projects/site/src/app/pages/docs/components/speed-dial.page.ts`, `demos/speed-dial-*`, `content/docs/speed-dial-*.txt`, `e2e/site/speed-dial-docs.spec.ts`.
- **Interfaces:** `SpeedDialComponent` inputs `ariaLabelledBy`, `tooltipPosition`, `hideOnClickOutside`, `buttonClass`, `maskClass`, `rotateAnimation`; `#button` and `#item` templates; new exported `SpeedDialButtonContext` and `SpeedDialItemContext`; `SpeedDialDirection` gains four diagonal values.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
