# Plan: enhance-tree-parity

## Summary

Extend `TreeComponent`, `TreeNodeComponent`, `TreeHost`, and `TreeNode` to support `#togglericon`, `#empty` / `emptyMessage`, `loading` / `loadingMode` / `TreeNode.loading`, and `nodeCollapse`, `nodeSelect`, `nodeUnselect`, and `nodeContextMenu` events.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Signals & OnPush | pass | Uses `input`, `output`, `contentChild`, and `OnPush`. |
| II | Tailwind & CVA Tokens | pass | Uses theme surface/brand tokens for empty and loading mask overlay. |
| III | Standalone Components | pass | `TreeComponent` and `TreeNodeComponent` remain standalone. |
| IV | ControlValueAccessor | n/a | `TreeComponent` uses `selection` model rather than CVA. |
| V | Test-First (TDD) | pass | Unit tests (`T001`) and E2E (`T002`) run red before implementation (`T003`–`T004`). |
| VI | Accessibility | pass | Preserves `role="tree"`, `role="treeitem"`, `aria-expanded`, and keyboard navigation. |
| VII | SSR Compatibility | pass | Pure Angular templates and signals; no browser globals. |
| VIII | Documentation & Demos | pass | Adds 4 PrimeNG parity sections, demos, `.txt` prose, and `.changeset/tree-parity.md`. |
| X | Spec Traceability | pass | `DAT-064`, `DAT-065`, `DAT-066` traced in delta spec and Test Strategy. |
| XI | No Hand-Edited State | pass | All gate/task state managed via `medra` CLI. |
| XII | Changeset & Semver | pass | `.changeset/tree-parity.md` declares `minor` bump for `@medra.dev/ui`. |

## Complexity Tracking

None.

## Test Strategy

| Scenario | Level | Test File |
|---|---|---|
| `DAT-064.S1` | Unit + E2E | `projects/medra/ui/src/lib/tree/tree.component.spec.ts` |
| `DAT-065.S1` | Unit + E2E | `projects/medra/ui/src/lib/tree/tree.component.spec.ts` |
| `DAT-066.S1` | Unit + E2E | `projects/medra/ui/src/lib/tree/tree.component.spec.ts` |

## Architecture & Design

- **Templates (`#togglericon`, `#empty`):** Query `togglerIconTemplate` and `emptyTemplate` via `contentChild` on `TreeComponent`, expose `togglerIconTemplate()` on `TreeHost` for `TreeNodeComponent`, and render `#empty` / `emptyMessage` when visible rows are empty (and not `loading()`).
- **Loading (`loading`, `loadingMode`, `TreeNode.loading`):** Add `loading?: boolean` to `TreeNode`, `loading` & `loadingMode` inputs to `TreeComponent`. Render `data-slot="loading-mask"` inside a `relative` wrapper when `loading() && loadingMode() === 'mask'`, and render spinning `arrow-path` icon when `node.loading || (loading() && loadingMode() === 'icon')`.
- **Events:** Emit `nodeCollapse` on collapse (`TreeNodeComponent` + `TreeComponent.setExpanded`), emit `nodeSelect` / `nodeUnselect` in `TreeComponent.toggleSelect`, and emit `nodeContextMenu` on `(contextmenu)` in both `TreeNodeComponent` and `virtualScroll` rows.

## Decisions

- Default `loadingMode` to `'mask'` and `emptyMessage` to `'No records found'` to match PrimeNG defaults.
