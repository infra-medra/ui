# Review: enhance-tree-parity — verify

**Stage:** verify
**Verdict:** fail
**Counts:** critical 3 · major 1 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-11-27

## Summary

Verdict is `fail` because Round 2 only partially resolved Round 1 findings `F-01` through `F-05` (with `F-06` and the `[DAT-066.S1]` `originalEvent` check resolved): `39 passed` Jest and `1 passed` Playwright E2E pass, and the test-file diff flags (`-2` in `e2e/site/tree-docs.spec.ts` and `-1` in `tree.component.spec.ts`) are not test weakening. However, three critical Constitution violations remain (`F-01` Article V: `#togglericon` in `virtualScroll` mode still has zero runtime coverage in Playwright or Jest; `F-02` Article XI: `[DAT-064.S1]` never tests `$implicit: false` / collapsed toggle state; `F-03` Articles VI & VIII: `aria-label="Loading"` is hardcoded in three places without a `loadingLabel` input, and stripping `isSelectable()`/`isRowSelectable()` drops `role="treeitem"` while keeping `aria-expanded` on role-less `<div>`s and leaving toggle buttons and the filter input keyboard-interactive).

## Findings

### F-01 [critical] Unresolved `virtualScroll` `#togglericon` real-browser coverage and `emptyMessage` virtual-scroll test gap

**Where:** `e2e/site/tree-docs.spec.ts:76, 98-99`, `projects/medra/ui/src/lib/tree/tree.component.spec.ts:560-601` · `DAT-064`, Constitution Article V
**Problem:** Carried forward from Round 1 `F-01`. `REQ DAT-064` requires `#togglericon` in both recursive and `virtualScroll` modes (`projects/medra/ui/src/lib/tree/tree.component.ts:173-175`), and `tree.component.spec.ts:403` establishes that jsdom renders zero CDK virtual-scroll rows (so Jest never executes lines `173-175`). While Round 2 added Jest assertions for `#empty` in `virtualScroll` mode (`lines 589-591`), default/custom `emptyMessage` in recursive mode (`lines 593-600`), default `loading="false"` (`lines 604-608`), and `loadingMode="icon"` (`lines 625-629`), `e2e/site/tree-docs.spec.ts` still contains no Playwright assertion covering `#togglericon` in `virtualScroll` mode (`app-tree-toggle-indicator-demo` uses recursive mode and `app-tree-filter-virtual-scroll-demo` uses no `#togglericon`). Additionally, `tree.component.spec.ts:593-600` tests `emptyMessage` only in recursive mode, leaving `tree.component.ts:136-141` (`emptyMessage` under `virtualScroll`) untested. `docs/changes/enhance-tree-parity/plan.md` records `Complexity Tracking: None.`
**Fix:** Add a Playwright real-browser demo/assertion in `e2e/site/tree-docs.spec.ts` verifying `#togglericon` renders in place of the default chevron when `virtualScroll` is enabled, and add Jest assertions in `projects/medra/ui/src/lib/tree/tree.component.spec.ts` verifying default `'No records found'` and custom `emptyMessage` with `[virtualScroll]="true"` and `[value]="[]"`.

### F-02 [critical] Tagged scenario `[DAT-064.S1]` still omits collapsed `#togglericon` `$implicit: false` verification

**Where:** `projects/medra/ui/src/lib/tree/tree.component.spec.ts:560-584` · `DAT-064.S1`, Constitution Article XI
**Problem:** Carried forward from Round 1 `F-02`. Round 2 resolved the default-chevron check (`line 583`), `[DAT-065.S1]` spin and button-replacement checks (`lines 622-623`), and `[DAT-066.S1]` `originalEvent` check (`line 664`). However, `[DAT-064.S1]` (`lines 566-584`) still tests only an expanded node (`expanded: true` -> `'OPEN'`) and never collapses the node (or renders a collapsed node) to assert that `TemplateRef<{ $implicit: boolean }>` receives `false` (`'CLOSED'`), violating Constitution Article XI with `Complexity Tracking: None`.
**Fix:** In `[DAT-064.S1]` (`projects/medra/ui/src/lib/tree/tree.component.spec.ts`), click the toggle button (or include a collapsed node) and assert `[data-testid="custom-toggler"]` updates to `'CLOSED'`.

### F-03 [critical] Hardcoded `aria-label="Loading"` violates Article VIII, and mask loading breaks `treeitem` ARIA semantics without blocking keyboard input

**Where:** `projects/medra/ui/src/lib/tree/tree.component.ts:117-133, 147-166, 390-392`, `projects/medra/ui/src/lib/tree/tree-node.component.ts:37-65, 154` · `DAT-065`, Constitution Articles VI & VIII
**Problem:** Round 1 `F-03` remains unresolved:
1. `tree.component.ts:118`, `tree.component.ts:164`, and `tree-node.component.ts:58` hardcode `aria-label="Loading"` instead of exposing an overridable `loadingLabel = input('Loading')` on `TreeComponent` (violating Constitution Article VIII with `Complexity Tracking: None`; compare `expandLabel`/`collapseLabel`/`emptyMessage` in `tree.component.ts:232-240` and `loadingLabel` in `projects/medra/ui/src/lib/data-table/data-table.component.ts:1325`).
2. Suppressing `isSelectable` (`tree-node.component.ts:154`) and `isRowSelectable` (`tree.component.ts:391`) when `loading() && loadingMode() === 'mask'` removes `role="treeitem"`, `tabindex="0"`, `aria-level`, `aria-setsize`, and `aria-posinset` while leaving `aria-expanded`, `aria-selected`, and `aria-checked` on a role-less `<div>` inside `role="tree"`, and still leaves toggle `<button>` elements (`tree-node.component.ts:60`, `tree.component.ts:166`) and the `filterable` `<input>` (`tree.component.ts:125`) keyboard-focusable and activatable via `Tab`/`Enter`/`Space`.
3. `[role="treeitem"]` still lacks `[attr.aria-busy]="isNodeLoading() ? 'true' : null"` on loading nodes, and `tree.component.spec.ts:603-630` has no assertions for `loadingLabel`, `[role="treeitem"][aria-busy="true"]`, or keyboard/focus blocking in mask mode.
**Fix:** Add `readonly loadingLabel = input('Loading');` to `TreeComponent` (and `abstract loadingLabel(): string;` on `TreeHost`), bind `[attr.aria-label]="loadingLabel()"` on `[data-slot="loading-mask"]` and `[data-slot="node-loading-icon"]`, restore `isSelectable`/`isRowSelectable` without the mask check, apply `[attr.inert]="loading() && loadingMode() === 'mask' ? '' : null"` on a wrapper around the filter input and tree list/viewport (outside `[data-slot="loading-mask"]`, matching `projects/medra/ui/src/lib/block-ui/block-ui.component.ts:58`), set `[attr.aria-busy]` on loading `[role="treeitem"]` rows, and add unit tests in `tree.component.spec.ts`.

### F-04 [major] Empty-value mask-loading regression case (`[value]="[]"` with `[loading]="true"`) remains untested

**Where:** `projects/medra/ui/src/lib/tree/tree.component.spec.ts:610-619`, `projects/medra/ui/src/lib/tree/tree.component.ts:202-209, 260-262` · `DAT-065`
**Problem:** Round 2 fixed the zero-height host collapse in `tree.component.ts:261` (`min-h-24`) and asserted `min-h-24` in `tree.component.spec.ts:617`. However, `tree.component.spec.ts:610` uses a non-empty `value` (`[{ label: 'Loading Parent', leaf: false, loading: true }]`) and omits the `[value]="[]"` with `[loading]="true"` test requested in Round 1 `F-04`, leaving empty-state suppression during loading (`tree.component.ts:136, 202`) unverified by tests.
**Fix:** Add a Jest test assertion in `projects/medra/ui/src/lib/tree/tree.component.spec.ts` with `[value]="[]"` and `[loading]="true"` verifying `[data-slot="loading-mask"]` renders with host class `min-h-24` and without empty-state text or `#empty`.

### F-05 [minor] Virtual-scroll `aria-expanded`, `aria-label`, and default chevron rotation still ignore filter force-expansion

**Where:** `projects/medra/ui/src/lib/tree/tree.component.ts:149, 169-176` · `DAT-064`
**Problem:** Round 2 updated `#togglericon`'s context (`tree.component.ts:174`) to `isExpanded(row.node) || filterTextSignal().trim() !== ''`, but left `[attr.aria-expanded]` on the row (`line 149`), `[attr.aria-expanded]` (`line 169`) and `[attr.aria-label]` (`line 170`) on the toggle button, and the default chevron rotation (`line 176`) bound only to `isExpanded(row.node)`. When filtering force-expands a collapsed node in `virtualScroll` mode (`flatten()` at `line 278`), its children render and `#togglericon` receives `true`, while `aria-expanded` reports `"false"`, `aria-label` reports `"Expand"`, and the default chevron remains rotated closed.
**Fix:** Extract `protected effectiveRowExpanded(node: TreeNode): boolean { return this.filterTextSignal().trim() !== '' || this.isExpanded(node); }` and use it across `lines 149, 169, 170, 174, 176`.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `DAT-064` | Implemented in `tree.component.ts:136-141, 173-175, 202-207, 240, 257-258, 302-304` and `tree-node.component.ts:67-71`; recursive `#togglericon` (`OPEN`), `#empty` (recursive & `virtualScroll`), and recursive `emptyMessage` covered by `tree.component.spec.ts:560-601` (`T001`), `tree.page.ts`, and `e2e/site/tree-docs.spec.ts:98-99, 105` (`T002`/`T004`). Missing `virtualScroll` `#togglericon` Playwright coverage, `virtualScroll` `emptyMessage` test, collapsed `$implicit: false` check, and filter-expansion parity on `aria-expanded`/default chevron (`F-01`, `F-02`, `F-05`). | partial |
| `DAT-065` | Implemented in `tree.types.ts:10`, `tree.component.ts:114-123, 143, 163-164, 209, 238-239, 260-262` and `tree-node.component.ts:57-58, 131`; default `loading="false"`, `loading` (`mask`), `min-h-24`, `role="status"`, `[role="tree"][aria-busy="true"]`, `node.loading`, and `loadingMode="icon"` covered by `tree.component.spec.ts:603-630` (`T001`) and `e2e/site/tree-docs.spec.ts:101-103` (`T002`/`T004`). Missing `loadingLabel` input, `inert` keyboard blocking with intact `role="treeitem"`, `[role="treeitem"][aria-busy="true"]`, and `[value]="[]"` + `[loading]="true"` test (`F-03`, `F-04`). | partial |
| `DAT-066` | Implemented in `tree.component.ts:160, 245-248, 317, 343-356, 440, 448-454` and `tree-node.component.ts:51, 242, 266-278`; `nodeSelect`, `nodeUnselect`, `nodeCollapse`, and `nodeContextMenu` (with `originalEvent` and `node`) covered by `tree.component.spec.ts:632-670` (`T001`), `e2e/site/tree-docs.spec.ts:107-109` (`T002`/`T004`), and `projects/site/src/content/docs/tree-events.txt:1` (Round 1 `F-02` `originalEvent` and `F-06` resolved). | met |
