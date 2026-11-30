# Review: enhance-virtual-scroller-loader — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 3
**Reviewer:** reviewer agent
**Date:** 2026-11-30

## Summary

All four requirements (DAT-090 to DAT-093) are implemented as the deltas describe, and every scenario has a test that asserts its Given and Then clauses; the suite is green and coverage is 9/9. The one test flagged as weakened (`.first()` in the E2E per-demo visibility loop) is a user-authorized change, keeps the same strength for the nine single-scroller demos, and the Loading demo's second scroller is still asserted through its skeleton rows, so it is not a finding. The three minor findings are a plan claim about overlay coverage that the E2E does not check, a stale TSDoc on `loadingLabel`, and a small plan/implementation drift on the grid content wrapper.

## Findings

### F-01 [minor] The E2E does not check that the overlay covers the viewport, which the plan says it does

**Where:** `e2e/site/virtual-scroller-docs.spec.ts:94` · DAT-091, T002/T006
**Problem:** The plan's Article V row says "the overlay's coverage [is] layout-dependent and [is] checked in the browser by the E2E spec". The E2E asserts only `toBeVisible()` on `[data-virtual-scroller-loader]`. The Jest test for DAT-091.S1 (`virtual-scroller.component.spec.ts`, the `absolute`/`inset-0` class checks) checks classes, not geometry, so nothing measures the "covers the viewport" clause in a real layout. The behavior is correct today: the host is `relative`, and the overlay is `absolute inset-0`.
**Fix:** In the Loading block of the E2E, compare the overlay's `boundingBox()` with the first scroller's `cdk-virtual-scroll-viewport` box (x, y, width, height within 1 px). Otherwise, change the plan's Article V note so it says the E2E checks visibility only.

### F-02 [minor] `loadingLabel` TSDoc still describes only the trailing row's spinner

**Where:** `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.ts:208` · DAT-091
**Problem:** The doc comment reads "Accessible label of the loading row's spinner." With this change, `loadingLabel` also labels the overlay spinner and is passed to `#loaderIcon` as `$implicit` (template at lines 168–178, class doc). The API docs generated from TSDoc will under-describe the input.
**Fix:** Reword it, for example: "Accessible label of the loading spinners (trailing row and overlay); passed to a `#loaderIcon` template as `$implicit`. Default `'Loading'`."

### F-03 [minor] The plan's grid content-wrapper class is not implemented

**Where:** `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.ts:266-273` · DAT-093, T005
**Problem:** The plan Summary says that in `both` "rows get `w-max min-w-full` and the CDK content wrapper `min-w-full`". `viewportClass` adds wrapper classes only for `horizontal`. Rows get `w-max min-w-full` (line 280). Rows fill the viewport only because of the CDK stylesheet's own `min-width: 100%` on the vertical content wrapper. The Grid E2E (sideways scroll to cell `501-31`) shows the behavior works, but the plan and the code disagree.
**Fix:** Either add `[&_.cdk-virtual-scroll-content-wrapper]:min-w-full` to `viewportClass` for `both`, or amend the plan Summary to say that the CDK's default wrapper `min-width` is relied on.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `DAT-090` | `e2e/site/virtual-scroller-docs.spec.ts:25` (DAT-090.S1: ten section ids, Grid, Delay and Loading assertions); T002 red, T006 green; the `.first()` edit is authorized and equivalent | met |
| `DAT-091` | `virtual-scroller.component.spec.ts:665`, `:685`, `:697`, `:719` (S1–S4: overlay, spinner label, `aria-busy`, no trailing row, `#loader` rows, `#loaderIcon`, default trailing row), plus untagged precedence and no-loader cases; T001 red, T003 green | met |
| `DAT-092` | `virtual-scroller.component.spec.ts:787`, `:827` (S1 settle, single `{80,100}`, immediate `scrollIndexChange`, `#loader` while pending; S2 immediate check), plus the restart, destroy and clear-timer cases from T007; T004 green | met |
| `DAT-093` | `virtual-scroller.component.spec.ts:930`, `:963` (S1 50 px rows, `cellWidth` 120, `w-max min-w-full`, vertical viewport; S2 number size in grid, `null` and first value otherwise); Grid E2E sideways scroll; T005 green | met |
