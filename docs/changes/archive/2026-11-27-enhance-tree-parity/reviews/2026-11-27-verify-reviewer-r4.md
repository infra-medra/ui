# Review: enhance-tree-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-11-27

## Summary

Verdict is `pass-with-findings` because all three Round 3 findings (`F-01`–`F-03`) are functionally resolved and all requirements (`DAT-064`, `DAT-065`, `DAT-066`) are `met`, with `39 passed` Jest tests (`projects/medra/ui/src/lib/tree/tree.component.spec.ts`) and `1 passed` Playwright E2E test (`e2e/site/tree-docs.spec.ts`). `tree-toggle-indicator.demo.html` and `e2e/site/tree-docs.spec.ts` now cover `#togglericon` in `virtualScroll` mode in a real browser (`F-01`), `tree.component.ts` applies `[attr.inert]` to the `filterable` `<input>` under `loadingMode="mask"` (`F-02`), and `tree.component.spec.ts` asserts empty-state suppression when `[value]="[]"` and `[loading]="true"` (`F-03`). One minor test-assertion gap remains from Round 3 `F-02`: `tree.component.spec.ts` does not yet assert `filterable` input `inert`, `[data-slot="node-loading-icon"]` `role="status"`/`aria-label`, or a custom `[loadingLabel]` override.

## Findings

### F-01 [minor] Missing Jest assertions for `filterable` `inert`, `node-loading-icon` a11y attributes, and custom `loadingLabel`

**Where:** `projects/medra/ui/src/lib/tree/tree.component.spec.ts:611-647`, `projects/medra/ui/src/lib/tree/tree.component.ts:118, 130, 166, 242` · `DAT-065`
**Problem:** While Round 4 resolved the functional `F-02` bug by adding `[attr.inert]="loading() && loadingMode() === 'mask' ? true : null"` to the `filterable` `<input>` (`tree.component.ts:130`), the `[DAT-065.S1]` Jest test (`tree.component.spec.ts:611-647`) still does not assert that `<input>` receives `inert` under `loadingMode="mask"`, that `[data-slot="node-loading-icon"]` carries `role="status"` and `aria-label`, or that a custom `[loadingLabel]` overrides the default `'Loading...'`.
**Fix:** Add assertions in `[DAT-065.S1]` (`projects/medra/ui/src/lib/tree/tree.component.spec.ts:611-647`) checking `input[type="text"]` has `inert` when `filterable` and `loading` are `true` in `mask` mode, `[data-slot="node-loading-icon"]` has `role="status"` and `aria-label`, and a custom `loadingLabel` updates `[aria-label]`.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `DAT-064` | Implemented in `tree.component.ts:136-141, 149, 170-179, 203-209, 243, 259-260` and `tree-node.component.ts:68-72`; recursive `#togglericon` (`OPEN` / `CLOSED` + default chevron replacement), `#empty` (recursive & `virtualScroll`), and default/custom `emptyMessage` (recursive & `virtualScroll`) covered by `tree.component.spec.ts:560-609` (`39 passed`), `tree-toggle-indicator.demo.html:7-11`, and `e2e/site/tree-docs.spec.ts:98-103, 111` (`1 passed`). | met |
| `DAT-065` | Implemented in `tree.types.ts:10`, `tree.tokens.ts:25-27`, `tree.component.ts:114-123, 130, 144, 156, 165-166, 211, 240-242` and `tree-node.component.ts:48, 58-59, 132-133`; default `loading="false"`, empty-value `loading` (`mask`) + `min-h-24` + `'No records found'` suppression, `role="status"`, `aria-label="Loading..."`, `[role="tree"][aria-busy="true"]`, `[role="tree"][inert]`, `[role="treeitem"][aria-busy="true"]`, `node.loading`, `loadingMode="icon"`, and `filterable` `<input [attr.inert]>` covered by `tree.component.spec.ts:611-647` (`39 passed`) and `e2e/site/tree-docs.spec.ts:105-109` (`1 passed`). | met |
| `DAT-066` | Implemented in `tree.component.ts:162, 248-251` and `tree-node.component.ts:52, 244, 268-280`; `nodeSelect`, `nodeUnselect`, `nodeCollapse`, and `nodeContextMenu` (with `originalEvent` and `node`) covered by `tree.component.spec.ts:649-687` (`39 passed`), `e2e/site/tree-docs.spec.ts:113-115` (`1 passed`), and `projects/site/src/content/docs/tree-events.txt:1`. | met |
