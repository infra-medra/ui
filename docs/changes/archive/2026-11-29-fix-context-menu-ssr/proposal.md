# Proposal: fix-context-menu-ssr

## Why

Apps that server-render a page with a global context menu (`[medContextMenu]` with `global`) get `ReferenceError: document is not defined` during SSR or prerender. `ContextMenuDirective` registers its document-level `contextmenu` listener inside an `effect()`, and effects also run on the server, where the global `document` does not exist. The docs site's prerender of the ContextMenu page reproduces it today.

## What Changes

- In global mode, the context menu registers its document-level listener only in the browser, through Angular's injected `DOCUMENT`; on the server it registers nothing and renders without errors.
- Browser behavior is unchanged: a right-click anywhere still opens the menu once.

## Scope

### In scope

- `projects/medra/ui/src/lib/context-menu/context-menu.directive.ts`: guard the global listener with the platform check and use the injected `DOCUMENT`.
- Jest tests (server platform and browser platform) in `projects/medra/ui/src/lib/context-menu/`.
- `.changeset/context-menu-ssr.md` (`patch`, `@medra.dev/ui`).

### Out of scope

- A library-wide sweep for other `document`/`window` uses outside `afterNextRender` — agreed to run later as its own change, since its size is unknown.
- The `ResizeObserver` prerender error in Tabs — a site build configuration issue, handled by `fix-site-ssr-server-mode`.

## Track

**Track:** full
**Rationale:** Changes library behavior in `@medra.dev/ui` (server rendering of `ContextMenuDirective`), which needs a modified requirement, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** Event-listener registration guarded by platform; no input, data, secret, permission or dependency change.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `menus-and-navigation` | modified | NAV-010 |

## Impact

- **Code:** `projects/medra/ui/src/lib/context-menu/context-menu.directive.ts`, its spec, `.changeset/context-menu-ssr.md`.
- **Interfaces:** None.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
