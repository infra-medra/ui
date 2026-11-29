# Proposal: fix-ssr-browser-globals

## Why

Effects run on the server too. Three components start timers from an `effect()` during server rendering: Carousel (`autoplayInterval`), Galleria (`autoPlay`) and Message (`life`). On the server those timers keep running in Node after the HTML is produced and can advance state or emit `closed` while the page is still being rendered. They should only run in the browser.

Separately, about sixteen library files reach the DOM through the global `document` and `window` objects (and the window-only functions `getComputedStyle`, `matchMedia`, `requestAnimationFrame`, `cancelAnimationFrame`, `localStorage`, `sessionStorage`). Today every one of those uses only runs after a user interaction, inside `afterNextRender`/`afterRenderEffect`, or behind a platform check, so none of them breaks server rendering. Still, they are one refactor away from the `document is not defined` failure that `fix-context-menu-ssr` fixed, and they bypass the injected `DOCUMENT` that Angular provides for server rendering and tests. Moving them all to the injected `DOCUMENT` (and its `defaultView`) makes the library consistent, and a static test keeps new code from reintroducing the globals.

## What Changes

- Carousel autoplay, Galleria autoplay and Message `life` start their timers only in the browser; on the server they render the same markup and start no timer.
- Every library access to `document`, `window` and window-only functions goes through the injected `DOCUMENT` (`document.defaultView` for window APIs). Browser behavior is unchanged.
- A static architecture test fails when a library source file (outside specs) uses the global `document`, `window` or one of the window-only functions listed above.

## Scope

### In scope

- Server-safe timers: `carousel/carousel.component.ts`, `galleria/galleria.component.ts`, `message/message.component.ts`, each with a Jest test on the server platform.
- Injected `DOCUMENT` in: `autocomplete/autocomplete-panel.component.ts`, `editor/editor.component.ts`, `data-table/data-table.component.ts`, `drawer/drawer.component.ts`, `cascade-select/cascade-select.component.ts`, `speed-dial/speed-dial.component.ts`, `tooltip/tooltip.directive.ts`, `scroll-top/scroll-top.component.ts`, `dialog/dialog-shell.component.ts`, `galleria/galleria.component.ts`, `carousel/carousel.component.ts`, `splitter/splitter.component.ts`, `overlay/overlay.service.ts`, `date-picker/date-picker.component.ts`, `date-picker/date-picker-panel.component.ts`, `ripple/ripple.directive.ts`, `tree/tree.component.ts`, `tree-table/tree-table.component.ts`.
- `tests/ui-library/no-browser-globals.test.ts`: the static test, following the existing `menu-no-router-import.test.ts` pattern.
- `.changeset/ssr-browser-globals.md` (`patch`, `@medra.dev/ui`).

### Out of scope

- `ResizeObserver`, `IntersectionObserver` and `MutationObserver`: they are constructors, not `window` members the code reads through `document`, and every use already sits behind a `typeof` check plus a platform check or a render hook. They stay as they are.
- Behavior changes of any component in the browser.
- Icon names such as `document` in `icon/icons/*.ts`, comments and string literals such as the ScrollTop `'window'` target: they are not global accesses.

## Track

**Track:** full
**Rationale:** Changes library behavior in `@medra.dev/ui` (server rendering of three components) and touches many library files, so it needs modified requirements, a new cross-cutting requirement, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** Timer scheduling and DOM access routed through Angular's injected document; no input, data, secret, permission or dependency change.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `content-containers` | modified | CNT-015, CNT-016 |
| `feedback-and-status` | modified | FBK-002 |
| `utilities-and-misc` | modified | UTL-018 (added: library DOM access through the injected document) |

## Impact

- **Code:** the eighteen library files listed above, their specs where a server-platform test is added, `tests/ui-library/no-browser-globals.test.ts`, `.changeset/ssr-browser-globals.md`.
- **Interfaces:** None. No public input, output or method changes.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
