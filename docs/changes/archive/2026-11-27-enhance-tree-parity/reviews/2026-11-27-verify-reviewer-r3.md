# Review: enhance-tree-parity — verify

**Stage:** verify
**Verdict:** fail
**Counts:** critical 1 · major 1 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-11-27

## Summary

Verdict is `fail` because Round 3 resolves Round 2 findings `F-02`, `F-05`, most of `F-03` (`loadingLabel`, restored `role="treeitem"`, `aria-busy` on `[role="treeitem"]`, and `inert` on `[role="tree"]`), and the `emptyMessage` `virtualScroll` Jest gap (`39 passed` Jest, `1 passed` Playwright E2E, `Suite: green`), yet leaves one critical Constitution Article V violation from Round 2 `F-01` unresolved: `#togglericon` in `virtualScroll` mode (`projects/medra/ui/src/lib/tree/tree.component.ts:174-175`) still has zero real-browser Playwright (or Jest) runtime coverage. Additionally, `filterable` `<input>` remains outside `[attr.inert]` behind the loading mask overlay (`F-02`), and the `[value]="[]"` + `[loading]="true"` test does not assert that empty-state text is suppressed (`F-03`).

## Findings

### F-01 [critical] Unresolved `virtualScroll` `#togglericon` real-browser coverage

**Where:** `e2e/site/tree-docs.spec.ts:76, 98-102`, `projects/medra/ui/src/lib/tree/tree.component.ts:174-175`, `projects/medra/ui/src/lib/tree/tree.component.spec.ts:403, 560-596` · `DAT-064`, Constitution Article V
**Problem:** Carried forward from Round 1 `F-01` and Round 2 `F-01`. While Round 3 added Jest assertions for default `'No records found'` and custom `emptyMessage` in `virtualScroll` mode (`projects/medra/ui/src/lib/tree/tree.component.spec.ts:602-608`), `REQ DAT-064` requires `#togglericon` in both recursive and `virtualScroll` modes (`projects/medra/ui/src/lib/tree/tree.component.ts:174-175`). Because jsdom renders zero CDK virtual-scroll rows (`projects/medra/ui/src/lib/tree/tree.component.spec.ts:403`) and `[DAT-064.S1]` only enables `virtualScroll` after clearing `nodes` to `[]` (`lines 589-595`), lines `174-175` are never exercised in Jest. Meanwhile, `e2e/site/tree-docs.spec.ts` still has no Playwright assertion covering `#togglericon` with `virtualScroll`: `app-tree-toggle-indicator-demo` (`projects/site/src/app/pages/docs/components/demos/tree-toggle-indicator.demo.html:1-5`) runs in recursive mode, and `app-tree-filter-virtual-scroll-demo` (`projects/site/src/app/pages/docs/components/demos/tree-filter-virtual-scroll.demo.html:1`) uses no `#togglericon`. `docs/changes/enhance-tree-parity/plan.md` records `Complexity Tracking: None.`
**Fix:** Add a `virtualScroll` `#togglericon` demo (or virtual-scroll toggle-indicator example) and Playwright real-browser assertion in `e2e/site/tree-docs.spec.ts` verifying the custom `#togglericon` renders in place of `med-icon[name="chevron-down"]` and updates when toggled in `virtualScroll` mode.

### F-02 [major] `filterable` search input remains outside `[attr.inert]` under `loadingMode="mask"`

**Where:** `projects/medra/ui/src/lib/tree/tree.component.ts:124-143, 210`, `projects/medra/ui/src/lib/tree/tree.component.spec.ts:611-646` · `DAT-065`, Constitution Article VI
**Problem:** Partially unresolved from Round 2 `F-03`. Round 3 added `loadingLabel = input('Loading...')` (`tree.component.ts:241`, `tree.tokens.ts:27`), restored `role="treeitem"` semantics (`tree-node.component.ts:156`, `tree.component.ts:392-394`), added `[attr.aria-busy]` on `[role="treeitem"]` (`tree-node.component.ts:48`, `tree.component.ts:155`), and applied `[attr.inert]` on `<cdk-virtual-scroll-viewport>` (`tree.component.ts:143`) and `<ul role="tree">` (`tree.component.ts:210`). However, the `filterable` `<input type="text">` (`tree.component.ts:124-133`) remains outside both `[attr.inert]` containers while `[data-slot="loading-mask"]` (`z-20`, `absolute inset-0`) visually covers the entire component (`z-10` on the input), leaving the masked search box keyboard-focusable via `Tab` and editable while loading. Additionally, `tree.component.spec.ts:611-646` has no assertion covering custom `[loadingLabel]` override, `[data-slot="node-loading-icon"]` accessible label/role, or `filterable` input inertness under `loadingMode="mask"`.
**Fix:** Wrap `@if (filterable()) { ... }` and the recursive/virtual-scroll tree block together in `<div [attr.inert]="loading() && loadingMode() === 'mask' ? '' : null">` (as a sibling outside `[data-slot="loading-mask"]`, aligning `e2e/site/tree-docs.spec.ts:108` if `inert` moves to the wrapper), and add Jest tests in `projects/medra/ui/src/lib/tree/tree.component.spec.ts` asserting `filterable` input inertness in mask mode, `[data-slot="node-loading-icon"]` `role="status"`/`aria-label`, and custom `loadingLabel`.

### F-03 [minor] Empty-value mask-loading test omits empty-state suppression check

**Where:** `projects/medra/ui/src/lib/tree/tree.component.spec.ts:619-626`, `projects/medra/ui/src/lib/tree/tree.component.ts:136, 203` · `DAT-065`
**Problem:** Round 3 added the `[value]="[]"` with `[loading]="true"` setup in `tree.component.spec.ts:619-626` and asserted `[data-slot="loading-mask"]` and `min-h-24`, resolving the zero-height regression check from Round 2 `F-04`, but did not assert that `'No records found'` (or `#empty`) is suppressed while `loading()` is `true`.
**Fix:** Assert `expect(fixture.nativeElement.textContent).not.toContain('No records found')` in `projects/medra/ui/src/lib/tree/tree.component.spec.ts` when `[value]="[]"` and `[loading]="true"`.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `DAT-064` | Implemented in `tree.component.ts:136-141, 149, 170-177, 203-208, 242, 259-260, 304-306, 396-398` and `tree-node.component.ts:68-72`; recursive `#togglericon` (`OPEN` / `CLOSED` + default chevron replacement), `#empty` (recursive & `virtualScroll`), and default/custom `emptyMessage` (recursive & `virtualScroll`) covered by `tree.component.spec.ts:560-609` (`T001`), `tree.page.ts`, and `e2e/site/tree-docs.spec.ts:98-102, 110` (`T002`/`T004`). Missing real-browser Playwright coverage for `#togglericon` in `virtualScroll` mode (`F-01`). | partial |
| `DAT-065` | Implemented in `tree.types.ts:10`, `tree.tokens.ts:25-27`, `tree.component.ts:114-123, 143, 155, 164-165, 210, 239-241, 262-264`, and `tree-node.component.ts:48, 58-59, 132-133`; default `loading="false"`, empty-value `loading` (`mask`) + `min-h-24`, `role="status"`, `aria-label="Loading..."`, `[role="tree"][aria-busy="true"]`, `[role="tree"][inert]`, `[role="treeitem"][aria-busy="true"]`, `node.loading`, and `loadingMode="icon"` covered by `tree.component.spec.ts:611-646` (`T001`) and `e2e/site/tree-docs.spec.ts:104-108` (`T002`/`T004`). `filterable` `<input>` remains outside `[attr.inert]` under mask loading (`F-02`) and empty-state suppression is unasserted (`F-03`). | partial |
| `DAT-066` | Implemented in `tree.component.ts:161, 247-250, 319, 345-358, 446, 454-460` and `tree-node.component.ts:52, 244, 268-280`; `nodeSelect`, `nodeUnselect`, `nodeCollapse`, and `nodeContextMenu` (with `originalEvent` and `node`) covered by `tree.component.spec.ts:648-686` (`T001`), `e2e/site/tree-docs.spec.ts:112-114` (`T002`/`T004`), and `projects/site/src/content/docs/tree-events.txt:1`. | met |
