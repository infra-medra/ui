# Review: fix-pick-list-nested-item-template — verify

**Stage:** verify
**Verdict:** pass
**Counts:** critical 0 · major 0 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-11-30

## Summary

The fix restores SEL-035 for an unnamed `<ng-template let-item>` nested in a wrapper element. It does this without changing how any named template is looked up or which template takes precedence, and it matches the OrderList fix accepted in `2026-11-30-enhance-order-list-templates` (plan D-01) line for line. I ran two mutations in a scratch copy of the sources, which left the workspace untouched. Each mutation made the new tests fail, and the unmutated copy passed all 78 PickList tests. No findings.

## Findings

None.

## Coverage

This is a fast-track change with no delta specs (`Capabilities: None`), so it has no ADDED or MODIFIED requirement. The row below records the existing requirement that the fix restores.

| Requirement | Evidence | Status |
|---|---|---|
| `SEL-035` (existing, restored) | **Code.** `pick-list.component.ts:464` queries `contentChildren(TemplateRef, { descendants: true })`. `:496-500` skips the anchors of the 19 named templates (`:472-494`) and any anchor that `host.contains`. The component template has no `<ng-content>`, so a projected template's anchor is never inside the host. Named templates still use `contentChild` (descendants by default), and the precedence `#sourceItem`/`#targetItem` → `#item` → unnamed (`:503-504`) is unchanged. **Tests.** The new describe "PickListComponent (item template lookup)" in `pick-list.component.spec.ts` has 3 tests. T001 red and T002 green are recorded, and the suite is green. **Mutations.** (a) Removing `{ descendants: true }` makes 2 of the 3 tests fail, the wrapped-template and conditional-header tests. (b) Keeping the descendant query but dropping `!host.contains(anchor)` makes 1 test fail, the conditional-header test. The `#item` precedence test is a guard that passes both before and after the fix. The 75 existing PickList tests, which cover the named, header, filter, empty and icon templates, still pass. | met |
