# Review: enhance-timeline-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 2
**Reviewer:** reviewer agent
**Date:** 2026-11-30

## Summary

Every requirement (DAT-019, DAT-083 to DAT-086) is implemented as the delta specifies. Each scenario test asserts its Given and Then clauses with defaults left unset where the scenario relies on them. The CLI flagged `timeline.component.spec.ts` for possible weakening, but the only changed pre-existing lines swap the `ul` selector for `ol` and keep the `flex-row` assertion, which is the update the plan's Test Strategy describes. The suite is green, coverage is 9/9 and the TDD evidence is complete. The two minor findings are an empty-value edge case left from before this change and a small gap in the E2E assertions.

## Findings

### F-01 [minor] An empty `value` still renders an empty `<ol>`, which is announced as a named list when `ariaLabel` is set

**Where:** `projects/medra/ui/src/lib/timeline/timeline.component.ts:62` · DAT-019
**Problem:** DAT-019 (MODIFIED here) says the timeline "SHALL render nothing for an empty value". The template always renders the `<ol>`, and since this change it also binds `aria-label`/`aria-labelledby` to it. With `value = []` and `ariaLabel` set, assistive technology can announce a named list with 0 items. The empty-value test (`timeline.component.spec.ts:59-62`) only checks that there are no `<li>`, so it does not catch this. The `<ul>` behaved the same way before, but the new ARIA binding makes the empty list more visible to screen readers.
**Fix:** Wrap the `<ol>` in `@if (value().length)` and assert `querySelector('ol')` is `null` in the empty-value test. If an empty `<ol>` is intended, reword DAT-019 to "renders no list items for an empty value".

### F-02 [minor] The E2E check of the Horizontal demo covers only the first of its three timelines

**Where:** `e2e/site/timeline-docs.spec.ts:64-70` · DAT-086.S1
**Problem:** DAT-086.S1 says "the Horizontal demo shows horizontal timelines". The demo renders three of them (top, `bottom`, `alternate`), but the test measures only `med-timeline` `.first()`. If the `bottom` or `alternate` horizontal layout broke in the browser (for example, the empty opposite column collapsing the row), the test would still pass. The vertical alternate layout is checked by marker position, but the horizontal alternate layout is not checked in a real browser, which Article V asks for on layout-dependent behavior.
**Fix:** Loop the same-row check (`|a.y - b.y| < 2`, `b.x > a.x + a.width - 2`) over all three horizontal timelines. Optionally, also assert that in the `alternate` row the second event's separator sits at a different vertical offset from the first event's content.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `DAT-019` | `timeline.component.spec.ts:191` (DAT-019.S1: 3 markers, 2 connectors, none after the last); existing marker/opposite tests; empty-value test at :59 (see F-01); T001 red, T003 green | met |
| `DAT-083` | `timeline.component.spec.ts:201` (S1: one `ol`, no `ul`, order, no role or aria attributes), :241 (S2: label vs. labelledby, mutually absent), cleared-label test; component binds `ariaLabel() ?? null`; T003 green | met |
| `DAT-084` | `timeline.component.spec.ts:289` (S1), :301 (S2), :318 (S3), :422 (S4), plus untagged top/bottom and left/right fallback, text alignment and opposite-template cases; `isReversed`, `showOpposite`, `contentClass`/`oppositeClass` match the delta; E2E marker offsets for left, right and alternate; T004 green | met |
| `DAT-085` | `timeline.component.spec.ts:463` (S1: "A 0 true false"… in all three templates; `value[1]` identity checked); single-event test; `TimelineTemplateContext<T>` exported through `public-api.ts:268`; T005 green | met |
| `DAT-086` | `e2e/site/timeline-docs.spec.ts:6` (six `example-*` headings reached through "On this page" and scrolled into view, prose and code-block counts, per-demo checks, no console or hydration errors); `EXAMPLES` index in `timeline.page.ts`; T002 red, T006 green (see F-02) | met |
