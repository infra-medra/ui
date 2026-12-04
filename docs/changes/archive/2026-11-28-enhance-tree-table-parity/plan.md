# Plan: enhance-tree-table-parity

## Summary

Extend `TreeTableComponent` and `TreeTableNode<T>` to support `size`, `showGridlines`, `selectionMode="checkbox"` (`propagateSelectionUp`/`Down`), `filterable`/`filterPlaceholder`, `loading`/`loadingLabel`, `leaf?: boolean` with `nodeExpand`/`nodeCollapse`, and `nodeContextMenu`, plus `.changeset/tree-table-parity.md`, 7 new docs sections, demos, and E2E tests.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Signals & OnPush | pass | Uses `input`, `output`, `signal`, `computed`, and `OnPush`. |
| II | Tailwind & CVA Tokens | pass | Uses surface/brand tokens for size, gridlines, checkboxes, and loading mask. |
| III | Standalone Components | pass | `TreeTableComponent` remains standalone. |
| IV | ControlValueAccessor | n/a | `TreeTableComponent` uses `selection` model. |
| V | Test-First (TDD) | pass | Unit tests (`T001`) and E2E (`T002`) run red before implementation (`T003`–`T004`). |
| VI | Accessibility | pass | Uses `aria-checked`, `role="status"`, `aria-busy`, and `inert` on loading mask. |
| VII | SSR Compatibility | pass | Pure Angular templates and signals. |
| VIII | Documentation & Demos | pass | Adds 7 PrimeNG parity sections, demos, `.txt` prose, and `.changeset/tree-table-parity.md`. |
| X | Spec Traceability | pass | `DAT-067`, `DAT-068`, `DAT-069` traced in delta spec and Test Strategy. |
| XI | No Hand-Edited State | pass | All gate/task state managed via `medra` CLI. |
| XII | Changeset & Semver | pass | `.changeset/tree-table-parity.md` declares `minor` bump for `@medra.dev/ui`. |

## Complexity Tracking

None.

## Test Strategy

| Scenario | Level | Test File |
|---|---|---|
| `DAT-067.S1` | Unit + E2E | `projects/medra/ui/src/lib/tree-table/tree-table.component.spec.ts` |
| `DAT-068.S1` | Unit + E2E | `projects/medra/ui/src/lib/tree-table/tree-table.component.spec.ts` |
| `DAT-069.S1` | Unit + E2E | `projects/medra/ui/src/lib/tree-table/tree-table.component.spec.ts` |

## Architecture & Design

- **Size & Gridlines:** Compute header/cell padding classes from `size()` (`sm` / `default` / `lg`) and conditional `border-r` from `showGridlines()`.
- **Checkbox Selection:** Widen `selectionMode` to `'single' | 'multiple' | 'checkbox' | null`, render a checkbox indicator in the first column when `'checkbox'`, and propagate selection up/down using the same helper pattern as `TreeComponent`.
- **Filter:** Add `filterTextSignal`, filter `value()` recursively by matching any `columns()` field against `filterTextSignal()` (or descendant match), and force-expand ancestors while filtering.
- **Loading & Events:** Render `data-slot="loading-mask"` (`role="status"`, `aria-label="loadingLabel()"`) with `min-h-24` and `inert`/`aria-busy` on the table/tree container; emit `nodeExpand`, `nodeCollapse`, and `nodeContextMenu`.

## Decisions

- Keep `size` default `'default'` and `showGridlines` default `false` for full backwards compatibility.
