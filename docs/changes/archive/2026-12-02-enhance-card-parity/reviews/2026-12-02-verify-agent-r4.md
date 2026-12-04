# Review: enhance-card-parity — verify

**Stage:** verify
**Verdict:** pass
**Counts:** critical 0 · major 0 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-12-02

## Summary

T008 fixes r3 F-01. I rendered the tag markup exactly as it appears in the demo file in a throwaway probe outside the repo, deleted afterwards. Every background state of both tags is now `-700` in light and dark mode: default, hover and active. That gives about 5.0:1 for success and 5.9:1 for info with white `text-xs`. The demo and the roadmap item are the only files changed since r3, coverage is 7/7 and the suite is green, so no requirement is left with a gap or an open finding. r1 F-05 is still deferred by the user's decision, as recorded below.

## Status of earlier findings

| Finding | Status | Evidence |
|---|---|---|
| r3 F-01 dark pressed-state contrast | fixed | `card-advanced.demo.html:18-27`. Merged classes on the success span: `active:bg-success-700 bg-success-700 dark:active:bg-success-700 dark:bg-success-700 dark:hover:bg-success-700 … hover:bg-success-700 … rounded-md text-white text-xs`. The info span has the `info` equivalent, and the hosts carry `rounded-md` plus the same `-700` classes. No `-400`/`-500`/`-600` background is left on either tag. T008 has green evidence. `roadmap/roadmap-execucao.md` now names both hover and active colors in the Tag problems. |
| r1 F-05 loose E2E assertions | deferred by the user | `e2e/site/card-docs.spec.ts` is locked and unchanged. Consider recording it as a lesson at archive. |

## Findings

None.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `CNT-001` | Carried from r3: `card-layout.spec.ts:83-167` covers S1–S6 (T001 red, T003 green), and `card-review.spec.ts` covers the nested-card and `@if` regression cases (T005 red, T006 green). No card source or spec changed since r3. | met |
| `CNT-103` | `e2e/site/card-docs.spec.ts:14-87` (T002 red, T004 green). T008 green evidence re-runs it after the tag class change; only the Advanced demo's tag classes changed since the T006 full-site run (433 passed). Some clauses are still only partly scoped (r1 F-05, deferred by the user). | met |
