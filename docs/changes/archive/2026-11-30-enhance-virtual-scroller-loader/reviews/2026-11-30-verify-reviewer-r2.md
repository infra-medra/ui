# Review: enhance-virtual-scroller-loader — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 2
**Reviewer:** reviewer agent
**Date:** 2026-11-30

## Summary

All three r1 findings are fixed. F-01: the E2E now compares the overlay's bounding box with the viewport's to within 1 px (`e2e/site/virtual-scroller-docs.spec.ts:95-101`). F-02: the `loadingLabel` TSDoc now describes both spinners and the `#loaderIcon` `$implicit` (`virtual-scroller.component.ts:209`). F-03: `viewportClass` adds the content-wrapper `min-w-full` in `both` (`virtual-scroller.component.ts:272-278`). The new host-class fix (`class` applies to the host only, and the viewport fills it) is correct and has a `patch` changeset. Its baseline-test edit is user-authorized, and it replaces one assertion with three stricter ones, so it does not weaken the test. Two minor findings remain: the host-class fix is not recorded in the plan or tasks, and a rounded `class` is no longer clipped by the scrolling element.

Note: `medra step … --role reviewer --stage verify` refused this round with exit 1 ("Role reviewer is not active in stage verify"; status phase `implementing`). That is a refusal, not an exit 2 or 4, so the r2 deltas were inspected straight from the working tree.

## Findings

### F-01 [minor] The host-class fix is outside the plan and tasks

**Where:** `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.ts:110`, `:267` · `docs/changes/enhance-virtual-scroller-loader/plan.md:5`, `tasks.md` (no task)
**Problem:** The change now moves the consumer `class` from the viewport to the host (`host: { '[class]': 'hostClass()' }`, and `viewportClass` no longer merges `class()`). It also edits a locked baseline test (`virtual-scroller.component.spec.ts:48-53`) and adds `.changeset/virtual-scroller-host-class.md`. The user authorized the fix, but neither `plan.md` nor `tasks.md` mentions it: no task, no evidence line, and no Decision. The plan Summary still says only that "the host gains `relative`". At archive, a consumer-visible styling change (a `class` meant for the viewport, such as `[&_.cdk-virtual-scroll-content-wrapper]:…`, now lands on the host) would have no traceable decision.
**Fix:** Add a task (for example T008) with its green evidence for the host-class fix. Add a sentence to the plan Summary, or a short `D-04`, saying that `class` styles the host and the viewport fills it, and why (the border was drawn twice and the viewport overflowed by 2 px, which the F-01 E2E exposed).

### F-02 [minor] A rounded `class` on the host no longer clips the scrolling content

**Where:** `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.ts:267`, `:272-278`, overlay at `:168` · used in `projects/site/src/app/pages/docs/components/demos/virtual-scroller-*.demo.html` and `projects/showcase/src/app/app.html:2025`, `:2043`
**Problem:** Every docs and showcase usage passes `rounded-lg border …`. Before this change, those classes were on the scrolling viewport, which clipped its rows and scrollbar to the rounded corners. Now they are only on the host, which has no `overflow-hidden`. The viewport (`h-full w-full`, square) and the loader overlay (`absolute inset-0`, square, `bg-surface-0/70`) sit inside a rounded border. Row backgrounds (for example the Grid demo's `bg-surface-50` odd rows), the scrollbar and the overlay can therefore paint over the inner corner arcs. This conclusion comes from reading the layout, not from a screenshot, and no test covers it.
**Fix:** Add `rounded-[inherit]` to the viewport base class in `viewportClass` and to the overlay's classes, so both follow the host's radius. Do not put `overflow-hidden` on the host, which would clip the viewport's focus outline. Check the change in the Grid and Loading demos.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `DAT-090` | `e2e/site/virtual-scroller-docs.spec.ts:25` (DAT-090.S1), now including the overlay/viewport geometry check at `:95-101`; the docs E2E passes | met |
| `DAT-091` | `virtual-scroller.component.spec.ts` DAT-091.S1–S4 (cited by `medra coverage`, 9/9); TSDoc fixed at `virtual-scroller.component.ts:209`; Jest 51/51 | met |
| `DAT-092` | `virtual-scroller.component.spec.ts` DAT-092.S1–S2, plus the T007 restart and clear-timer cases; T004 and T007 green | met |
| `DAT-093` | `virtual-scroller.component.spec.ts` DAT-093.S1–S2; content-wrapper `min-w-full` at `virtual-scroller.component.ts:272-278`; the Grid E2E scrolls sideways | met |
