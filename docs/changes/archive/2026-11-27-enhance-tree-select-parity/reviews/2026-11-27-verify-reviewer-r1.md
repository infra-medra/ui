# Review: enhance-tree-select-parity — verify

**Stage:** verify
**Verdict:** fail
**Counts:** critical 2 · major 2 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-11-27

## Summary

The implementation covers most of `SEL-025`, `SEL-026`, and `SEL-027`, and the Playwright E2E changes in `e2e/site/tree-select-docs.spec.ts` are not a test weakening (the `-2` diff lines only update `app-prose` and `app-code-block` counts from `13` to `20` for the 7 new sections). However, verification fails with two critical findings: `TreeComponent.flatten()` throws a `TypeError` when `virtualScroll` renders an expanded or filtered `leaf: false` node without `children` (with zero Jest tests on `TreeComponent` for `T003`), and scenario-tagged Jest tests (`[SEL-026.S2]`, `[SEL-025.S2]`) omit required scenario clause assertions under Constitution Article XI. Additional major gaps remain for `multiple`/comma-display and live `loading` Jest tests as well as contradictory copy in `tree-select-intro.txt`.

## Findings

### F-01 [critical] `TreeComponent.flatten()` crashes on `leaf: false` nodes without `children` under `virtualScroll`, and `T003` lacks `TreeComponent` unit tests

**Where:** `projects/medra/ui/src/lib/tree/tree.component.ts:227-236` · REQ SEL-026, REQ SEL-027, T003, Article V
**Problem:** `flatten()` sets `hasChildren = (node.children?.length ?? 0) > 0 || node.leaf === false` (`line 230`), then unconditionally calls `this.flatten(node.children!, level + 1, rows)` (`line 233`) whenever `hasChildren && (this.isExpanded(node) || this.filterTextSignal().trim() !== '')`. When a lazy node has `leaf: false` and `children` is `undefined`, `flatten()` throws `TypeError: Cannot read properties of undefined (reading 'filter')` (`line 228`) in three cases: (1) initial render if `expanded` is omitted (defaulting to expanded via `isExpanded()` at `line 334`), (2) immediately on `toggleFlatExpanded()` / `ArrowRight` (`lines 367-379`, `398`) before async `nodeExpand` populates `children`, and (3) when filtering (`filterTextSignal().trim() !== ''`). Additionally, `T003` modified `TreeComponent` and `TreeNodeComponent` without adding any Jest unit tests in `projects/medra/ui/src/lib/tree/tree.component.spec.ts` (`lines 1-503`), violating Constitution Article V.
**Fix:** Guard recursion in `projects/medra/ui/src/lib/tree/tree.component.ts:232-234` on `node.children?.length` (e.g., `if (node.children?.length && (this.isExpanded(node) || this.filterTextSignal().trim() !== '')) { this.flatten(node.children, level + 1, rows); }`), and add Jest unit tests in `projects/medra/ui/src/lib/tree/tree.component.spec.ts` covering `leaf: false` toggle rendering, `nodeExpand` on click/`ArrowRight`/`virtualScroll`, and expanding or filtering a `leaf: false` node without `children` in `virtualScroll` mode.

### F-02 [critical] Scenario-tagged tests omit required scenario assertions (`[SEL-026.S2]` and `[SEL-025.S2]`)

**Where:** `projects/medra/ui/src/lib/tree-select/tree-select.component.spec.ts:420-432` and `356-376` · SEL-026.S2, SEL-025.S2, Article XI
**Problem:** Constitution Article XI requires every test tagged with a scenario ID to assert every Given and Then clause of that scenario (with no `Complexity Tracking` exemption in `plan.md`):
1. `[SEL-026.S2]` (`lines 420-432`) sets `virtualScrollItemSize` to `40` for the Then clause *"the inner `med-tree` renders a `cdk-virtual-scroll-viewport` with item size `40`"*, but line `431` only asserts `expect(document.querySelector('cdk-virtual-scroll-viewport')).not.toBeNull()`, never asserting item size `40` (so hardcoding `36` still passes).
2. `[SEL-025.S2]` (`lines 356-376`) covers *"both labels render as chips in the trigger"*, yet line `375` only asserts `expect(trigger(fixture).querySelectorAll('[data-slot="chip"]')).toHaveLength(2)` without asserting that the chip text contents contain `'Resume.pdf'` and `'README.md'`.
**Fix:** In `projects/medra/ui/src/lib/tree-select/tree-select.component.spec.ts`, update `[SEL-026.S2]` to assert the inner `CdkFixedSizeVirtualScroll.itemSize` / `TreeComponent.virtualScrollItemSize()` equals `40`, and update `[SEL-025.S2]` to assert the chip elements render the labels `'Resume.pdf'` and `'README.md'`.

### F-03 [major] Missing Jest unit tests for `selectionMode="multiple"`, default comma display, and live `loading` updates in an open panel

**Where:** `projects/medra/ui/src/lib/tree-select/tree-select.component.spec.ts:311-459` · REQ SEL-025, REQ SEL-027, Article V
**Problem:** `REQ SEL-025` specifies `'multiple'` and `'checkbox'` modes, comma-separated labels by default (`display="comma"`), and accepting/emitting `readonly TreeNode[] | null` via `ControlValueAccessor`; `tree-select.component.spec.ts` only tests `selectionMode="checkbox"` with `display="chip"` (`lines 356-376`), leaving `selectionMode="multiple"`, default comma formatting (`"Label A, Label B"`), deselecting nodes, and `writeValue(TreeNode[])` untested in Jest. Likewise, `REQ SEL-027` requires syncing live `options` and `loading` updates into an open panel, but `loading` tests (`lines 311-343`) only set `loading` before opening and `[SEL-027.S1]` (`lines 434-458`) only updates `options` while open.
**Fix:** Add Jest tests in `projects/medra/ui/src/lib/tree-select/tree-select.component.spec.ts` covering `selectionMode="multiple"` with default comma display, node deselection, `writeValue(TreeNode[])`, and toggling `loading` (`false` -> `true` -> `false`) while the panel is already open.

### F-04 [major] Docs intro text contradicts the newly added Multiple, Checkbox, and Lazy sections

**Where:** `projects/site/src/content/docs/tree-select-intro.txt:1` · T005, `projects/site/src/app/pages/docs/components/tree-select.page.ts:133`
**Problem:** `tree-select-intro.txt` is rendered at the top of the TreeSelect docs page (`tree-select.page.ts:133`) and still states: *"This first version only supports picking one node — no multiple/checkbox mode — and the panel offers no lazy-loading hook, so `options` needs the whole hierarchy up front the same way Tree does."* This directly contradicts the `Multiple`, `Checkbox`, and `Lazy` sections added in `T005`.
**Fix:** Update `projects/site/src/content/docs/tree-select-intro.txt` to remove the outdated single-selection-only and no-lazy-loading statements and accurately summarize single, multiple/checkbox, template, virtual scroll, and lazy expansion support.

### F-05 [minor] Panel wrapper `max-h-72 overflow-y-auto` creates nested scroll around `TreeComponent`'s `h-96` virtual scroll viewport

**Where:** `projects/medra/ui/src/lib/tree-select/tree-select-panel.component.ts:42` and `projects/medra/ui/src/lib/tree/tree.component.ts:217` · REQ SEL-026
**Problem:** `TreeSelectPanelComponent` applies `class="max-h-72 overflow-y-auto p-1"` (`288px` max height) to `<med-tree>`, while `TreeComponent` sizes its `cdk-virtual-scroll-viewport` with `viewportClass = 'h-96 w-full'` (`384px` fixed height). When `virtualScroll` is enabled in `med-tree-select`, the taller virtual viewport overflows the outer `max-h-72 overflow-y-auto` host, producing nested vertical scroll containers.
**Fix:** In `projects/medra/ui/src/lib/tree-select/tree-select-panel.component.ts:42`, omit `overflow-y-auto` (or adjust sizing) when `virtualScroll()` is true (e.g., `[class]="virtualScroll() ? 'p-1' : 'max-h-72 overflow-y-auto p-1'"`) so only `cdk-virtual-scroll-viewport` handles scrolling.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `SEL-025` | `tree-select.component.ts:43,108-111,155-157,232-244`; `tree-select.component.spec.ts:346-376`; `e2e/site/tree-select-docs.spec.ts:125-140` — missing chip label assertions in `[SEL-025.S2]` (Article XI) and Jest tests for `multiple`/comma/`writeValue(TreeNode[])` | partial |
| `SEL-026` | `tree-select.component.ts:65-68,121-128,172-176`; `tree-select-panel.component.ts:19-51`; `tree-select.component.spec.ts:378-432`; `e2e/site/tree-select-docs.spec.ts:142-151` — `[SEL-026.S2]` omits `itemSize === 40` assertion (Article XI) and `virtualScroll` + `leaf: false` crashes in `TreeComponent.flatten()` | partial |
| `SEL-027` | `tree.types.ts:8`; `tree-node.component.ts:141,221,258-260`; `tree.component.ts:230,376-383`; `tree-select.component.ts:130,160-177,246-248`; `tree-select.component.spec.ts:434-458`; `e2e/site/tree-select-docs.spec.ts:153-157` — `TreeComponent.flatten()` throws on `leaf: false` without `children`, `tree.component.spec.ts` lacks unit tests (`T003`), and live `loading` sync is untested | partial |
