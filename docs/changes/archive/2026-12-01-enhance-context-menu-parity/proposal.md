# Proposal: enhance-context-menu-parity

## Why

`[medContextMenu]` already covers most of PrimeNG ContextMenu:

- opening at the cursor on right-click, from the keyboard (ContextMenu key and Shift+F10) and on a long press;
- `global` scope, nested submenus, router and URL items, badges, typeahead;
- programmatic `show()` and `close()`.

Four gaps remain:

- There are no events for the menu opening and closing (PrimeNG's `onShow`/`onHide`), which apps use to clear the highlighted row.
- An item's content cannot be customized (PrimeNG's `item` template).
- The `role="menu"` panel has no accessible name (`ariaLabel`/`ariaLabelledBy`).
- A single item cannot carry its own classes, such as a red "Delete" (`styleClass`/`linkClass`).

The docs page has three demos, no "On this page" index and no E2E coverage. This change closes those gaps.

## What Changes

- `[medContextMenu]` gains:
  - outputs `shown` and `hidden`, emitted once each time the panel opens and closes;
  - `contextMenuItemTemplate`, a `TemplateRef` rendered inside each item, submenus included, with the item and `hasSubmenu` in its context;
  - `contextMenuAriaLabel` and `contextMenuAriaLabelledBy`, which name the root panel.
- `TieredMenuItem` gains `class`, merged onto the item's row. It applies to TieredMenu and ContextMenu, which share `TieredMenuPanelComponent`; `MenuItem` is unchanged.
- `TieredMenuPanelComponent` gains optional `itemTemplate`, `ariaLabel` and `ariaLabelledBy` inputs; TieredMenu's behavior is unchanged when they are unset.
- The directive TSDoc is updated.
- The docs page moves to the current pattern: an `EXAMPLES` index and seven sections (Basic, Submenu, Global, Command, Template, Router, Accessibility), each with prose, a demo and a code block, and a new E2E spec.

## Scope

### In scope

- `context-menu.directive.ts`, `tiered-menu-panel.component.ts` and `tiered-menu.types.ts` changes above, with Jest tests first in a new spec file; existing tests keep their assertions.
- `.changeset/context-menu-parity.md` (`minor`, `@medra.dev/ui`).
- `projects/site/src/app/pages/docs/components/context-menu.page.ts`, demos `demos/context-menu-{basic,submenu,global,command,template,router,accessibility}.demo.{ts,html}`, prose `content/docs/context-menu-*.txt`, replacing the old demos and prose.
- New `e2e/site/context-menu-docs.spec.ts`.

### Out of scope

- `triggerEvent`: right-click, the keyboard and a long press are the standard ways to open a context menu.
- A `target` separate from the host: the directive sits on its target, and `show()` covers one menu shared by many rows.
- `breakpoint` (mobile layout): the cascading panel already stays in the viewport through the CDK overlay.
- `appendTo`, `autoZIndex`, `baseZIndex`, pass-through, design-token and unstyled options.
- A built-in `shortcut` item field: the item template can show one.
- An item template or class for `med-menu` and `med-menubar`, which use a different panel.

## Track

**Track:** full
**Rationale:** Adds outputs and inputs to `[medContextMenu]` and a field to `TieredMenuItem` in `@medra.dev/ui`, and changes the shared tiered panel, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** Presentation, events and ARIA labels of a menu; no authentication, sensitive data, new external input, secrets, infrastructure or dependency change.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `menus-and-navigation` | modified | NAV-009, NAV-035 |

## Impact

- **Code:** `projects/medra/ui/src/lib/context-menu/**`, `projects/medra/ui/src/lib/tiered-menu/tiered-menu-panel.component.ts`, `projects/medra/ui/src/lib/tiered-menu/tiered-menu.types.ts`, `.changeset/context-menu-parity.md`, `projects/site/src/app/pages/docs/components/context-menu.page.ts`, `demos/context-menu-*`, `content/docs/context-menu-*.txt`, `e2e/site/context-menu-docs.spec.ts`.
- **Interfaces:** new `[medContextMenu]` outputs `shown` and `hidden` and inputs `contextMenuItemTemplate`, `contextMenuAriaLabel` and `contextMenuAriaLabelledBy`; new `TieredMenuItem.class`; new exported `TieredMenuItemContext`.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
