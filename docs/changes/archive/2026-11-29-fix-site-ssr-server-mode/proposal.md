# Proposal: fix-site-ssr-server-mode

## Why

The docs site's prerender logs `ReferenceError: ResizeObserver is not defined` because its server bundle is built as if it ran in a browser. Analog's build optimizer defines `ngServerMode` as `!!userConfig.build?.ssr`, which is `false` for the site's SSR pass, so Angular compiles away its server guards and runs `afterNextRender` callbacks (such as `TabsComponent`'s scroll measurement) during prerender. Any component relying on Angular's server/browser split is affected, not only Tabs.

## What Changes

- The site's SSR build defines `ngServerMode` as `true`, so `afterNextRender` and other browser-only Angular paths are skipped while prerendering; the client build keeps `false`.
- For server builds only, Angular's published `.mjs` modules have `ngServerMode` replaced with `true` before other transforms run. A `define` alone is not enough under Analog 2.7.1: its `serverModePlugin` only rewrites files ending in `core.mjs` or `platform-server.mjs`, while Angular 21 keeps server guards in split chunks such as `_debug_node-chunk.mjs`. The replacement also turns `globalThis['ngServerMode']` keys into `globalThis['true']`, which is harmless and matches what Analog's own plugin does.

## Scope

### In scope

- A small Vite plugin in `projects/site/vite-ssr-server-mode.ts`, registered in `projects/site/vite.config.ts`, that defines `ngServerMode: 'true'` for the SSR environment only and replaces `ngServerMode` with `true` in Angular's `.mjs` modules of server builds.
- `tests/docs-site/ssr-server-mode.test.ts`: a contract test asserting the plugin defines `ngServerMode` as `true` for the SSR environment, rewrites Angular split chunks of server builds only, leaves the client environment and non-Angular modules alone, and is registered in the site's Vite config.
- Verification that `npm run build:site` prerenders without the `ResizeObserver` error.

### Out of scope

- `ContextMenuDirective`'s `document` access in `effect()` — a library bug that effects hit on the server regardless of `ngServerMode`; handled by `fix-context-menu-ssr`.
- Upgrading Analog — the define fix is local and reversible; an upgrade is a separate dependency change.

## Track

**Track:** fast
**Rationale:** Site build configuration only; no library code, public API or requirement changes.
**Security:** not-relevant
**Security rationale:** Build-time constant for the docs site's own server bundle; no input, data, secret, permission or dependency change.

## Capabilities

None.

## Impact

- **Code:** `projects/site/vite-ssr-server-mode.ts`, `projects/site/vite.config.ts`, `tests/docs-site/ssr-server-mode.test.ts`.
- **Interfaces:** None.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
