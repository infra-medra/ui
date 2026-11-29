# Review: fix-ssr-browser-globals — verify

**Stage:** verify
**Verdict:** pass
**Counts:** critical 0 · major 0 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-11-29

## Summary

Both round-1 minors are resolved and nothing regressed, so this round passes with no findings.

- **F-01 (r1) is resolved.** The drawer (`drawer.component.ts:243-248`), tree (`tree.component.ts:547-548`) and tree-table (`tree-table.component.ts:973-974`) pollers now check `typeof view?.requestAnimationFrame === 'function'` before calling it. Dialog-shell `sizeStyle` (`dialog-shell.component.ts:253-255`) checks that both `innerWidth` and `innerHeight` are numbers. On a domino server window, each fallback branch now runs: drawer enters directly, dialog falls back to `customSize()`, and the pollers return early. The plan's Summary and D-02 now say that the server `defaultView` is a domino window without those members.
- **The remaining `!view` checks are safe.** They are in data-table `:1449` and `:4852`, splitter `:247`, galleria `:309` and carousel `:300`. Each one sits after an `isPlatformBrowser` return or inside `afterNextRender`, which matches the corrected D-02.
- **F-02 (r1) is resolved.** `globalMemberRead` (`tests/ui-library/no-browser-globals.test.ts:69-94`) now reports browser globals read as members of `globalThis`, `self` or `window`. It covers property access, string-literal element access and object destructuring in a variable declaration. Destructuring keys are treated as non-references (`:58`). The `window.x` property form is excluded so it is not reported twice (`:107`). Self-test lines 12–15 check the new forms. Lines 16–17 (`this.self.document`, `{ document: own } = this`) check that look-alikes are not flagged. None of the original sample lines or expectations was removed or loosened.

A note for the gate: `medra status` reports the plan gate as `stale`, because plan.md was edited after approval to fix F-01. A human must re-approve it. This is a workflow action, not an implementation defect.

## Findings

None.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `CNT-015` | Unchanged since r1: `carousel.component.spec.ts:132`, `:159`, `:358`, `:437` (S4 server); `carousel.component.ts:239` platform guard; `medra coverage` 14/14 scenarios covered | met |
| `CNT-016` | Unchanged since r1: `galleria.component.spec.ts:78`, `:88`, `:253`, `:210` (S4 server); `galleria.component.ts:635` platform guard | met |
| `FBK-002` | Unchanged since r1: `message.component.spec.ts:64`, `:79`, `:152`, `:161`, `:168` (S5 server); `message.component.ts:681` platform guard | met |
| `UTL-018` | `tests/ui-library/no-browser-globals.test.ts` S1 scan plus an extended scanner self-test (now also covers `globalThis`/`self` member reads and destructuring). API-checked fallbacks are in drawer, dialog-shell, tree and tree-table. Re-run this round: 6 focused suites passed (156 tests: the scanner plus drawer, dialog, tree and tree-table); `tsc -p projects/medra/ui/tsconfig.lib.json --noEmit` exited 0. The implementer reports full `npm test` at 6284 passed and the Playwright dialog/drawer/tree/tree-table specs at 6/6 | met |
