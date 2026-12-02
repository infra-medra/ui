# Review: enhance-card-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-12-02

## Summary

Round 2 fixes the findings the user chose to fix in r1: F-01, F-02, F-04 and F-06. F-03 is recorded as a backlog item, and F-05 stays open by the user's decision because its E2E file is locked. T005 has red evidence and T006 green, and coverage is still 7/7. No test file locked in r1 was changed. The only finding is F-01 below and it is minor: the tag override classes in the Advanced demo also land on the `med-tag` host and leave its hover colors at failing contrast.

## Status of r1 findings

| r1 | Status | Evidence |
|---|---|---|
| F-01 nested-card regions | fixed | `card.component.ts:111-118` passes `{ descendants: false }` to all four slot queries. `card-review.spec.ts` asserts that the outer card has only its body region, while the inner card keeps 3 regions with its own banner and divider. The second case shows that slots inside `@if` still count as direct children and are detected, and that they are removed when the condition turns false. T005 red evidence shows the outer `<div />` region before the fix. |
| F-02 Advanced demo contrast | fixed for the default state | A throwaway probe, run outside the repo and then deleted, checked the merged classes. **Avatar:** the inner span's classes are `bg-warn-500 dark:bg-warn-400 … text-lg text-surface-950`; `text-white` was removed by `mergeClasses` and the initials "HB" render. That is about 9.4:1 in light mode, and about 12:1 in dark mode because `surface-950` maps to zinc-950 under `.dark`. **Tags:** the span carries `bg-success-700 dark:bg-success-700` (about 5.0:1) and `bg-info-700 dark:bg-info-700` (about 5.9:1). The overrides replaced `bg-*-500` and `dark:bg-*-600`, so the merged background applies. See F-01 below for the hover state and the host. |
| F-03 palette contrast | recorded | `roadmap/roadmap-execucao.md` has a new "Pendência: contraste da paleta de severidades" entry, written in Portuguese as the `roadmap/` exception allows. It covers Button, Avatar, Tag and Badge in both themes and an automated contrast check. |
| F-04 changeset | fixed | `.changeset/card-parity.md` now says that `medCardHeader`/`medCardFooter` content is not shown without the directives (the header used to render without them). It also says nested cards no longer draw empty regions. |
| F-05 loose E2E assertions | open, deferred by the user | `e2e/site/card-docs.spec.ts` is locked after T002, and the user chose not to authorize a test edit. Consider recording it as a lesson at archive. |
| F-06 directives TSDoc | fixed | `card.directives.ts:3-13` now says that the regions and fallbacks depend on the directive being matched, that only the card's own children count, and that the directives must be imported. |

## Findings

### F-01 [minor] Tag override classes also land on the `med-tag` host and keep hover colors with failing contrast

**Where:** `projects/site/src/app/pages/docs/components/demos/card-advanced.demo.html:18-19` · CNT-103, Constitution Article VI
**Problem:** The probe showed two side effects of the static `class` on `med-tag`.

1. **The host gets the background too.** Angular also applies the static `class` to the host element, which ends up as `inline-flex bg-success-700 dark:bg-success-700` (and the info equivalent). The host has no radius, so its square background shows behind the span's `rounded-md` corners and the tag is drawn with square corners. I inferred this from the classes the probe printed; I did not look at a screenshot. The avatar's host also gets `text-surface-950`, which is harmless.
2. **Hover still swaps in failing colors.** `mergeClasses` keeps `FILLED_SEVERITY_CLASSES`' hover and active utilities on the span: `hover:bg-success-600 dark:hover:bg-success-500` and `hover:bg-info-600 dark:hover:bg-info-500`. Hovering the non-interactive tag brings back white-on-green or white-on-blue small text at about 3.3:1 (light) and 2.28:1 (dark) for success, and about 4.1:1 and 2.77:1 for info.

The tag's hover state and the host class leak come from the library (`tag.component.ts`), but this demo is where the visible result now shows.
**Fix:** In the demo, also override the hover colors and give the host the same radius:
- success: `class="rounded-md bg-success-700 hover:bg-success-700 dark:bg-success-700 dark:hover:bg-success-700"`
- info: the same classes with `info` in place of `success`

Alternatively, add "Tag applies hover colors to a non-interactive element, and the `class` input leaks onto the host" to the existing roadmap entry from r1 F-03, and accept the demo as it is.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `CNT-001` | `card-layout.spec.ts:83-167` covers S1–S6 and is unchanged since r1 (T001 red, T003 green). `card-review.spec.ts` adds the nested-card and `@if` regression cases (T005 red, T006 green). `medra coverage`: 6/6 scenarios located. | met |
| `CNT-103` | `e2e/site/card-docs.spec.ts:14-87` is unchanged since r1 (T002 red). T006 green evidence re-runs it after the demo change. The full-site E2E run (433 passed) predates the r1 fixes, but the fixes touched only card files and the card E2E was re-run. Some clauses are still only partly scoped (r1 F-05, deferred). | met |
