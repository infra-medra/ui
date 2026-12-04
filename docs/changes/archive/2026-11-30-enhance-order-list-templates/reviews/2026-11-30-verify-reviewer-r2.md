# Review: enhance-order-list-templates — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-11-30

## Summary

Both r1 findings are resolved, and no test was weakened (the CLI pre-check reports the spec as additive-only).
- **r1 F-01:** `projectedTemplates` now uses `contentChildren(TemplateRef, { descendants: true })` (`order-list.component.ts:271`). The new test "an unnamed template nested in a wrapper element still renders the options" covers a `<div>`-wrapped template, and the implementer confirmed it fails without the flag. The premise of r1 F-01 was wrong: `<ng-container>` is transparent to content queries, so the real regression was an element wrapper. The fix covers that case.
- **r1 F-02:** the new test "#item takes precedence over an unnamed template projected before it" pins the `#item` > unnamed precedence.

The wider query adds one new minor risk (F-01 below): with `descendants: true`, a template declared inside the rendered content of a named template (`#header`, `#filter`, `#empty`, an icon) may be returned before the consumer's unnamed item template.

Two notes, neither a finding:
- The T007 evidence line, which the CLI owns, still names the test as "wrapped in an ng-container". The spec now names it "nested in a wrapper element". The tasks gate is already `stale` and waiting for the user's re-approval.
- The same pattern in PickList (`pick-list.component.ts:462`) is out of scope, as the coordinator decided, and goes to a follow-up change.

## Findings

### F-01 [minor] `descendants: true` can pick up a template nested inside a named template ahead of the unnamed item template

**Where:** `projects/medra/ui/src/lib/order-list/order-list.component.ts:271` and `:279-293` · SEL-044, T007
**Problem:** In Ivy, a descendant content query that crosses an `<ng-template>` also collects matches from that template's embedded views. It places those matches right after the declaring template, wherever the view is rendered: that is how the `MOVED_VIEWS` / declaration-container tracking works. Take `#header` (or `#filter`, `#empty`, an icon template) whose content holds an inner `<ng-template>` or a structural directive (`*ngIf`, `*ngFor`), projected before an unnamed `<ng-template let-item>`. After the header renders through `ngTemplateOutlet`, `projectedTemplates()` would read [header, inner, unnamed]. `unnamedItemTemplate()` skips only the anchors of the named templates, so it would return the inner template, and the rows would render the wrong content. This is reasoned from Angular's query semantics and not reproduced. SEL-044.S4 does not exercise it, because its `#header` holds only a `<span>`. With `descendants: false` (r1) this path could not occur.
**Fix:** First add an untagged test in `describe('item template lookup')`. Put a `#header` template containing `<span *ngIf="true">Pantry</span>` (or a nested `<ng-template>`) before an unnamed item template, and assert that every option renders the unnamed template's marker.
- If the test fails, keep the candidates to templates declared in the consumer's content. One way: drop any `TemplateRef` whose anchor node (`elementRef.nativeElement`) is inside this component's host element. Templates rendered through `ngTemplateOutlet` have their anchors there; projected content without `<ng-content>` does not.
- If the test passes, keep it as a regression guard.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `SEL-041` | Carried from r1: E2E `e2e/site/order-list-docs.spec.ts:15`, T002 red, T006 green | met |
| `SEL-042` | Carried from r1: Jest S1–S5 at `order-list.component.spec.ts:1363/1383/1400/1419/1431` plus untagged cases, T001 red, T003 green | met |
| `SEL-043` | Carried from r1: Jest S1–S3 at `:1525/1544/1558` plus untagged cases, T003 green | met |
| `SEL-044` | Re-checked: Jest S1–S4 at `:1645/1655/1664/1671` unchanged. New untagged cases in `describe('item template lookup')` (`:1682`) cover a wrapped unnamed template and `#item` precedence. T004 and T007 green, suite green. See F-01 | met |
| `SEL-045` | Carried from r1 (tests moved to `:1797/1816/1824/1834` by the insertion above, unchanged): T005 green, `build:ui` | met |
