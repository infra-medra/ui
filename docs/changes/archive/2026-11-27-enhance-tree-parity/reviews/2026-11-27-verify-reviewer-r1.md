# Review: enhance-tree-parity — verify

**Stage:** verify
**Verdict:** fail
**Counts:** critical 2 · major 2 · minor 2
**Reviewer:** reviewer agent
**Date:** 2026-11-27

## Summary

Verdict is `fail` due to two critical Constitution violations (Articles V and XI) in the test suite, alongside two major defects (missing ARIA busy/status semantics and keyboard blocking on loading states, and zero-height collapse of the loading mask when `value` is empty in recursive mode) and two minor issues. The pre-check flags on `e2e/site/tree-docs.spec.ts` (`-2` lines) and `projects/medra/ui/src/lib/tree/tree.component.spec.ts` (`-1` line) are not test weakening (they updated `toHaveCount(13)` to `17` for the four added sections and imported `signal`), and all 4 tasks have valid TDD red/green evidence with a green suite. However, the new tests omit `emptyMessage`, `loadingMode="icon"`, and `virtualScroll` `#togglericon`/`#empty`, and leave several tagged scenario clauses unasserted.

## Findings

### F-01 [critical] Missing unit and real-browser test coverage for `emptyMessage`, `loadingMode="icon"`, and `virtualScroll` templates

**Where:** `projects/medra/ui/src/lib/tree/tree.component.spec.ts:560-596`, `e2e/site/tree-docs.spec.ts:98-107` · `DAT-064`, `DAT-065`, `T001`, Constitution Article V
**Problem:** `REQ DAT-064` requires `emptyMessage` (default `'No records found'`) and `#togglericon` in both recursive and `virtualScroll` modes, and task `T001` explicitly specifies covering `#empty/emptyMessage` and `loading/loadingMode/TreeNode.loading`. Yet `tree.component.spec.ts:560` (despite its title mentioning `emptyMessage fallback`) and `e2e/site/tree-docs.spec.ts` contain zero assertions for `emptyMessage` (default `'No records found'` or custom override), zero assertions for `#empty`/`emptyMessage` or `#togglericon` in `virtualScroll` mode (where jsdom renders zero CDK rows per `tree.component.spec.ts:403`, requiring Playwright coverage for `#togglericon`), and zero assertions for `loadingMode="icon"` or default `loading="false"` (`REQ DAT-065`). `docs/changes/enhance-tree-parity/plan.md` records `Complexity Tracking: None.`
**Fix:** Add Jest tests in `projects/medra/ui/src/lib/tree/tree.component.spec.ts` covering default `emptyMessage` (`'No records found'`) and custom `emptyMessage` in both recursive and `virtualScroll` modes, `#empty` in `virtualScroll` mode, default `loading="false"`, and `loadingMode="icon"` (verifying `[data-slot="node-loading-icon"]` renders without `[data-slot="loading-mask"]`). Add a Playwright assertion in `e2e/site/tree-docs.spec.ts` verifying `#togglericon` in `virtualScroll` mode.

### F-02 [critical] Tagged scenario tests omit required Given/Then clause assertions

**Where:** `projects/medra/ui/src/lib/tree/tree.component.spec.ts:560-633` · `DAT-064.S1`, `DAT-065.S1`, `DAT-066.S1`, Constitution Article XI
**Problem:** Under Constitution Article XI, every test tagged with a scenario ID must assert each Given and Then clause of that scenario (without `Complexity Tracking` justification in `plan.md`):
- `[DAT-064.S1]` (`tree.component.spec.ts:581`) checks `[data-testid="custom-toggler"]` contains `'OPEN'` but never asserts that `#togglericon` renders *in place of* the default chevron (`button med-icon` absent) or receives `false` when collapsed.
- `[DAT-065.S1]` (`tree.component.spec.ts:595`) checks `[data-slot="node-loading-icon"]` is non-null, without asserting that it is spinning (`animate-spin`) or replaces the loading node's toggle `<button>`.
- `[DAT-066.S1]` (`tree.component.spec.ts:613, 626-628`) checks `e.node` on `nodeContextMenu` without asserting `e.originalEvent` matches the dispatched `MouseEvent` (`REQ DAT-066` specifies `{ originalEvent, node }`).
**Fix:** Update `[DAT-064.S1]` to assert `querySelector('button med-icon')` is `null` and verify collapsed toggle state (`'CLOSED'`); update `[DAT-065.S1]` to assert `[data-slot="node-loading-icon"]` carries `animate-spin` and replaces the loading node's toggle `<button>`; update `[DAT-066.S1]` to assert `originalEvent` on the emitted `nodeContextMenu` event.

### F-03 [major] Loading states lack ARIA status/busy semantics and mask mode permits keyboard interaction

**Where:** `projects/medra/ui/src/lib/tree/tree.component.ts:114-121, 141, 161-162, 207`, `projects/medra/ui/src/lib/tree/tree-node.component.ts:40-42, 57-58` · `DAT-065`, Constitution Articles VI & VIII
**Problem:** `[data-slot="loading-mask"]` (`tree.component.ts:115-120`) renders only `<med-icon name="arrow-path" ... />`, which emits `aria-hidden="true"` when `ariaLabel` is unset (`projects/medra/ui/src/lib/icon/icon.component.ts:108`), and neither the mask (`role="status"` / `aria-label`) nor the `role="tree"` container (`aria-busy="true"`) exposes loading state to assistive technology. Likewise, `isNodeLoading()` (`tree-node.component.ts:57-58`; `tree.component.ts:161-162`) removes the toggle `<button>` and renders an `aria-hidden="true"` icon without `aria-busy="true"` on the `role="treeitem"`. Furthermore, while `[data-slot="loading-mask"]` visually covers pointer clicks (`z-20`), underlying `[role="treeitem"]` rows remain `tabindex="0"` and interactive via keyboard.
**Fix:** Add an overridable `loadingLabel = input('Loading')` (Article VIII) and `role="status"` / `[attr.aria-label]="loadingLabel()"` on `[data-slot="loading-mask"]`, set `[attr.aria-busy]="loading() ? 'true' : null"` on `[role="tree"]` and `[attr.aria-busy]="isNodeLoading() ? 'true' : null"` on `[role="treeitem"]`, and disable keyboard focus/activation on tree rows (e.g., `inert` on the tree list/viewport) while `loading() && loadingMode() === 'mask'`, with corresponding unit test assertions.

### F-04 [major] Loading mask collapses to zero height in recursive mode when `value` is empty

**Where:** `projects/medra/ui/src/lib/tree/tree.component.ts:114-121, 200-214, 258` · `DAT-065`
**Problem:** In recursive mode (`virtualScroll() === false`), when `value` is `[]` and `loading()` is `true` with `loadingMode="mask"`, `@if (visibleRoots().length === 0 && !loading())` (`line 200`) is `false`, so the `@else` branch renders an empty `<ul role="tree"></ul>`. Because `TreeComponent`'s host uses `relative block` (`line 258`) with no minimum height and `[data-slot="loading-mask"]` is `absolute inset-0` (`line 117`), the host and mask collapse to `0px` height during initial async loading.
**Fix:** Ensure a non-zero minimum height while `loading() && loadingMode() === 'mask'` (e.g., include `min-h-24` in `hostClass` or on the empty `<ul>` when masked-loading) and add a unit test with `[value]="[]"` and `[loading]="true"`.

### F-05 [minor] Virtual-scroll `#togglericon` context ignores filter force-expansion

**Where:** `projects/medra/ui/src/lib/tree/tree.component.ts:172` · `DAT-064`
**Problem:** Recursive mode (`tree-node.component.ts:68`) passes `{ $implicit: effectiveExpanded() }` to `#togglericon`, accounting for `filterText().trim() !== ''` force-expansion (`tree-node.component.ts:127`). Virtual-scroll mode (`tree.component.ts:172`) passes `{ $implicit: isExpanded(row.node) }`, even though `flatten()` (`line 274`) force-expands matching branches while filtering, causing a collapsed node force-expanded by a filter to pass `false` instead of `true` to `#togglericon`.
**Fix:** Use a helper (e.g., `protected effectiveRowExpanded(node: TreeNode): boolean { return this.filterTextSignal().trim() !== '' || this.isExpanded(node); }`) for `#togglericon` context, `[attr.aria-expanded]`, and default chevron rotation in `virtualScroll` mode.

### F-06 [minor] `tree-events.txt` docs prose omits `nodeCollapse`, `nodeSelect`, and `nodeUnselect`

**Where:** `projects/site/src/content/docs/tree-events.txt:1` · `DAT-066`
**Problem:** `projects/site/src/content/docs/tree-events.txt` still states `Listen to (selectionChange), (nodeExpand), and (nodeDrop) to react to user interactions with the tree.`, omitting `(nodeCollapse)`, `(nodeSelect)`, and `(nodeUnselect)` added by `DAT-066`.
**Fix:** Update `projects/site/src/content/docs/tree-events.txt` to document `(nodeCollapse)`, `(nodeSelect)`, and `(nodeUnselect)`.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `DAT-064` | Implemented in `tree.component.ts:171-175, 200-205, 238, 255-256` and `tree-node.component.ts:67-71`; recursive `#togglericon` and `#empty` covered by `tree.component.spec.ts:560` (`T001`), `tree.page.ts`, and `e2e/site/tree-docs.spec.ts:98, 103` (`T002`/`T004`). Missing `emptyMessage` tests, `virtualScroll` `#togglericon`/`#empty` tests, and default-chevron replacement assertion (F-01, F-02). | partial |
| `DAT-065` | Implemented in `tree.types.ts:10`, `tree.component.ts:114-121, 161-162, 236-237`, and `tree-node.component.ts:57-58, 131`; `loading` (`mask`) + `node.loading` covered by `tree.component.spec.ts:588` (`T001`) and `e2e/site/tree-docs.spec.ts:100-101` (`T002`/`T004`). Missing `loadingMode="icon"` tests, default `loading="false"` check, spin/button-replacement assertions, ARIA loading state, and empty-value mask height (F-01, F-02, F-03, F-04). | partial |
| `DAT-066` | Implemented in `tree.component.ts:243-246, 313, 339-352, 436, 444-450` and `tree-node.component.ts:51, 242, 266-278`; `nodeSelect`, `nodeUnselect`, `nodeCollapse`, and `nodeContextMenu` covered by `tree.component.spec.ts:598` (`T001`) and `e2e/site/tree-docs.spec.ts:105-107` (`T002`/`T004`) (minor `originalEvent` assertion and docs text gaps noted in F-02, F-06). | met |
