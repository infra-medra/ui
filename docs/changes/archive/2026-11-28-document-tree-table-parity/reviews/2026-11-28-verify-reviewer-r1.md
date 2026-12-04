# Review: document-tree-table-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-11-28

## Summary

All 13 TreeTable documentation sections (`Basic`, `Dynamic Columns`, `Template`, `Controlled`, `Paginator`, `Sort`, `Selection`, `Column Resize`, `Virtual Scroll`, `Cell Edit`, `Frozen Columns`, `Empty State`, `Accessibility`), `EXAMPLES` TOC entries, heading-free `.txt` prose files, interactive demos, `e2e/site/tree-table-docs.spec.ts`, and `e2e/site/component-toc.spec.ts` (`NO_EXAMPLES_URL = '/docs/components/galleria'`) are implemented and verified green. One minor prose inconsistency remains in the existing `tree-table-intro.txt`, which still states that TreeTable has no sorting, pagination, or row selection.

## Findings

### F-01 [minor] `tree-table-intro.txt` contradicts newly documented features

**Where:** `projects/site/src/content/docs/tree-table-intro.txt:1` · Proposal scope (`tree-table.page.ts` parity)
**Problem:** Line 1 of `tree-table-intro.txt` states "this first version deliberately has no sorting, filtering, pagination, or row selection", which directly contradicts the `Paginator`, `Sort`, and `Selection` sections now rendered below it on `projects/site/src/app/pages/docs/components/tree-table.page.ts`.
**Fix:** Update `projects/site/src/content/docs/tree-table-intro.txt` to remove or revise the outdated sentence so it accurately reflects that sorting, pagination, and row selection are supported.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `N/A (fast-track, 0 delta specs)` | `T001` (red), `T002` (green), `e2e/site/tree-table-docs.spec.ts`, `e2e/site/component-toc.spec.ts` | met |
