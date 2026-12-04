# Review: enhance-order-list-templates — verify

**Stage:** verify
**Verdict:** pass
**Counts:** critical 0 · major 0 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-11-30

## Summary

The r2 finding F-01 is resolved, and this round opens no new findings. Every requirement is met.

**The fix.** `unnamedItemTemplate` (`order-list.component.ts:279-300`) now skips two kinds of template. It skips the anchors of the named templates, as before. It also skips any template whose anchor is inside the host element (`hostRef` via `inject(ElementRef)` at `:261`, and `host.contains(anchor)` at `:297`). Templates declared in views the component renders, such as an `*ngIf` inside `#header` or inside the rows, have their anchor in the host DOM. Projected content that is not rendered through `<ng-content>` does not. So the exclusion separates the two cases correctly, and as a side effect it also ignores templates nested inside the item template's own rows. The TSDoc at `:274-278` and plan D-01 now explain the descendant query and the host exclusion.

**The test.** The new untagged test "a template rendered inside a #header template is not taken for the unnamed item template" (`order-list.component.spec.ts:1723`, with `NgIf` imported at `:2`) reproduces the r2 scenario. It projects `*ngIf` in `#header` before an unnamed template nested in a `<div>`. It asserts three things: the header renders, the rows render the unnamed template's marker, and the header span is not inside the list. The implementer confirmed it fails without the exclusion.

**Test weakening.** The T008 evidence line labels the spec edit `+29/-3 weakening`, because the r1 test "an unnamed template wrapped in an ng-container still renders the options" was renamed to "an unnamed template nested in a wrapper element still renders the options". That test now uses a `<div>` wrapper and keeps the same assertion. This strengthens it: the ng-container version passed even without `descendants: true`. The user authorized the edit, and the CLI pre-check against `da3c1d8` reports the spec as additive-only, none weakened.

**State.** The suite is green, the plan and tasks gates are re-approved, and all 8 tasks have red or green evidence.

## Findings

None.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `SEL-041` | Carried from r1: E2E `e2e/site/order-list-docs.spec.ts:15`, T002 red, T006 green | met |
| `SEL-042` | Carried from r1: Jest S1–S5 in `order-list.component.spec.ts` (`describe('SEL-042: checkbox selection')`) plus the plan's untagged cases, T001 red, T003 green | met |
| `SEL-043` | Carried from r1: Jest S1–S3 (`describe('SEL-043: meta key selection')`) plus untagged cases, T003 green | met |
| `SEL-044` | Re-checked: Jest S1–S4 unchanged. `describe('item template lookup')` covers a `<div>`-wrapped unnamed template, `#item` precedence, and the `*ngIf`-in-`#header` exclusion (`:1723`). T004, T007 and T008 green, suite green | met |
| `SEL-045` | Carried from r1/r2: Jest S1–S4 (`describe('SEL-045: filter, empty and icon templates')`), T005 green, `build:ui` | met |
