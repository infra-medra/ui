# Review: add-toggle-switch-handle-template — verify

**Stage:** verify
**Verdict:** fail
**Counts:** critical 1 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-11-26

## Summary

Verification fails with 1 critical and 1 minor finding. Round 1 findings `F-01` through `F-04` were addressed in the code, delta spec, styles, unit test, and Playwright selector scoping (`CHO-099.S1` now maps 1/1 in `medra coverage` with a green suite, and `thumbVariants` adds flex centering plus `text-surface-700 dark:text-surface-700`). However, `tasks.md` marks `T001`–`T003` as `[x]` without any `red` or `green` CLI evidence lines, causing `medra validate --stage verify` to fail `verify.tasks-done` under `testing.mode: tdd`. Additionally, `e2e/site/toggle-switch-docs.spec.ts` still omits a `.dark` contrast verification on the custom handle thumb.

## Findings

### F-01 [critical] Missing TDD and completion evidence on tasks `T001`–`T003`

**Where:** `docs/changes/add-toggle-switch-handle-template/tasks.md:3-5` · `T001`, `T002`, `T003` (`CHO-099`)
**Problem:** `docs/config-flow.yaml:7` configures `testing.mode: tdd`, yet `Pre-checks (CLI)` reports that `T001 [TEST]` has no `red` evidence and `T002` and `T003` have no `green` or `manual` evidence. `tasks.md:3-5` marks `T001`–`T003` as `[x]` with zero indented evidence lines, and `MEDRA_SUBAGENT=1 medra validate add-toggle-switch-handle-template --stage verify --json` fails with three `verify.tasks-done` error findings (`"T001 is not done with evidence"`, `"T002 is not done with evidence"`, `"T003 is not done with evidence"`). Under Constitution Article V and verify rules, missing `red` evidence in `tdd` mode blocks verification.
**Fix:** Record CLI-owned task evidence via `medra task done add-toggle-switch-handle-template <task>` (`red` evidence for `T001 [TEST]` and `--run` / `green` evidence for `T002` and `T003`) without hand-editing `tasks.md`, and confirm `medra validate add-toggle-switch-handle-template --stage verify --json` passes `verify.tasks-done`.

### F-02 [minor] Playwright docs test does not assert dark-mode contrast on the custom handle thumb

**Where:** `e2e/site/toggle-switch-docs.spec.ts:77-83` · `CHO-099` / Constitution Article V
**Problem:** `projects/medra/ui/src/lib/toggle-switch/toggle-switch.styles.ts:45` sets `text-surface-700 ... dark:text-surface-700` on `thumbVariants` alongside `bg-white`, and `e2e/site/toggle-switch-docs.spec.ts:79-82` now scopes the `'O'` and `'I'` checks to `tplDemo.locator('span[aria-hidden="true"]').nth(1)`. However, the Playwright test only exercises light mode and does not toggle `.dark` to verify computed foreground/background contrast on the thumb in a real browser as requested in R1 `F-02` and `F-04`.
**Fix:** In `e2e/site/toggle-switch-docs.spec.ts`, enable `.dark` (via the theme toggle or `document.documentElement.classList.add('dark')`) and assert that `tplThumb` renders dark foreground `color` contrasting with its `#ffffff` (`rgb(255, 255, 255)`) background inside `app-toggle-switch-template-demo`.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `CHO-099` | `medra coverage`: `CHO-099.S1` at `projects/medra/ui/src/lib/toggle-switch/toggle-switch.component.spec.ts:152-178` (`suite: green`); implemented in `projects/medra/ui/src/lib/toggle-switch/toggle-switch.component.ts:8-11,55-59,65`, `toggle-switch.styles.ts:45`, and `projects/medra/ui/src/public-api.ts:121`; E2E check in `e2e/site/toggle-switch-docs.spec.ts:77-82` (task evidence lines missing in `tasks.md:3-5` per F-01) | met |
