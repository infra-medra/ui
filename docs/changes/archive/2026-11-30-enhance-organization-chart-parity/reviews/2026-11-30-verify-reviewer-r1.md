# Review: enhance-organization-chart-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 2 · minor 3
**Reviewer:** reviewer agent
**Date:** 2026-11-30

## Summary

DAT-020 and DAT-075 to DAT-079 are implemented as the deltas describe. Every tagged test asserts its scenario's Given and Then clauses, and the plan's untagged cases all exist. The two old assertions the CLI flagged as weakening are the swaps the plan approved (`aria-pressed` to `aria-selected`, no-role to `treeitem` without `tabindex`), so no test was weakened. The most important finding is that the old guard for "no selectionMode means no node is focusable" now asserts nothing, because `role="button"` no longer renders in any mode. That leaves a DAT-020 SHALL clause without a live test. The new behavior of passing the expand and collapse labels to every node is also untested.

## Findings

### F-01 [major] The test for "no focusable node without selectionMode" now asserts nothing

**Where:** `projects/medra/ui/src/lib/organization-chart/organization-chart.component.spec.ts:72` · DAT-020
**Problem:** The test "renders no role=\"button\" anywhere when selectionMode is null" only checks that `[role="button"]` is absent. Since T003, node boxes are `role="treeitem"` in every mode (`org-chart-node.component.ts:80`), so this test passes whatever the chart does. Before this change it caught a regression, because `role="button"` and `tabindex` were set together. No other test covers the clause "With no `selectionMode` no node SHALL be focusable or selectable":
- DAT-077.S1 checks the missing `tabindex` only with `selectionMode` `'single'` plus `selectable` `false`.
- DAT-078.S1 checks only `aria-selected` and `aria-checked`.

If someone drops `this.selectionMode() !== null` from `canSelect` (`organization-chart.component.ts:167`), the suite stays green.
**Fix:** Rewrite the test body, keeping `selectionMode` unset, to check three things:
- no `[role="treeitem"]` has a `tabindex`;
- clicking the CTO box leaves `selection` `null`;
- Enter on that box leaves `selection` `null`.

Rename the test to match, for example "with no selectionMode no node is focusable or selectable".

### F-02 [major] The expand and collapse labels reaching every node is untested

**Where:** `projects/medra/ui/src/lib/organization-chart/org-chart-node.component.ts:121` · DAT-020
**Problem:** The changeset says the labels now reach every node, not only the root. DAT-020 says the labels are "customizable". The code now passes them to each child (line 121), but neither describe block sets `expandLabel` or `collapseLabel`; the spec file's only uses of "Label" are the `nodeBoxByLabel` helper. If the line-121 bindings are removed, which is the old bug, no test fails.
**Fix:** Add one test with a three-level tree and custom labels (for example `expandLabel="Open"` and `collapseLabel="Close"`). It checks that the toggles of the root and of a level-2 parent both have `aria-label` "Close". It then collapses the level-2 parent and checks that its toggle's `aria-label` becomes "Open".

### F-03 [minor] The E2E never collapses a node in the Collapsible section

**Where:** `e2e/site/organization-chart-docs.spec.ts:50` · DAT-079.S1
**Problem:** The Then clause lists "collapsing a node" among the behaviors to check. The Collapsible block only expands "Tier 2 Support". It never collapses a node and never reads the section's `nodeExpand`/`nodeCollapse` log, although the prose says "which this example logs". The Controlled block's "Collapse all" goes through `collapsedKeys`, not a node's own toggle.
**Fix:** In the Collapsible block, click the "Collapse" toggle of "Tier 1 Support". Then check that "Chat Agent" has count 0 and that the log paragraph reads "Collapsed: Tier 1 Support". To make the paragraph easy to find, add a `data-testid` to it in `organization-chart-collapsible.demo.html`.

### F-04 [minor] TSDoc still describes the old single-root layout

**Where:** `projects/medra/ui/src/lib/organization-chart/organization-chart.component.ts:49` and `projects/medra/ui/src/lib/organization-chart/org-chart-node.component.ts:253` · DAT-075
**Problem:** Two comments contradict the new behavior:
- The component header still says "a single-root hierarchy (`value`, one `OrgChartNode`, not an array — an org chart only ever has one top box)".
- The `siblingBoxes()` doc says "The root node has no enclosing `<li>` … the root has no siblings". Roots now sit in `<li role="none">` items of the tree list and are siblings for ArrowLeft, ArrowRight, Home and End (DAT-075.S1).

**Fix:** Change the header to say that `value` takes one root or an array of roots. Change the `siblingBoxes()` doc to say that roots sit in the tree's `<li>` items, so the same `:scope >` query finds them as siblings.

### F-05 [minor] Each parent treeitem's accessible name includes the toggle label

**Where:** `projects/medra/ui/src/lib/organization-chart/org-chart-node.component.ts:100` · DAT-078
**Problem:** The treeitem's accessible name comes from its contents, and those contents include the toggle `<button>`. I probed Chromium's accessibility tree with the same markup (`Accessibility.getFullAXTree`). It gives `treeitem "CEO Collapse" [expanded] [level=1]`. A screen reader therefore reads "CEO Collapse, expanded", and the name changes to "CEO Expand" after a toggle. The `aria-owns` group is correctly left out of the name: the child treeitem is named "Engineer" alone, so the DAT-078 ownership is sound. DAT-078 does not specify names, so this is an improvement rather than a violation; the issue predates this change but is more visible with tree semantics.
**Fix:** Give the label span a per-node id (it can come from the same counter as `groupId`) and set `aria-labelledby` on the treeitem to that id. Then add one assertion to DAT-078.S1 for it.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `DAT-020` | DAT-020.S1 at `organization-chart.component.spec.ts:845`; existing cascade, keyboard and expand/collapse event tests at lines 43–329 still pass. The updated tests at lines 84 and 87–91 match the plan. Untested clauses are in F-01 and F-02; the code meets them. | met |
| `DAT-075` | DAT-075.S1, S2 and S3 at `organization-chart.component.spec.ts:400`, `:413` and `:428`. Untagged tests cover a single node, an empty array, and Home/End across three roots. The code is the `roots()` normalization, `gapPx()`, and inline padding and heights. | met |
| `DAT-076` | DAT-076.S1 to S4 at `organization-chart.component.spec.ts:525`, `:542`, `:554` and `:566`. Untagged tests cover:<br>- a key no node has<br>- an unkeyed node while keys are set<br>- ArrowDown write-back<br>- `null` keys<br>- `aria-expanded` with `collapsible` `false`<br><br>The code is `isExpanded` and `reportExpandedChange`, plus the `linkedSignal` re-seed. | met |
| `DAT-077` | DAT-077.S1 to S4 at `organization-chart.component.spec.ts:660`, `:679`, `:694` and `:707`. Untagged tests cover checkbox mode with `selectable` `false`, and a cascade-unchecked child emitting nothing. The code is `canSelect` and the before/after comparison in `toggleSelect`. | met |
| `DAT-078` | DAT-078.S1 to S4 at `organization-chart.component.spec.ts:761`, `:788`, `:798` and `:816`. The Chromium probe confirms that the `aria-owns` group is re-parented under the treeitem, and that the focusable-treeitem queries keep the arrow-key tests green. Naming is covered in F-05. | met |
| `DAT-079` | DAT-079.S1 at `e2e/site/organization-chart-docs.spec.ts:14`. The page has seven `EXAMPLES` sections with English prose, a demo and code for each. Collapsing through a node's own toggle is covered in F-03. | met |
