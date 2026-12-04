# Tasks: fix-context-menu-ssr

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: NAV-010 Context menu global scope and long press

- [x] T001 [TEST] [NAV-010] Write the Jest test for NAV-010.S2 in `projects/medra/ui/src/lib/context-menu/context-menu.directive.spec.ts`: a global context menu on the server platform renders without throwing and adds no `contextmenu` listener to the document — verify: `npx jest projects/medra/ui/src/lib/context-menu` tests fail (red)
  - evidence red 2026-11-29: `npx jest projects/medra/ui/src/lib/context-menu` exit 1 — "Received array:  [['contextmenu', [Function handler]]] | 501 | | 502 |         expect(fixture!.nativeElement.querySelector('.target')).not.toBeNull();"
- [x] T002 [NAV-010] after T001 Guard the global listener with `isPlatformBrowser` and register it on the injected `DOCUMENT` in `projects/medra/ui/src/lib/context-menu/context-menu.directive.ts`, and add `.changeset/context-menu-ssr.md` (`patch`) — verify: `npx jest projects/medra/ui/src/lib/context-menu` passes (green) and `npm run build:site` prerenders with no `document is not defined` error
  - evidence green 2026-11-29: `npx jest projects/medra/ui/src/lib/context-menu && npm run build:site` exit 0
