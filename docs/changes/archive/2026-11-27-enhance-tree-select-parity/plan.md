# Plan: enhance-tree-select-parity

## Summary

Extend `TreeSelectComponent`, `TreeSelectPanelComponent`, `TreeComponent`, and `TreeNode` to support `variant="filled"`, `fluid`, `selectionMode` (`'single' | 'multiple' | 'checkbox'`) with `display` (`'comma' | 'chip'`), `#value`/`#header`/`#footer`/`#empty` templates, `virtualScroll` / `virtualScrollItemSize`, and lazy `leaf: false` + `nodeExpand` with reactive panel synchronization.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Signals & OnPush | pass | All new inputs/outputs/templates use Angular signal APIs and `OnPush`. |
| II | Tailwind & CVA Tokens | pass | Reuses `selectTriggerVariants` (`variant: 'filled'`) and surface/brand tokens. |
| III | Standalone Components | pass | `TreeSelectComponent`, `TreeSelectPanelComponent`, and `TreeComponent` remain standalone. |
| IV | ControlValueAccessor | pass | CVA cleanly supports single `TreeNode | null` and multi `readonly TreeNode[] | null`. |
| V | Test-First (TDD) | pass | Unit tests (`T001`) and E2E (`T002`) run red before implementation (`T003`–`T004`). |
| VI | Accessibility | pass | Preserves `role="combobox"`, `aria-haspopup="tree"`, `aria-expanded`, and tree ARIA roles. |
| VII | SSR Compatibility | pass | No unguarded browser globals; `effect()` only touches `handle.componentRef` when open. |
| VIII | Documentation & Demos | pass | Adds 7 PrimeNG parity sections, `.txt` prose, demos, and `.changeset/tree-select-parity.md`. |
| X | Spec Traceability | pass | `SEL-025`, `SEL-026`, `SEL-027` traced in delta spec and Test Strategy. |
| XI | No Hand-Edited State | pass | All gate/task state managed via `medra` CLI. |
| XII | Changeset & Semver | pass | `.changeset/tree-select-parity.md` declares `minor` bump for `@medra.dev/ui`. |

## Complexity Tracking

None.

## Test Strategy

| Scenario | Level | Test File |
|---|---|---|
| `SEL-025.S1` | Unit + E2E | `projects/medra/ui/src/lib/tree-select/tree-select.component.spec.ts` |
| `SEL-025.S2` | Unit + E2E | `projects/medra/ui/src/lib/tree-select/tree-select.component.spec.ts` |
| `SEL-026.S1` | Unit + E2E | `projects/medra/ui/src/lib/tree-select/tree-select.component.spec.ts` |
| `SEL-026.S2` | Unit + E2E | `projects/medra/ui/src/lib/tree-select/tree-select.component.spec.ts` |
| `SEL-027.S1` | Unit + E2E | `projects/medra/ui/src/lib/tree-select/tree-select.component.spec.ts` |

## Architecture & Design

- **Variant & Fluid:** Add `variant = input<FieldVariant>('outlined')` and `fluid = input(false, { transform: booleanAttribute })` to `TreeSelectComponent`, passing `variant` to `selectTriggerVariants` and binding `[class.med-tree-select-fluid]="fluid()"` on the host.
- **Multiple / Checkbox & Display:** Add `selectionMode = input<Exclude<TreeSelectionMode, null>>('single')` and `display = input<'comma' | 'chip'>('comma')` to `TreeSelectComponent`. Widen internal `value` and CVA methods to `TreeNode | readonly TreeNode[] | null`. Forward `selectionMode` and `selection` to `TreeSelectPanelComponent` -> `TreeComponent`. Keep the panel open on selection changes in `'multiple'` / `'checkbox'` modes and render comma-joined labels or chip spans in the trigger.
- **Templates:** Add `contentChild` queries for `#value`, `#header`, `#footer`, and `#empty` on `TreeSelectComponent`. Render `#value` inside the trigger when present and forward `#header`, `#footer`, `#empty` to `TreeSelectPanelComponent` via inputs.
- **Virtual Scroll:** Forward `virtualScroll` and `virtualScrollItemSize` from `TreeSelectComponent` -> `TreeSelectPanelComponent` -> `TreeComponent`.
- **Lazy Loading & Reactive Panel Sync:** Add `leaf?: boolean` to `TreeNode`, update `TreeComponent` / `TreeNodeComponent` to treat `leaf === false` as expandable and emit `nodeExpand` when expanding a node, forward `nodeExpand` through `TreeSelectPanelComponent` -> `TreeSelectComponent`, and use an `effect()` on `TreeSelectComponent` to keep `options`, `loading`, and `selection` synchronized while the panel is open.

## Decisions

- Keep `selectionMode` default as `'single'` so existing `TreeSelectComponent` bindings and `TreeNode | null` forms remain 100% backwards-compatible.
- Reuse `TreeComponent`'s existing `selectionMode`, `virtualScroll`, and `virtualScrollItemSize` rather than duplicating tree logic in `TreeSelectPanelComponent`.
