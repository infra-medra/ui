# Review: document-toggle-switch-parity — verify

**Stage:** verify
**Verdict:** fail
**Counts:** critical 1 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-11-26

## Summary

Round 4 resolves the `[TEST]` tagging, task ordering, and `red` evidence gaps on `T002` (`medra validate document-toggle-switch-parity --stage tasks --json` now exits `0`), updates `e2e/site/toggle-switch-docs.spec.ts` to scope `"On this page"` TOC links to `nav[aria-label="On this page"]`, and passes in Chromium (`npx playwright test --reporter=list --project=site e2e/site/toggle-switch-docs.spec.ts`: `1 passed`). However, verification still fails because `T001` in `docs/changes/document-toggle-switch-parity/tasks.md:5` is checked `[x]` with no `green` or `manual` evidence recorded at all, causing `medra step` `Pre-checks (CLI)` to flag missing TDD evidence and `medra validate document-toggle-switch-parity --stage verify --json` to fail `verify.tasks-done`. In addition, minor finding `F-02` remains partially open in `e2e/site/toggle-switch-docs.spec.ts:18-22,33-34` because `<app-prose>` and `<app-code-block>` are only counted rather than checked for non-empty visibility and the console listener still omits `NG0500`–`NG0505` and non-`warning` hydration messages.

## Findings

### F-01 [critical] `T001` has no `green` or `manual` evidence recorded and fails `verify.tasks-done`

**Where:** `docs/changes/document-toggle-switch-parity/tasks.md:5` · T001 (`docs/config-flow.yaml:7,15-16`; Constitution Article V; Round 3 `F-01`)
**Problem:** While Round 4 restored `[TEST]`, test-first ordering (`T002` before `T001 [after T002]`), and `evidence red 2026-11-26` on `T002` (`docs/changes/document-toggle-switch-parity/tasks.md:3-4`), `T001` (`Update projects/site/src/app/pages/docs/components/toggle-switch.page.ts ... — verify: npm run build:site`) is marked `[x]` with no `evidence green` or `evidence manual` line. `medra step` `Pre-checks (CLI)` flags `TDD evidence: T001 has no green or manual evidence.`, and `MEDRA_SUBAGENT=1 medra validate document-toggle-switch-parity --stage verify --json` exits `1` with `verify.tasks-done` (`error`): `"T001 is not done with evidence"`. Under `testing.mode: tdd` (`docs/config-flow.yaml:7`) and Constitution Article V, the post-implementation task must record `green` evidence after `T002`'s `red` evidence and after Round 4's update to `e2e/site/toggle-switch-docs.spec.ts`.
**Fix:** Record `green` evidence on `T001` via `medra task done document-toggle-switch-parity T001 --green --run "npm run build:site && npx playwright test --reporter=list --project=site e2e/site/toggle-switch-docs.spec.ts"` (or run `npm run build:site` and the E2E spec and pass `--evidence` to `medra task done --green`) so `T001` has valid post-implementation `green` evidence and `medra validate document-toggle-switch-parity --stage verify --json` passes `verify.tasks-done`.

### F-02 [minor] E2E spec checks prose/code-block element counts instead of non-empty visibility and omits `NG0500`–`NG0505` hydration checks

**Where:** `e2e/site/toggle-switch-docs.spec.ts:18-22,33-34` · T002 (Round 3 `F-02`)
**Problem:** Round 4 scoped TOC assertions in `e2e/site/toggle-switch-docs.spec.ts:27-31` to `nav[aria-label="On this page"]`, and `npx playwright test --reporter=list --project=site e2e/site/toggle-switch-docs.spec.ts` passes (`1 passed`). However, two parts of Round 3 `F-02` remain compared with `e2e/site/checkbox-docs.spec.ts:24-28,47-56`: (1) lines `33-34` only assert `await expect(page.locator('app-prose')).toHaveCount(9)` and `await expect(page.locator('app-code-block')).toHaveCount(9)` without verifying that each `<app-prose>` and `<app-code-block> pre code` is visible and has non-empty text, and (2) lines `18-22` still check `/hydration/i` only when `msg.type() === 'warning'` without matching `NG0500`–`NG0505` across console message types.
**Fix:** Update `e2e/site/toggle-switch-docs.spec.ts` to check visibility and non-empty text on each section's `.docs-prose` and `app-code-block pre code`, and match `/hydration|NG0500|NG0501|NG0502|NG0503|NG0504|NG0505/i` regardless of `msg.type()` in the `console` listener.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `— (no spec delta)` | Fast-track documentation-only change (`docs/changes/document-toggle-switch-parity/specs/` is empty; `proposal.md:30-32`; `0/0` scenarios). All implementation and accessibility changes (`toggle-switch.page.ts`, `toggle-switch-*.demo.{ts,html}`, and `toggle-switch-*.txt`) are unchanged since Round 2 (`handoff_snapshots.check."4"` matches `"3"`) and carried from `r3`. In Round 4, `Suite: green` (`npm test` exit `0`), `medra validate document-toggle-switch-parity --stage tasks --json` exits `0`, and updated `e2e/site/toggle-switch-docs.spec.ts` (no test weakening) passes in Chromium (`npx playwright test --reporter=list --project=site e2e/site/toggle-switch-docs.spec.ts`: `1 passed`). However, `F-01` [critical] (`tasks.md:5` missing `green` evidence on `T001`; `medra validate --stage verify` fails `verify.tasks-done`) and `F-02` [minor] (`e2e/site/toggle-switch-docs.spec.ts:18-22,33-34`) remain open. | partial |
