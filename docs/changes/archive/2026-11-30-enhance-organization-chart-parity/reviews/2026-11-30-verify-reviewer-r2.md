# Review: enhance-organization-chart-parity — verify

**Stage:** verify
**Verdict:** pass
**Counts:** critical 0 · major 0 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-11-30

## Summary

All five r1 findings (F-01 to F-05) are fixed, and the fixes add no new problem. The CLI flagged the spec file as possibly weakened. Its removed lines are only the r1-approved swaps and the rename of the old `role="button"` test. That test keeps its original assertion and adds the tabindex and no-selection checks, so it is stronger than before. Every requirement is met and the suite is green.

## Findings

None.

Resolution of the r1 findings:
- **F-01, fixed:** `organization-chart.component.spec.ts:72` keeps the `role="button"` null check. It now also checks:
  - five `treeitem` boxes, none with a `tabindex`;
  - a click on CTO and Enter on CEO both leave `selection` `null`.

  This covers the DAT-020 clause "no `selectionMode`, no focusable or selectable node".
- **F-02, fixed:** the `labels and accessible names` describe (`organization-chart.component.spec.ts:837`) sets `expandLabel="Open"` and `collapseLabel="Close"`. It checks "Close" on the toggles of Head (level 1) and Lead (level 2), then "Open" on Lead after collapsing it.
- **F-03, fixed:** `e2e/site/organization-chart-docs.spec.ts:55-57` collapses "Tier 1 Support", checks that "Chat Agent" has count 0, and checks that the log reads "Collapsed: Tier 1 Support". The log paragraph has `data-testid="organization-chart-collapsible-log"` in `organization-chart-collapsible.demo.html`.
- **F-04, fixed:** two comments now match the multi-root layout:
  - The component header (`organization-chart.component.ts:49-51`) describes one root or an array of roots inside the `<li role="none">` items of the tree list.
  - The `siblingBoxes()` TSDoc (`org-chart-node.component.ts:252-259`) explains that roots are siblings, and that a single root has none.
- **F-05, fixed:** in `org-chart-node.component.ts`, the treeitem has `[attr.aria-labelledby]="labelId"` (line 81) pointing at its label span (line 101). `labelId` (line 139) and `groupId` (line 137) take the same counter value with different prefixes, so both stay unique. A test checks three things: the label element holds only the node label, it sits inside the box, and its id differs between nodes.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `DAT-020` | DAT-020.S1 at `organization-chart.component.spec.ts:895`. Line 72 covers no focusable or selectable node without `selectionMode`; line 837 covers labels at every level. | met |
| `DAT-075` | DAT-075.S1, S2 and S3 at `organization-chart.component.spec.ts:408`, `:421` and `:436`. The code is unchanged since r1 apart from the TSDoc. Carried from r1. | met |
| `DAT-076` | DAT-076.S1 to S4 at `organization-chart.component.spec.ts:533`, `:550`, `:562` and `:574`. Carried from r1. | met |
| `DAT-077` | DAT-077.S1 to S4 at `organization-chart.component.spec.ts:668`, `:687`, `:702` and `:715`. Carried from r1. | met |
| `DAT-078` | DAT-078.S1 to S4 at `organization-chart.component.spec.ts:769`, `:796`, `:806` and `:824`. The `aria-labelledby` naming is tested in the `labels and accessible names` describe. | met |
| `DAT-079` | DAT-079.S1 at `e2e/site/organization-chart-docs.spec.ts:14`. The test now collapses a node through its own toggle and checks the log. The E2E passes (T008 green). | met |
