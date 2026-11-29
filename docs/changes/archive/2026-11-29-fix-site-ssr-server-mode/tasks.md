# Tasks: fix-site-ssr-server-mode

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Server mode for the site's SSR build

- [x] T001 [TEST] Write a contract test in `tests/docs-site/ssr-server-mode.test.ts` asserting that the plugin in `projects/site/vite-ssr-server-mode.ts` defines `ngServerMode` as `true` for the SSR environment, leaves the client environment without it, and is registered in `projects/site/vite.config.ts` — verify: `npx jest tests/docs-site/ssr-server-mode.test.ts` tests fail (red)
  - evidence red 2026-11-29: `npx jest tests/docs-site/ssr-server-mode.test.ts` exit 1 — "> 3 | import { ssrServerModePlugin } from '../../projects/site/vite-ssr-server-mode'; | | ^ | 4 |"
- [x] T002 after T001 Add the plugin in `projects/site/vite-ssr-server-mode.ts` and register it in `projects/site/vite.config.ts` — verify: `npx jest tests/docs-site/ssr-server-mode.test.ts` passes (green) and `npm run build:site` prerenders with no `ResizeObserver is not defined` error
  - evidence green 2026-11-29: `npx jest tests/docs-site/ssr-server-mode.test.ts && npm run build:site` exit 0 [test-edited: projects/site/vite.config.ts +3/-0 additive; reason "vite.config.ts is the implementation file the contract test inspects; the 3 added lines are the plugin registration required by T002"]
