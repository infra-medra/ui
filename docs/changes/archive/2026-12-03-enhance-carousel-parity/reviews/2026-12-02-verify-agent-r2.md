# Review: enhance-carousel-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 2
**Reviewer:** reviewer agent
**Date:** 2026-12-02

## Summary

All six round-1 findings are resolved, and the user re-approved the delta, the plan and the tasks for them:
- **F-01:** the vertical track is now `h-full`, and CNT-014.S11 in `e2e/site/carousel-review.spec.ts` checks each slide's box against the viewport.
- **F-02:** SITE-021.S4 now points at `/docs/components/meter-group`, which lists no examples, and a roadmap note records the dependency.
- **F-03:** the delta now says the edge buttons are hidden, and focus moves to the other navigation button (CNT-014.S9).
- **F-04:** the component stores `pageIndex`, so a page set before `value` loads, or kept across a tier change, stays the page the host holds.
- **F-05:** a swipe now needs |along| >= 50 and |along| > |across| (CNT-014.S10).
- **F-06:** `focusin` outside the toggle pauses autoplay (CNT-015.S9).

The test files locked by T001–T003 hash the same as in round 1, so no assertion was weakened. Coverage is 21/21, and the TSDoc, prose and changeset describe the new behavior. Two minor points remain.

## Findings

### F-07 [minor] Focus moves off a hidden edge button only when the carousel's own navigation hides it

**Where:** `projects/medra/ui/src/lib/carousel/carousel.component.ts` (`showPage`, the focus fallback after `this.pageChange.emit(current)`; the `page` effect in the constructor) · REQ CNT-014 ("when the hidden button had focus, focus SHALL move to the other navigation button")
**Problem:** `showPage()` handles the fallback, so it applies only to next, previous, indicators, swipes and autoplay. Two other paths can also hide a focused edge button, and they skip it:
- A host write to `page` goes through the effect that sets `pageIndex` directly.
- A change of `value` or of the responsive tier can make the current page the last one.

In both cases the focused button is removed and focus falls to `<body>`. The requirement sentence is not limited to navigation. CNT-014.S9 tests only the navigation path, and that path works.
**Fix:** Move the fallback into one place that every path shares. For example, use an `afterRenderEffect` that remembers whether a navigation button had focus before render and focuses the other one when that button is gone. Alternatively, narrow the delta sentence to "when navigation hides the button that had focus".

### F-08 [minor] T009's evidence command differs from its declared verify command

**Where:** `docs/changes/enhance-carousel-parity/tasks.md` (T009) · T009 / T010
**Problem:**
- T009 declares `npx jest projects/medra/ui/src/lib/carousel && …`, but its green evidence line runs a narrower command. That command lists four spec files and leaves out `carousel-autoplay-focus.spec.ts`. That file is T008's red test for CNT-015.S9, which only T010, after T009, turns green.
- The declared command could not pass at T009's checkpoint, so the task definition and its evidence disagree. The behavior is not affected: T010's evidence runs the whole carousel directory green, and the suite is green.

**Fix:** At archive, note in the task list or the harvest that T009's check excluded the T008 file on purpose. In future task lists, give a task like this a verify command that names only the spec files it turns green.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `CNT-014` | Tests: `carousel-paging.spec.ts` S1–S8 (locked, hash unchanged since r1), `carousel-review.spec.ts` S9–S10, `e2e/site/carousel-review.spec.ts` S11 (slide boxes against the viewport after next). Tasks: T001/T007 red, T004/T009 green. Code: `pageIndex`, clamped `currentPage`, `h-full` vertical track, axis comparison in `onPointerUp`, focus fallback in `showPage`. The F-07 gap is minor | met |
| `CNT-015` | Tests: `carousel-a11y.spec.ts` S1–S8 (locked, hash unchanged), `carousel-autoplay-focus.spec.ts` S9 (focus pauses, toggle resumes, focusing the toggle alone does not pause). Tasks: T002/T008 red, T005/T010 green. Code: `onFocusIn` excludes the toggle | met |
| `CNT-109` | Tests: `e2e/site/carousel-docs.spec.ts` (locked, hash unchanged). Tasks: T003 red, T006/T011 green. Docs: the Vertical demo is fixed by F-01 and checked by S11; the Autoplay prose and the changeset are updated; SITE-021.S4 is repointed to meter-group, which has no `EXAMPLES` | met |
