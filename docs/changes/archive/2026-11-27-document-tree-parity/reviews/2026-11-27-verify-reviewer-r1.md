# Review: document-tree-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 2 · minor 2
**Reviewer:** reviewer agent
**Date:** 2026-11-27

## Summary

The fast-track documentation change `document-tree-parity` implements `EXAMPLES` ("On this page") with `example-*` IDs, all 12 Tree doc sections (`Basic`, `Controlled`, `Single`, `Multiple`, `Checkbox`, `Template`, `Filter`, `Virtual Scroll`, `Lazy`, `DragDrop`, `Events`, `Accessibility`), heading-free `.txt` prose files, 10 new interactive demo pairs, `e2e/site/tree-docs.spec.ts`, and the `NO_EXAMPLES_URL = '/docs/components/tree-table'` update in `e2e/site/component-toc.spec.ts` with zero edits under `projects/medra/ui/`. Both the Jest unit suite (`Suite: green`) and `npx playwright test --reporter=list --project=site e2e/site/tree-docs.spec.ts e2e/site/component-toc.spec.ts` (`5 passed`, exit `0`) pass, and `e2e/site/component-toc.spec.ts` was verified unweakened against `tree-table.page.ts`. The verdict is `pass-with-findings` because two major defects (stale statements in `tree-intro.txt` contradicting the `Checkbox` and `Lazy` sections, plus non-verifying assertions for `Events` and `Accessibility` in `e2e/site/tree-docs.spec.ts`) and two minor polish issues should be resolved before archive.

## Findings

### F-01 [major] `tree-intro.txt` contradicts `Checkbox`, `Lazy`, and `TreeComponent`

**Where:** `projects/site/src/content/docs/tree-intro.txt:1` · `projects/site/src/app/pages/docs/components/tree.page.ts:98` · `T002`
**Problem:** `tree.page.ts:98` renders `tree-intro.txt` at the top of `/docs/components/tree`, where line 1 still asserts:
- ``Each `TreeNode` is `{ label, icon?, children?, expanded?, selectable? }`; the whole hierarchy is held in memory and rendered up front, there's no lazy-loading hook for fetching a node's children on demand.`` — contradicting `TreeNode` (`leaf?: boolean`, `type?: string` in `projects/medra/ui/src/lib/tree/tree.types.ts:8,18`), `TreeComponent.nodeExpand` (`projects/medra/ui/src/lib/tree/tree.component.ts:206`), and `projects/site/src/content/docs/tree-lazy.txt:1` ("Mark remote parent nodes with `leaf: false` and listen to `(nodeExpand)` to load child nodes on demand.").
- `` `'checkbox'` is mechanically identical to `'multiple'` — each node's membership in `selection` toggles independently — it only swaps the highlighted-row look for a checkbox glyph... There's no cascading parent/child selection in this version — checking a parent node doesn't check its descendants, and a partially-selected branch has no indeterminate state — each node's selection stands on its own. `` — contradicting `TreeComponent` (`propagateSelectionUp = input(true)`, `propagateSelectionDown = input(true)`, `updateNodeAndDescendants`, and `syncParentsSelection` in `projects/medra/ui/src/lib/tree/tree.component.ts:201-202,273-292,311-327`) and `projects/site/src/content/docs/tree-checkbox.txt:1` ("Set `selectionMode="checkbox"` to render checkboxes next to each node, with `propagateSelectionUp` and `propagateSelectionDown` enabled by default.").
**Fix:** Update `projects/site/src/content/docs/tree-intro.txt:1` to list the current `TreeNode` shape (`{ label, icon?, children?, expanded?, leaf?, selectable?, type? }`), mention lazy loading via `leaf: false` and `(nodeExpand)`, and describe `'checkbox'` mode's default parent/child selection propagation (`propagateSelectionUp`/`propagateSelectionDown`), keeping only the accurate note that partially selected parent nodes do not render an indeterminate visual state (`projects/medra/ui/src/lib/tree/tree-node.component.ts:69-73`).

### F-02 [major] `e2e/site/tree-docs.spec.ts` contains non-verifying assertions for `Events` and `Accessibility` (and omits drop verification for `DragDrop`)

**Where:** `e2e/site/tree-docs.spec.ts:78-87` · `T001`
**Problem:** Several demo checks in `e2e/site/tree-docs.spec.ts` do not verify the documented interaction:
- Lines 80–82 (`Events`): after clicking `Figma`, line 82 asserts `await expect(eventsDemo).toContainText('Figma');`. Because `app-tree-events-demo` (`projects/site/src/app/pages/docs/components/demos/tree-events.demo.ts:13`) already renders a static `treeitem` labeled `Figma`, `eventsDemo` contains `'Figma'` before any interaction — the assertion passes even if `(selectionChange)` fails to update `<p>Last selected: {{ lastEvent }}</p>` (`projects/site/src/app/pages/docs/components/demos/tree-events.demo.html:3`).
- Lines 84–87 (`Accessibility`): `a11yItem.focus()` followed by `a11yItem.press('ArrowDown')` asserts only `await expect(page.locator('app-tree-accessibility-demo [role="tree"]')).toBeVisible();`, without verifying that `ArrowDown` moved DOM focus to the next `treeitem`.
- Line 78 (`DragDrop`): verifies only that `[draggable="true"]` is visible without testing drop behavior or `(nodeDrop)` output.
**Fix:** Update `e2e/site/tree-docs.spec.ts:78-87` to assert `eventsDemo.locator('p')` transitions from `'Last selected: None'` to `'Last selected: Figma'`, assert `await expect(page.locator('app-tree-accessibility-demo').getByRole('treeitem', { name: 'Figma' })).toBeFocused()` after pressing `ArrowDown`, and optionally verify drag-and-drop emission on `app-tree-dragdrop-demo` and parent propagation on `app-tree-checkbox-demo` when all children of a parent are checked.

### F-03 [minor] `tree-dragdrop.txt` promises reordering/reparenting while `TreeDragdropDemo` only logs the drop event

**Where:** `projects/site/src/content/docs/tree-dragdrop.txt:1` · `projects/site/src/app/pages/docs/components/demos/tree-dragdrop.demo.ts:23-25` · `T002`
**Problem:** `tree-dragdrop.txt:1` states: ``Enable `draggableNodes` and `droppableNodes` and handle `(nodeDrop)` to reorder or reparent nodes via drag-and-drop.`` Because `TreeComponent.onNodeDrop` (`projects/medra/ui/src/lib/tree/tree.component.ts:302-309`) only emits `{ dragNode, dropNode }` without mutating `[value]`, and `TreeDragdropDemo.onNodeDrop` (`tree-dragdrop.demo.ts:23-25`) only writes `lastDrop = 'Dropped ... onto ...'`, dragging a node in the demo leaves `nodes()` unchanged.
**Fix:** Either update `TreeDragdropDemo.onNodeDrop` in `tree-dragdrop.demo.ts:23-25` to move `dragNode` inside `nodes()` (and convert `lastDrop` to a `signal` for consistency with `nodes`), or clarify `tree-dragdrop.txt:1` that `(nodeDrop)` emits `{ dragNode, dropNode }` so the consumer can update `[value]` to reorder or reparent nodes.

### F-04 [minor] `tree-events.demo.html` omits `(nodeExpand)` and `tree-filter-virtual-scroll.txt` repeats `Filter` prose under `Virtual Scroll`

**Where:** `projects/site/src/content/docs/tree-events.txt:1` · `projects/site/src/app/pages/docs/components/demos/tree-events.demo.html:2` · `projects/site/src/content/docs/tree-filter-virtual-scroll.txt:1-5` · `projects/site/src/app/pages/docs/components/tree.page.ts:133-141` · `T002`
**Problem:** `tree-events.txt:1` documents `(selectionChange)`, `(nodeExpand)`, and `(nodeDrop)`, whereas `tree-events.demo.html:2` wires only `(selectionChange)`. Additionally, `tree-filter-virtual-scroll.txt:1-5` opens with a full paragraph explaining `filterable` under `<h2 id="example-virtual-scroll">Virtual Scroll</h2>` (`tree.page.ts:138`), immediately after the dedicated `Filter` section (`tree-filter.txt:1` at `tree.page.ts:133-136`) introduced `filterable`.
**Fix:** Add `(nodeExpand)` to `tree-events.demo.html:2` and `tree-events.demo.ts` (and/or convert `lastEvent` to a `signal`), and trim the redundant `filterable` introduction in `tree-filter-virtual-scroll.txt:1-5` so the `Virtual Scroll` section focuses on `virtualScroll` and its composition with `filterable`.

## Coverage

No delta specifications exist under `docs/changes/document-tree-parity/specs/` (`track: fast`, `Capabilities: None`; CLI pre-check `0/0 scenarios cited by a test`). Scope deliverables from `docs/changes/document-tree-parity/proposal.md` and `tasks.md` are traced below:

| Requirement | Evidence | Status |
|---|---|---|
| `proposal.md` §Scope (`EXAMPLES` with `example-*` IDs, 12 Tree doc sections, heading-free `.txt` prose, interactive demos, `e2e/site/tree-docs.spec.ts`, `NO_EXAMPLES_URL = '/docs/components/tree-table'` in `e2e/site/component-toc.spec.ts`, zero edits in `projects/medra/ui/`) | `T001` (`red` 2026-11-27), `T002` (`green` 2026-11-27), `medra suite` (`Suite: green`), `npx playwright test --reporter=list --project=site e2e/site/tree-docs.spec.ts e2e/site/component-toc.spec.ts` (`5 passed`, exit `0`), `grep -n "^#"` on all 12 section `tree-*.txt` files (`NO_HEADINGS`), `projects/site/src/app/pages/docs/components/tree.page.ts:51-164`, `projects/site/src/app/pages/docs/components/tree-table.page.ts:36`, `e2e/site/component-toc.spec.ts:5,76-81` | met |
