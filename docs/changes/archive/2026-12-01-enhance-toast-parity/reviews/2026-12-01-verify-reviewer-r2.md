# Review: enhance-toast-parity — verify

**Stage:** verify
**Verdict:** pass
**Counts:** critical 0 · major 0 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-12-01

## Summary

Both r1 findings are fixed in T007. Only `toast-host.spec.ts` and `tests/parity/docs-site-wave3.test.ts` changed since r1. The OVL-020.S1 test now follows its scenario, and the stale `message-toast` comment is gone. The CLI flagged the S1 edit as a weakening, but the removed assertions only described the old drop-path setup, and the new ones assert the scenario's Then directly. The user authorized the edit, and it is recorded on T007. The suite is green, coverage is 16/16, and every requirement is met, so there are no findings.

## Findings

None.

Resolved from r1:
- **F-01 (resolved):** `projects/medra/ui/src/lib/toast/toast-host.spec.ts:65-74` now shows `{ key: 'b', detail: 'For B' }` with hosts `a` and `b` registered. It finds the stack that shows `For A` and asserts that this stack does not contain `For B`, so it now tests the key filter between hosts that OVL-020.S1 describes. The removed assertions (`toHaveLength(1)`, `toContain('For A')`, `not.toContain('For C')`) only fit the old unhosted-key setup. Finding the stack by `For A` keeps the "host `a` shows its own message" check. The scenario has lost no clause.
- **F-02 (resolved):** `tests/parity/docs-site-wave3.test.ts:39` now says ``toast `preventOpenDuplicates` ``. Compared with `b17590b`, the file changes in two places, the comment and the approved key, and its member lists are unchanged. No `.ts` file under `projects/`, `tests/` or `e2e/` still uses `message-toast`.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `OVL-020` | `toast-host.spec.ts` S1 re-checked in this round (`:65`, key `b` vs host `a`). S2–S5 (`:76`, `:94`, `:110`, `:127`) and the shared-stack fallback test (`:161`) are unchanged. T001 red, T003 green, T007 green | met |
| `OVL-032` | carried from r1: `toast-parity.spec.ts` S1–S3, container `setPaused`/`onFocusOut`, E2E hover check. T001 red, T004 green | met |
| `OVL-033` | carried from r1: `toast-parity.spec.ts` S1–S4, `icon`/`styleClass`/`data`, `addAll()`, `onClose` in the `messageTemplate` context. T001 red, T005 green | met |
| `OVL-034` | carried from r1: `toast-host.spec.ts` S1, `toast-parity.spec.ts` S2–S3, `close` vs `dismiss`/`clear`. T001 red, T005 green | met |
| `OVL-035` | carried from r1: `e2e/site/toast-docs.spec.ts` S1, full site E2E green, demo icons registered in `projects/site/src/app/app.config.ts`. T002 red, T006 green | met |
