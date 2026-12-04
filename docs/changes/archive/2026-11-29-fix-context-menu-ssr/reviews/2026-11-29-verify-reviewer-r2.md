# Review: fix-context-menu-ssr — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-11-29

## Summary

F-01 from r1 is resolved. The NAV-010.S1 test at `context-menu.directive.spec.ts:350` now carries its scenario ID, and `medra coverage` reports 2/2 scenarios cited. I decoded the T001 lock snapshot (hash `7effc3b8…`) and diffed it against the current spec (hash `a3975f32…`). The only difference is the title on line 350, so no assertion, body or other test changed. The CLI flags the file as "weakening" only because a title was renamed. The implementation file and changeset have the same hashes in the check-1 and check-2 snapshots. The one remaining minor finding is that the edit to the locked T001 file was not recorded through `--allow-test-edit --reason`, so the CLI lock still holds the old hash.

`tests/docs-site/ssr-server-mode.test.ts` also changed between rounds (`28f99add…` to `96c82e58…`; it now exercises the `transform` hook). That file belongs to the sibling change `fix-site-ssr-server-mode`, where it answers that change's r1 F-01. It does not implement or test NAV-010, so this report does not judge it, as in r1.

## Findings

### F-01 [minor] The edit to the locked T001 test file has no CLI authorization record

**Where:** `projects/medra/ui/src/lib/context-menu/context-menu.directive.spec.ts:350` · T001 (NAV-010.S1)
**Problem:** `tasks.md` states that a locked `[TEST]` file may change only with the user's explicit authorization, recorded through `medra task done … --allow-test-edit --reason`. In `.medra.yaml`, `test_hashes.T001` still holds `7effc3b8…`, while the file on disk is `a3975f32…`. `tasks.md` has no evidence line or reason for the edit, and `.medra.yaml` has no `allow`, `reason` or edit entry. According to the dispatch, the user authorized the rename in conversation. The content is harmless: the decoded snapshot differs only in the test title. But the authorization lives only in the conversation, and the lock no longer matches the file.
**Fix:** Run `MEDRA_SUBAGENT=1 medra task done fix-context-menu-ssr T001 --allow-test-edit --reason "user-authorized title-only rename to tag NAV-010.S1 (verify r1 F-01)"`, adding the `--run`/`--evidence` options the CLI asks for. That records the authorization and moves the T001 lock to the current hash. This is CLI-owned state, so do not edit `.medra.yaml` or `tasks.md` by hand.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `NAV-010` | S1: `context-menu.directive.spec.ts:350`, now tagged `NAV-010.S1`. The body is unchanged and asserts Given (touch starts on host), When (touchend at 300 ms, before the 500 ms default) and Then (`menuPanel()` null). S2: `context-menu.directive.spec.ts:492`, carried from r1 (T001 red, T002 green; test body byte-identical to the T001 snapshot). Implementation `context-menu.directive.ts`: unchanged since r1 (`64699520…` in both check snapshots), carried from r1. CLI coverage 2/2; suite green (`npm test`, exit 0, 2026-11-29T22:47:05Z). | met |
