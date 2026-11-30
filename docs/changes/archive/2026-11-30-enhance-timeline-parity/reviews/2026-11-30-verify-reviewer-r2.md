# Review: enhance-timeline-parity — verify

**Stage:** verify
**Verdict:** pass
**Counts:** critical 0 · major 0 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-11-30

## Summary

Round 2 fixes both minor findings from r1, and the three files changed since r1 add no new problems. F-01: the template now wraps the `<ol>` in `@if (value().length)`, and the empty-value test asserts that no `<ol>` renders. F-02: the E2E check now requires three horizontal timelines and runs the same-row bounding-box check on each. The CLI marked both test edits for inspection, but neither weakens a test: the Jest edit adds one line, and the E2E edit turns the single check into a loop that still checks the first timeline and also checks the other two. The suite is green, coverage is 9/9 and the T007 evidence is complete.

## Findings

None.

Resolved from r1:
- **F-01** (resolved): `projects/medra/ui/src/lib/timeline/timeline.component.ts:62-100` wraps the `<ol>` in `@if (value().length)`, so an empty `value` renders no list and no named empty list reaches assistive technology. The TSDoc at line 51 says so. `projects/medra/ui/src/lib/timeline/timeline.component.spec.ts:62` asserts `querySelector('ol')` is `null` (+1/-0, additive).
- **F-02** (resolved): `e2e/site/timeline-docs.spec.ts:66-74` asserts `toHaveCount(3)` on the horizontal `med-timeline`s and, for each one, 4 events, the same `y` (within 2 px) and the second event placed after the first. This covers the `bottom` and `alternate` horizontal layouts in the browser. The CLI marked this file (+9/-6) as possible weakening, but the replaced lines checked only `.first()`, and every one of those checks still runs inside the loop at index 0.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `DAT-019` | Re-inspected: the empty-value test at `timeline.component.spec.ts:59-63` now asserts no `<li>` and no `<ol>`; the `@if (value().length)` guard is in `timeline.component.ts:62`; DAT-019.S1 at `:192`; T007 green | met |
| `DAT-083` | The `<ol>` and its ARIA bindings are unchanged inside the new guard; S1 at `timeline.component.spec.ts:202` and S2 at `:242` are still green (carried from r1) | met |
| `DAT-084` | S1 to S4 at `timeline.component.spec.ts:290`, `:302`, `:319`, `:423`; alignment logic unchanged (carried from r1) | met |
| `DAT-085` | S1 at `timeline.component.spec.ts:464`; context logic unchanged (carried from r1) | met |
| `DAT-086` | `e2e/site/timeline-docs.spec.ts:6`, now checking all three horizontal timelines; T007 green after `npm run build:site` | met |
