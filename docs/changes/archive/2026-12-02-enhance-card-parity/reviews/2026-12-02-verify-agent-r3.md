# Review: enhance-card-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-12-02

## Summary

T007 fixes r2 F-01. I checked the merged classes with a throwaway probe outside the repo, deleted afterwards. The host of each tag now has the same `rounded-md` shape as its span, and both the light and the dark hover states keep the `-700` background (about 5.0:1 for success, 5.9:1 for info). The roadmap item now also records Tag's host-class duplication and its hover colors, and since r2 no other file changed apart from the demo and the roadmap. Coverage is 7/7, the suite is green and the full-site E2E passed (433) on the T006 build. One small gap remains: the tag's dark-mode pressed (`:active`) state.

## Status of r2 findings

| r2 | Status | Evidence |
|---|---|---|
| F-01 tag host background and hover contrast | fixed | `card-advanced.demo.html:18-27`. For each tag, the probe printed:<br>**Host:** `inline-flex rounded-md bg-success-700 hover:bg-success-700 dark:bg-success-700 dark:hover:bg-success-700`. The host has the same radius as the span, so its background no longer shows square corners behind the tag.<br>**Span:** `… bg-success-700 dark:bg-success-700 hover:bg-success-700 dark:hover:bg-success-700 … rounded-md text-white`. The library's `hover:bg-success-600` and `dark:hover:bg-success-500` are gone.<br>The info tag gives the equivalent result. T007 has green evidence. `roadmap/roadmap-execucao.md` extends the palette item with the Tag host-class duplication and its hover colors, written in Portuguese under the `roadmap/` exception. |
| r1 F-05 loose E2E assertions | open, deferred by the user | The file is locked and unchanged. Consider recording it as a lesson at archive. |

## Findings

### F-01 [minor] Tag's dark-mode pressed state still drops to failing contrast

**Where:** `projects/site/src/app/pages/docs/components/demos/card-advanced.demo.html:18-27`; root cause in `projects/medra/ui/src/lib/button/button.styles.ts:26-27` (`FILLED_SEVERITY_CLASSES`) · CNT-103, Constitution Article VI
**Problem:** The merged span still has `dark:active:bg-success-400` and `dark:active:bg-info-400`, because the demo overrides `hover:` but not `active:`. In dark mode, holding the mouse button down on a tag shows white `text-xs` text at about 1.74:1 on green-400 and about 2.14:1 on sky-400. In light mode `active:bg-*-700` already matches. The state is brief and only appears on a non-interactive element. The roadmap item names hover colors but not active ones.
**Fix:** Either:
- add `dark:active:bg-success-700` and `dark:active:bg-info-700` to the two tags in the demo, or
- change "cores de hover" to "cores de hover e active" in the roadmap item and leave the demo as it is. The future Tag change removes interaction states from the non-interactive tag in any case.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `CNT-001` | Carried from r2: `card-layout.spec.ts:83-167` covers S1–S6 (T001 red, T003 green), and `card-review.spec.ts` covers the nested-card and `@if` regression cases (T005 red, T006 green). No card source or spec changed since r2. | met |
| `CNT-103` | `e2e/site/card-docs.spec.ts:14-87` (T002 red). T007 green evidence re-runs it after the tag class change. The full-site E2E run (433 passed) was on the T006 build, and only the Advanced demo's tag classes changed since then. Some clauses are still only partly scoped (r1 F-05, deferred). | met |
