# Review: add-toggle-switch-handle-template — verify

**Stage:** verify
**Verdict:** fail
**Counts:** critical 1 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-11-26

## Summary

Verification in round 3 fails with 1 critical and 1 minor finding. No code or test files changed since round 2 (`changed_since_previous: []`, `suite: green`), and while `T002` and `T003` now have `green` and `manual` evidence lines in `tasks.md:5,7`, `T001 [TEST]` at `tasks.md:3` still has no `red` TDD evidence line, causing `verify.tasks-done` to fail under `testing.mode: tdd`. Additionally, the minor finding from round 2 remains open because `e2e/site/toggle-switch-docs.spec.ts:77-83` still does not assert dark-mode contrast on the custom handle thumb.

## Findings

### F-01 [critical] Missing `red` TDD evidence on task `T001`

**Where:** `docs/changes/add-toggle-switch-handle-template/tasks.md:3` · `T001` (`CHO-099`)
**Problem:** Although `T002` and `T003` now record `green` and `manual` evidence at `tasks.md:5,7` (partially resolving round 2 `F-01`), `T001 [TEST]` at `tasks.md:3` is marked `[x]` with no indented `red` evidence line. `docs/config-flow.yaml:7` sets `testing.mode: tdd`, `medra step` Pre-checks reports `TDD evidence: T001 [TEST] has no \`red\` evidence.`, and `MEDRA_SUBAGENT=1 medra validate add-toggle-switch-handle-template --stage verify --json` still fails `verify.tasks-done` (`"T001 is not done with evidence"`). Under `testing.mode: tdd` and Constitution Article V, missing `red` evidence on a `[TEST]` task is a critical verification failure.
**Fix:** Record `red` evidence for `T001` via the CLI (`medra task done add-toggle-switch-handle-template T001 --kind red --evidence "<failing test output summary>"` or `--run` on the failing test state, without hand-editing `tasks.md`), and confirm `MEDRA_SUBAGENT=1 medra validate add-toggle-switch-handle-template --stage verify --json` reports zero `verify.tasks-done` errors.

### F-02 [minor] Playwright docs test does not assert dark-mode contrast on the custom handle thumb

**Where:** `e2e/site/toggle-switch-docs.spec.ts:77-83` · `CHO-099` / Constitution Article V
**Problem:** Carried from round 2 `F-02`: no code or test files changed since round 2 (`changed_since_previous: []`; identical snapshot hash in `.medra.yaml:67,99`). `projects/medra/ui/src/lib/toggle-switch/toggle-switch.styles.ts:45` styles `thumbVariants` with `bg-white text-surface-700 ... dark:text-surface-700`, but `e2e/site/toggle-switch-docs.spec.ts:77-83` only checks `'O'` and `'I'` inside `tplThumb` in light mode without toggling `.dark` or checking computed foreground/background contrast in a real browser.
**Fix:** In `e2e/site/toggle-switch-docs.spec.ts`, enable `.dark` (via the theme toggle or `document.documentElement.classList.add('dark')`) and assert that `tplThumb` renders dark foreground `color` contrasting with its `#ffffff` (`rgb(255, 255, 255)`) background inside `app-toggle-switch-template-demo`.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `CHO-099` | Carried from r2 (`changed_since_previous: []`): `medra coverage` cites `CHO-099.S1` at `projects/medra/ui/src/lib/toggle-switch/toggle-switch.component.spec.ts:152-178` (`suite: green`); implemented in `projects/medra/ui/src/lib/toggle-switch/toggle-switch.component.ts:8-11,55-59,65`, `projects/medra/ui/src/lib/toggle-switch/toggle-switch.styles.ts:45`, and `projects/medra/ui/src/public-api.ts:121`; E2E check in `e2e/site/toggle-switch-docs.spec.ts:77-82`. `tasks.md:5,7` now has `T002` (`green`) and `T003` (`manual`) evidence, while `T001` (`tasks.md:3`) still lacks `red` evidence per `F-01`. | met |
