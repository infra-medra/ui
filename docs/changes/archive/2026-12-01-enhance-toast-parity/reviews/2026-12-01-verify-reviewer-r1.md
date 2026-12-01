# Review: enhance-toast-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 2
**Reviewer:** reviewer agent
**Date:** 2026-12-01

## Summary

All five touched requirements (OVL-020, OVL-032, OVL-033, OVL-034, OVL-035) are implemented as the deltas and plan describe. Every scenario has a test that exercises it, the suite is green, coverage is 16/16, and TDD evidence is complete. The only edit to an existing test file is the approved `'message-toast'` → `toast` key in `tests/parity/docs-site-wave3.test.ts`, and it weakens nothing. Every icon the new demos render is registered in `projects/site/src/app/app.config.ts`. The most notable finding is minor: the OVL-020.S1 test shows a message for an unhosted key `c` instead of key `b`, so it exercises the drop path rather than the key filter between two hosts.

## Findings

### F-01 [minor] OVL-020.S1 test uses key `c` instead of the scenario's key `b`

**Where:** `projects/medra/ui/src/lib/toast/toast-host.spec.ts:64-73` · OVL-020.S1
**Problem:** The scenario's When is "a message with key `b` is shown", and its Then is "this instance [`key="a"`] does not display it". The test calls `service.add({ key: 'c', ... })`. `TwoHostsComponent` registers hosts `a` and `b` but none for `c`, so `show()` drops the message (`return -1`) and it is never rendered. The assertion `not.toContain('For C')` therefore holds through the no-host drop path, not through the per-host key filter. Article XI asks a tagged test to follow its scenario. The behavior itself is still proven: the OVL-020.S2 test (`toast-host.spec.ts:87`) asserts that the `a` stack does not contain the `b` message.
**Fix:** In the OVL-020.S1 test, show `{ key: 'b', detail: 'For B', sticky: true }` and assert that the stack containing `For A` does not contain `For B`. Optionally, also assert that `For B` is rendered in a different stack.

### F-02 [minor] Stale `message-toast` name in a comment in the baseline test

**Where:** `tests/parity/docs-site-wave3.test.ts:39` · T006
**Problem:** The comment listing dropped members still says ``message-toast `preventOpenDuplicates` ``. The `expectedMembers` key below it is now `toast` (line 71), and no other file in the repo still uses that slug. The approved edit covered only the key, so leaving the comment alone was correct. It is still the last place that names the old slug.
**Fix:** With the user's authorization for this file, change the comment to ``toast `preventOpenDuplicates` ``. Otherwise, leave it and note the leftover in the archive.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `OVL-020` | `toast-host.spec.ts` S1–S5 (`:64`, `:76`, `:94`, `:110`, `:127`) plus the shared-stack fallback test (`:161`). Code: per-host `stacks` map with removal in `unregisterHost` (`toast.service.ts`), `host?.life()` fallback, `contentChild(..., { read: TemplateRef })` (`toast.component.ts`). T001 red, T003 green | met |
| `OVL-032` | `toast-parity.spec.ts` S1–S3 (`:81`, `:92`, `:107`), plus tests for focus held after pointer leaves and for sticky after hover. Code: `setPaused`/`onFocusOut`/`startTimer` in `toast-container.component.ts`. E2E hover check in `e2e/site/toast-docs.spec.ts` Life section. T001 red, T004 green | met |
| `OVL-033` | `toast-parity.spec.ts` S1–S4 (`:146`, `:158`, `:166`, `:176`). Code: `icon`/`styleClass`/`data` in `toast.types.ts` and `toast.service.ts`, `[icon]` binding and wrapper `styleClass`, `onClose` in the `messageTemplate` context, `addAll()`. T001 red, T005 green | met |
| `OVL-034` | `toast-host.spec.ts:142` (S1, service and host), `toast-parity.spec.ts:198` (S2) and `:209` (S3), plus the headless `onClose` test. Code: `close(id, reason)` vs `dismiss`/`clear`, `onClosed` wired to `closedSubject` and `host.closed`. T001 red, T005 green | met |
| `OVL-035` | `e2e/site/toast-docs.spec.ts:23` covers all nine `h2#example-*` anchors and TOC links, prose and code-block counts, and every per-section behavior, with no console or icon errors. Full site E2E is green (407 passed). Icons used (solid `star`, solid `checkCircle`, outline `xMark`, the six severity icons) are registered in `projects/site/src/app/app.config.ts`. T002 red, T006 green | met |
