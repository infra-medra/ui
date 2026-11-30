# Review: enhance-virtual-scroller-parity — verify

**Stage:** verify
**Verdict:** pass
**Counts:** critical 0 · major 0 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-11-30

## Summary

All three r1 findings are fixed, and the round-2 diff, which touches only `virtual-scroller.component.spec.ts`, weakens nothing.
- **F-01:** the new test "ignores templates declared inside rendered rows when finding the unnamed item template" (`virtual-scroller.component.spec.ts:432-450`) reproduces the reachable case. It projects `#loadingItem` with a `*ngIf` ahead of the unnamed template and asserts the exact row texts. The implementer reports it fails without `!host.contains(anchor)`. That is consistent with how the query orders its results: the nested `*ngIf` template would come before the unnamed one, and loaded rows would print "Loading row".
- **F-03:** `#item` now prints `item {{ item }}`. Both halves of DAT-088.S2 and the falsy-item test now tell item-template rows apart from empty ones. The expectations are stricter, not looser.
- **F-02:** `plan.md` now records D-04 and D-05, corrects the Summary and names the layout classes in the Article II note.

One non-blocking observation: the Article II note says the row classes `h-full shrink-0` are "merged with `class` through `mergeClasses`". In fact `itemClass` is a plain string, and the rows have no consumer class to merge, so Article II is still satisfied.

## Findings

None.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `DAT-018` | Carried from r1: `virtual-scroller.component.spec.ts:94` (S1), `:211` (S2); horizontal layout in `e2e/site/virtual-scroller-docs.spec.ts:666-674`; T005 green. D-04 and D-05 now record the count re-check and the horizontal layout | met |
| `DAT-087` | Carried from r1: `virtual-scroller.component.spec.ts:251` (S1), `:290` (S2), `:327` (S3); T003 green | met |
| `DAT-088` | `virtual-scroller.component.spec.ts:361` (S1); `:393` (S2, now `['item A', 'Loading row 1', 'item C', 'Loading row 3']` and `['item A', 'item', 'item C', 'item']`); in-row exclusion test at `:432-450` (F-01); T004 and T007 green | met |
| `DAT-089` | Carried from r1: `virtual-scroller.component.spec.ts:520` (S1), `:534` (S2), `:549` (S3); T005 green | met |
| `DAT-090` | Carried from r1: `e2e/site/virtual-scroller-docs.spec.ts:22`; T006 green | met |
