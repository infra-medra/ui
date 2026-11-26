# Review: document-toggle-switch-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-11-26

## Summary

Round 5 passes verification with one minor finding (`pass-with-findings`). Critical finding `F-01` from Round 4 is resolved: `T001` in `docs/changes/document-toggle-switch-parity/tasks.md:5-6` now records `evidence manual 2026-11-26: npm run build:site exited 0 and toggle-switch-docs.spec.ts passed`, `medra step` `Pre-checks (CLI)` passes with zero flagged TDD issues (`T002` has `red` and `T001` has `manual`), `medra validate document-toggle-switch-parity --stage tasks --json` exits `0`, and `Suite: green` (`npm test`). No code changed since Round 4 (`changed_since_previous` is empty), so implementation, accessibility, and Chromium E2E evidence (`1 passed`) carry forward cleanly, while minor finding `F-01` (Round 4 `F-02`) remains open in `e2e/site/toggle-switch-docs.spec.ts:18-22,33-34` because `<app-prose>` and `<app-code-block>` are only counted rather than checked for non-empty visibility and the console listener omits `NG0500`–`NG0505` and non-`warning` hydration messages.

## Findings

### F-01 [minor] E2E spec checks prose/code-block element counts instead of non-empty visibility and omits `NG0500`–`NG0505` hydration checks

**Where:** `e2e/site/toggle-switch-docs.spec.ts:18-22,33-34` · T002 (Round 4 `F-02`)
**Problem:** `e2e/site/toggle-switch-docs.spec.ts` is unchanged since Round 4 (`handoff_snapshots.check."5"` matches `"4"`), so the two minor parity gaps with `e2e/site/checkbox-docs.spec.ts:24-28,47-56` remain open: (1) lines `33-34` only assert `await expect(page.locator('app-prose')).toHaveCount(9)` and `await expect(page.locator('app-code-block')).toHaveCount(9)` without verifying that each `<app-prose>` and `<app-code-block> pre code` is visible and has non-empty text, and (2) lines `18-22` check `/hydration/i` only when `msg.type() === 'warning'` without matching `NG0500`–`NG0505` across console message types.
**Fix:** Update `e2e/site/toggle-switch-docs.spec.ts` to check visibility and non-empty text on each section's `<app-prose>` and `<app-code-block> pre code`, and match `/hydration|NG0500|NG0501|NG0502|NG0503|NG0504|NG0505/i` regardless of `msg.type()` in the `console` listener.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `— (no spec delta)` | Fast-track documentation-only change (`docs/changes/document-toggle-switch-parity/specs/` is empty; `proposal.md:30-32`; `0/0` scenarios). No code changed since Round 4 (`handoff_snapshots.check."5"` matches `"4"`), so verified implementation/accessibility evidence (`toggle-switch.page.ts`, `toggle-switch-*.demo.{ts,html}`, `toggle-switch-*.txt`, and Playwright Chromium `e2e/site/toggle-switch-docs.spec.ts`: `1 passed`) carries from `r4` (`r2`/`r3`/`r4`). In Round 5, `T002 [TEST]` has `evidence red` and `T001` has `evidence manual` (`tasks.md:3-6`), `medra step` `Pre-checks (CLI)` reports all 2 tasks valid, `medra validate document-toggle-switch-parity --stage tasks --json` exits `0`, and `Suite: green` (`npm test` exit `0`), with one minor finding (`F-01`) carried from Round 4 `F-02`. | met |
