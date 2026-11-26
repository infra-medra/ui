# Review: document-toggle-switch-parity — verify

**Stage:** verify
**Verdict:** fail
**Counts:** critical 1 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-11-26

## Summary

Round 3 confirms that the updated `e2e/site/toggle-switch-docs.spec.ts` now exercises all 8 interactive demos (adding Basic, Controlled direct switch click, Invalid, Reactive Forms, and a `warning` `/hydration/i` console listener) and passes in Chromium (`npx playwright test --reporter=list --project=site e2e/site/toggle-switch-docs.spec.ts` exited `0`, `1 passed`), with all Round 1 implementation/accessibility fixes (`F-02`–`F-05`) intact from Round 2. However, verification still fails because Round 2 critical finding `F-01` (`missing red in tdd`) remains unresolved: `docs/changes/document-toggle-switch-parity/tasks.md` was unchanged between Round 2 and Round 3, so `T002` still omits `[TEST]`, stays ordered `[after T001]`, and carries only stale `evidence manual` with zero `red` evidence under `testing.mode: tdd` (`docs/config-flow.yaml:7,15-16`). In addition, Round 2 minor finding `F-02` remains partially open in `e2e/site/toggle-switch-docs.spec.ts:18-33` because TOC links are not scoped to `nav[aria-label="On this page"]` and only `.first()` prose/code-block elements are checked.

## Findings

### F-01 [critical] `T002` still omits `[TEST]`, remains ordered `[after T001]`, and lacks `red` evidence under `testing.mode: tdd`

**Where:** `docs/changes/document-toggle-switch-parity/tasks.md:3-6` · T001, T002 (`docs/config-flow.yaml:7,15-16`; Constitution Article V; Round 1 `F-01`, Round 2 `F-01`)
**Problem:** `docs/changes/document-toggle-switch-parity/tasks.md:3-6` was not modified after Round 2 (`F-01`). `T002` (`Add Playwright E2E spec e2e/site/toggle-switch-docs.spec.ts`) targets a test file matching `e2e/**` and `**/*.spec.*` under `testing.mode: tdd` (`docs/config-flow.yaml:7,15-16`), yet still omits the `[TEST]` tag (masking it from `medra step`'s `[TEST]` check), remains ordered `[after T001]` instead of test-first (Constitution Article V; compare `docs/changes/archive/2026-11-25-document-checkbox-parity/tasks.md:5-8`), and records only `evidence manual 2026-11-26: npx playwright test --reporter=list --project=site e2e/site/toggle-switch-docs.spec.ts: 1 passed` with zero `red` evidence (and no refreshed `green` evidence after Round 3 updated `e2e/site/toggle-switch-docs.spec.ts`).
**Fix:** Restore `[TEST]` on the Playwright E2E task in `docs/changes/document-toggle-switch-parity/tasks.md`, order it before the page/demo implementation task, record `red` evidence via `medra task done <id> --red ...` before implementation, and record `green` evidence for the current spec via `medra task done <id> --green ...` after implementation.

### F-02 [minor] E2E spec still checks TOC links globally, checks only `.first()` prose/code-block, and limits hydration checks to `warning` messages

**Where:** `e2e/site/toggle-switch-docs.spec.ts:18-33` · T002 (Round 2 `F-02`)
**Problem:** Round 3 expanded `e2e/site/toggle-switch-docs.spec.ts:35-82` to exercise all 8 interactive demos (`Basic`, `Controlled` direct switch click, `Invalid`, `Disabled`, `Template Driven`, `Reactive Forms`, `Signal Forms`, and `Accessibility`), and `npx playwright test --reporter=list --project=site e2e/site/toggle-switch-docs.spec.ts` passes (`1 passed`). However, three narrower gaps from Round 2 `F-02` remain compared with `e2e/site/checkbox-docs.spec.ts:25,33-57`: (1) lines `27-30` assert `page.locator(\`a[href$="#${id}"]\`)` anywhere on the page without scoping to `nav[aria-label="On this page"]` (or asserting TOC link count/labels), (2) lines `32-33` assert only `page.locator('app-prose').first()` and `page.locator('app-code-block').first()`, which correspond to the intro prose and `Import` snippet (`projects/site/src/app/pages/docs/components/toggle-switch.page.ts:77,80`) rather than verifying each of the 8 section `<app-prose>` and `<app-code-block> pre code` blocks (`toggle-switch.page.ts:82-120`), and (3) lines `18-22` check `/hydration/i` only when `msg.type() === 'warning'` without matching `NG0500`–`NG0505` across message types.
**Fix:** Scope the TOC assertions in `e2e/site/toggle-switch-docs.spec.ts` to `page.getByRole('navigation', { name: 'On this page' })`, assert non-empty visibility on each section's `<app-prose>` and `<app-code-block> pre code`, and match `/hydration|NG0500|NG0501|NG0502|NG0503|NG0504|NG0505/i` regardless of console message type.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `— (no spec delta)` | Fast-track documentation-only change (`docs/changes/document-toggle-switch-parity/specs/` is empty; `proposal.md:27-32`; `0/0` scenarios). Implementation/a11y fixes in `toggle-switch.page.ts`, demos, and `.txt` files carried from `r2` (`handoff_snapshots.check` confirms only `e2e/site/toggle-switch-docs.spec.ts` changed since Round 2). In Round 3, `Suite: green` (`npm test` exit `0`), `e2e/site/toggle-switch-docs.spec.ts:35-82` exercises all 8 demos and passes (`npx playwright test --reporter=list --project=site e2e/site/toggle-switch-docs.spec.ts`: `1 passed`), while `F-01` [critical] (`tasks.md:3-6` missing `[TEST]`/`red` in `tdd`) and `F-02` [minor] (`e2e/site/toggle-switch-docs.spec.ts:18-33`) remain open. | partial |
