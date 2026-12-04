# Review: document-toggle-switch-parity — verify

**Stage:** verify
**Verdict:** fail
**Counts:** critical 1 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-11-26

## Summary

Round 2 verification resolves all four implementation/accessibility defects from Round 1 (`F-02` through `F-05`): `projects/site/src/app/pages/docs/components/toggle-switch.page.ts` now uses `example-*` IDs with zero DOM ID collisions, the Template Driven and Signal Forms demos accurately reflect form validation state on submit and toggle, every switch has an associated `<label>` / `inputId`, and `e2e/site/toggle-switch-docs.spec.ts` passes in Chromium (`1 passed`) with all 8 demos verified working cleanly and zero console or hydration warnings. However, verification still fails because Round 1 finding `F-01` (`missing red in tdd`) was not resolved: `[TEST]` was removed from `T002` in `docs/changes/document-toggle-switch-parity/tasks.md:5-6` while leaving the E2E spec task ordered `[after T001]` with `evidence manual` and zero `red` evidence under `testing.mode: tdd` (`docs/config-flow.yaml:7,15-16`). Additionally, one minor gap from Round 1 `F-06` remains in `e2e/site/toggle-switch-docs.spec.ts:18-61`.

## Findings

### F-01 [critical] `T002` strips `[TEST]` and remains ordered `[after T001]` without `red` evidence under `testing.mode: tdd`

**Where:** `docs/changes/document-toggle-switch-parity/tasks.md:3-6` · T001, T002 (`docs/config-flow.yaml:7,15-16`; Round 1 `F-01`)
**Problem:** Although `T001` and `T002` are now checked (`- [x]`) and `medra validate document-toggle-switch-parity --stage tasks --json` exits `0`, Round 1 `F-01` was bypassed rather than fixed: `[TEST]` was removed from `T002` (`Add Playwright E2E spec e2e/site/toggle-switch-docs.spec.ts`), which targets `e2e/site/toggle-switch-docs.spec.ts` (matching `e2e/**` and `**/*.spec.*` in `docs/config-flow.yaml:15-16` under `testing.mode: tdd` at `docs/config-flow.yaml:7`). `T002` remains ordered `[after T001]` and both `T001` and `T002` carry only `evidence manual 2026-11-26` with zero `red` evidence even after expanding `e2e/site/toggle-switch-docs.spec.ts` for Round 2.
**Fix:** Restore `[TEST]` on the E2E test task in `docs/changes/document-toggle-switch-parity/tasks.md`, order it before the implementation task (consistent with archived parity changes such as `docs/changes/archive/2026-11-25-document-checkbox-parity/tasks.md:5-8`), record failing `red` evidence via `medra task done <id> --red ...` before implementation, and record `green` evidence after implementation.

### F-02 [minor] E2E spec still omits hydration-warning checks, prose/code-block assertions, and 3 of 8 interactive demos

**Where:** `e2e/site/toggle-switch-docs.spec.ts:18-61` · T002 (Round 1 `F-06`)
**Problem:** Round 2 expanded `e2e/site/toggle-switch-docs.spec.ts` to assert `console` errors, `a[href$="#${id}"]` TOC links, Template Driven and Signal Forms submit invalid states, and Accessibility label click + `Space` key toggle (`npx playwright test --reporter=list --project=site e2e/site/toggle-switch-docs.spec.ts` passes `1 passed`). However, compared with Round 1 `F-06` and `e2e/site/checkbox-docs.spec.ts:25,33-57`, the spec still: (1) checks only `msg.type() === 'error'` at lines `18-22` without checking Angular hydration warnings (`NG0500`–`NG0505`), (2) asserts `a[href$="#${id}"]` anywhere on the page at line `29` without scoping to `nav[aria-label="On this page"]` or checking `<app-prose>` and `<app-code-block> pre code` visibility/content, and (3) leaves `Basic`, `Controlled` (direct switch click), `Invalid`, and `Reactive Forms` unexercised in Playwright. (All 8 demos, 12 TOC links, unique IDs, and zero console/hydration warnings were independently verified in Chromium during this check.)
**Fix:** Update `e2e/site/toggle-switch-docs.spec.ts` to fail on `NG0500`–`NG0505` / `hydration` console messages, scope TOC checks to `nav[aria-label="On this page"]` alongside visible non-empty prose and `<app-code-block>` checks per section, and test `Basic`, `Controlled` (direct switch click), `Invalid`, and `Reactive Forms` interactively.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `— (no spec delta)` | Fast-track documentation-only change (`docs/changes/document-toggle-switch-parity/specs/` is empty; `proposal.md:30-32`). R1 findings `F-02`–`F-05` are verified resolved in `projects/site/src/app/pages/docs/components/toggle-switch.page.ts:38-47,82-120`, `projects/site/src/app/pages/docs/components/demos/toggle-switch-{controlled,disabled,invalid,signal-forms,template-driven}.demo.*`, and `projects/site/src/content/docs/toggle-switch-template-driven.txt:1`; `Suite: green` (`npm test` exit `0`), `npx playwright test --reporter=list --project=site e2e/site/toggle-switch-docs.spec.ts` passes (`1 passed`), and independent Chromium inspection confirms all 8 demos, accessible names, and zero console/hydration warnings. However, `F-01` [critical] (`tasks.md:3-6` missing `red` in `tdd`) and `F-02` [minor] remain open (`gates.proposal.status: stale` also remains in `medra status` for human confirmation at the gate). | partial |
