# Review: fix-context-menu-ssr — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-11-29

## Summary

The change implements the server clause of NAV-010 the way the plan describes (D-01). The global-listener `effect()` returns before touching any browser global unless `isPlatformBrowser(PLATFORM_ID)` is true, and in the browser it registers on the injected `DOCUMENT`. The NAV-010.S2 test covers every Given/When/Then clause, and T001 records a real red result. The context-menu spec was not weakened: the only edited line is the `PLATFORM_ID` import. One minor finding: the existing test for NAV-010.S1 is not tagged with its scenario ID, so the CLI reports S1 as uncovered. The site Vite plugin and the tree-table spec edits in the working tree belong to the sibling changes `fix-site-ssr-server-mode` and `fix-tree-table-spec-types`, so this report does not judge them.

## Findings

### F-01 [minor] NAV-010.S1 test does not cite its scenario ID

**Where:** `projects/medra/ui/src/lib/context-menu/context-menu.directive.spec.ts:350` · NAV-010 (NAV-010.S1)
**Problem:** The CLI coverage pre-check reports "1/2 scenarios cited by a test; uncovered: NAV-010.S1". The plan's Test Strategy maps NAV-010.S1 to an "existing, unchanged" test. That test exists (`'touchend before pressDelay elapses cancels the long-press'`), and it asserts every clause of the scenario: a touch starts on the host (Given), the touch ends at 300 ms, before the 500 ms default delay (When), and `menuPanel()` is null after the timer runs out (Then). Its name does not contain `NAV-010.S1`, though, so `medra coverage` cannot link the scenario to the test. Because NAV-010 is MODIFIED in this change, the requirement shows up as only partly traced.
**Fix:** Rename the test to `'NAV-010.S1: touchend before pressDelay elapses cancels the long-press'`. T001 has locked this spec file, so make the rename with `medra task done … --allow-test-edit --reason "tag existing NAV-010.S1 test with its scenario ID"`, and only with the user's explicit authorization. If that is not authorized now, open a follow-up to add the tag before archive.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `NAV-010` | S2: `context-menu.directive.spec.ts:492` (T001 red, T002 green; `npx jest projects/medra/ui/src/lib/context-menu` and `npm run build:site` exit 0). S1: untagged existing test at `context-menu.directive.spec.ts:350` asserts all clauses (see F-01). Browser global behavior: existing `global` tests at `context-menu.directive.spec.ts:291-319` exercise the injected-`DOCUMENT` path. Suite green: `npm test` and site Playwright, per the dispatch. | met |
