# Review: fix-site-ssr-server-mode — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 2
**Reviewer:** reviewer agent
**Date:** 2026-11-29

## Summary

The change does what the proposal intends. `projects/site/vite-ssr-server-mode.ts` sets `ngServerMode` to `true` only for server-consumer environments, through a `define` and a pre-transform of `@angular/**/*.mjs`, and `projects/site/vite.config.ts` registers it before `analog()`. I re-ran `npm run build:site` in this review: it exited 0 in about 1m27s, the 432-line log has no `ReferenceError` or `is not defined`, and the working tree was unchanged afterwards. The suite is green (`npm test`, recorded 2026-11-29T22:36:28Z), and the caller reports 393/393 passing site Playwright tests. The most important finding is that the contract test never exercises the `transform` hook, even though that hook is what makes the fix work (F-01).

The diff also contains files from the sibling changes `fix-context-menu-ssr` (`context-menu.directive.ts`/`.spec.ts`, `.changeset/context-menu-ssr.md`) and `fix-tree-table-spec-types` (`tree-table.component.spec.ts`). Those changes have their own documents, so I judged them outside this change's scope. The flagged `tree-table.component.spec.ts` edits only align fixture data with the `Employee` type (`role` added, `size` changed to a string, `TreeTableComponent<Employee>` cast). They remove or loosen no assertion, so they are not a weakening. The user authorized the T002 edit to `vite.config.ts`, which T001 had locked: it adds 3 lines and is recorded as `[test-edited ... additive]`.

## Findings

### F-01 [minor] The contract test does not cover the `transform` hook, the part of the plugin that carries the fix

**Where:** `tests/docs-site/ssr-server-mode.test.ts:20-33`, `projects/site/vite-ssr-server-mode.ts:30-35` · T001
**Problem:** The plugin's own TSDoc (`vite-ssr-server-mode.ts:9-17`) says the `define` alone is not enough. Analog's `serverModePlugin` only rewrites `core.mjs`/`platform-server.mjs`, and Angular 21 keeps its guards in split chunks such as `_debug_node-chunk.mjs`, so the fix depends on the `transform` that rewrites `ngServerMode` in every Angular `.mjs` module. The three tests cover only `configEnvironment` (server and client) and the registration in `vite.config.ts`. If someone deleted the `transform` hook, changed its consumer gate or broke the `ANGULAR_MODULE` regex, all three tests would still pass. Only a full `build:site` run with someone reading its log would show the regression. T001's text only asked for the three cases, so this is a gap in coverage, not a task violation.
**Fix:** Add cases that call `ssrServerModePlugin().transform` with a stub context `{ environment: { config: { consumer } } }`. Assert that (a) for `consumer: 'server'` and an id like `/x/node_modules/@angular/core/fesm2022/_debug_node-chunk.mjs`, the code `typeof ngServerMode !== 'undefined' && ngServerMode` comes back with both occurrences replaced by `true`; (b) the same input with `consumer: 'client'` returns `undefined`; and (c) a non-Angular id such as `/x/src/app/foo.ts` returns `undefined`.

### F-02 [minor] The proposal describes only the `define`, not the pre-transform of Angular modules

**Where:** `docs/changes/fix-site-ssr-server-mode/proposal.md` (What Changes; Scope / In scope, first bullet) · proposal
**Problem:** The approved proposal says the plugin "defines `ngServerMode: 'true'` for the SSR environment only". The implementation also rewrites every `ngServerMode` identifier in `@angular/**/*.mjs` during server-environment transforms (`vite-ssr-server-mode.ts:30-35`), which is how it reaches the split chunks. The intent and the files are the same, so this is not scope creep. But anyone reading the proposal at archive, or later when upgrading Analog, would not learn that Angular's published modules are rewritten. The rewrite also turns `globalThis['ngServerMode']` string keys into `globalThis['true']` in `platform-server.mjs:18` and `_server-chunk.mjs:605,610`. Those lines sit in branches that the rewrite makes dead or harmless, and Analog's own `server-mode-plugin.js:13` does the same `replaceAll`, but the proposal does not mention it.
**Fix:** Change the What Changes and In scope bullets to say that the plugin also replaces `ngServerMode` with `true` in Angular's `.mjs` modules (including split chunks) for server environments only. Add a sentence explaining why the `define` is not enough under Analog 2.7.1.

## Coverage

This change declares no capability deltas (`proposal.md` Capabilities: None, fast track), so it has no ADDED or MODIFIED requirements to map. The CLI coverage pre-check reports 0/0 scenarios. Task-level evidence:

| Requirement | Evidence | Status |
|---|---|---|
| T001 (contract test, red) | `tasks.md` evidence red 2026-11-29: the import of `vite-ssr-server-mode` failed before the plugin existed | met |
| T002 (plugin + registration, green; prerender without `ResizeObserver` error) | `tasks.md` evidence green 2026-11-29 (`npx jest tests/docs-site/ssr-server-mode.test.ts && npm run build:site` exit 0). Reviewer re-ran `npm run build:site`: exit 0, no `ReferenceError` or `is not defined` in the log | met |
