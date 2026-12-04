# Review: enhance-carousel-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-12-02

## Summary

r2 F-07 is resolved through option A, which the user approved, with the gates re-approved under T012. The delta, the plan, the TSDoc and the changeset now all limit the focus move to the carousel's own navigation. That matches the code: `showPage()` is the only place that moves focus, and the previous and next buttons, the indicators (`goToPage`), swipes (`onPointerUp` calls `next`/`prev`) and autoplay (`advanceAutoplay`) all go through it. No code changed in this round. Every locked test file hashes the same as in r2. The only open item is r2 F-08, a mismatch in the task evidence that does not affect behavior; the implementer will note it at archive, so it is carried forward.

## Findings

### F-08 [minor] T009's evidence command differs from its declared verify command (carried from r2)

**Where:** `docs/changes/enhance-carousel-parity/tasks.md` (T009) · T009 / T010
**Problem:** T009 declares `npx jest projects/medra/ui/src/lib/carousel && …` as its verify command. Its green evidence runs a narrower list that leaves out `carousel-autoplay-focus.spec.ts`. That file holds T008's red test, which only T010 turns green. T010's evidence then runs the whole carousel directory green, and the suite is green, so behavior is not affected. The implementer has said this will be noted at archive and the file is unchanged, so the finding stays open.
**Fix:** At archive, record in the harvest that T009's check deliberately excluded the T008 spec. In future task lists, give a task that runs before a later red test is made green a verify command that names only the spec files it turns green.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `CNT-014` | The delta sentence "when navigation, an indicator, a swipe or autoplay hides the focused button, focus SHALL move to the other navigation button" matches the fallback in `showPage()`, which all four paths reach. Plan "Edges and focus" puts host `page` writes and `value` or tier changes out of scope. The TSDoc Paging paragraph ("when navigation hides the focused button") and the changeset ("When the carousel's own navigation hides the focused previous or next button…") agree. Tests carried from r2: `carousel-paging.spec.ts` S1–S8, `carousel-review.spec.ts` S9–S10, `e2e/site/carousel-review.spec.ts` S11, with hashes unchanged. T012 green | met |
| `CNT-015` | Carried from r2 (`carousel-a11y.spec.ts` S1–S8, `carousel-autoplay-focus.spec.ts` S9, hashes unchanged); the component code is unchanged since r2 | met |
| `CNT-109` | Carried from r2 (`e2e/site/carousel-docs.spec.ts`, hash unchanged); the coordinator reports the full site E2E at 445/445 after r2, including the repointed SITE-021.S4 | met |
