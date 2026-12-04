# Proposal: enhance-tree-select-parity

## Why

Change 1 (`document-tree-select-parity`) documented the 12 already-supported PrimeNG sections for `TreeSelect`, leaving six PrimeNG parity features unimplemented: `Filled` (`variant`), `Fluid`, `Multiple` / `Checkbox` selection modes (with `comma` / `chip` display), `Template` (`#value`, `#header`, `#footer`, `#empty`), `Virtual Scroll`, and `Lazy` node loading (`leaf` + `nodeExpand`).

## What Changes

Extend `TreeSelectComponent`, `TreeSelectPanelComponent`, and `TreeComponent` / `TreeNode` (plus docs, `.changeset`, unit tests, and Playwright E2E) to support all remaining PrimeNG `TreeSelect` parity features:

1. **`variant` (`'outlined' | 'filled'`) & `fluid` (`boolean`):** Reuse `selectTriggerVariants` (`variant`) and add `[class.med-tree-select-fluid]` host binding matching `SelectComponent`.
2. **`selectionMode` (`'single' | 'multiple' | 'checkbox'`) & `display` (`'comma' | 'chip'`):** Support array values (`readonly TreeNode[] | null`) via `ControlValueAccessor`, keep the panel open while toggling nodes in `'multiple'` / `'checkbox'` modes, and render comma-separated labels or removable/inline chips in the trigger.
3. **`virtualScroll` (`boolean`) & `virtualScrollItemSize` (`number`):** Forward both inputs through `TreeSelectPanelComponent` to `TreeComponent`.
4. **Templates (`#value`, `#header`, `#footer`, `#empty`):** Project `#value`, `#header`, `#footer`, and `#empty` templates into the trigger and panel.
5. **Lazy loading (`TreeNode.leaf` & `nodeExpand`):** Add optional `leaf?: boolean` on `TreeNode` and `nodeExpand` output on `TreeComponent` / `TreeSelectPanelComponent` / `TreeSelectComponent`, and reactively sync `options`, `loading`, and `selection` into the open panel.

## Scope

### In scope

- `projects/medra/ui/src/lib/tree/tree.types.ts`, `tree.component.ts`, `tree-node.component.ts` (support `leaf?: boolean` and `nodeExpand` output).
- `projects/medra/ui/src/lib/tree-select/tree-select.component.ts`, `tree-select-panel.component.ts`, `tree-select.component.spec.ts`.
- `.changeset/tree-select-parity.md` (`minor` bump on `@medra.dev/ui`).
- Docs & E2E: `projects/site/src/app/pages/docs/components/tree-select.page.ts`, new demos + `.txt` files for `Filled`, `Fluid`, `Multiple`, `Checkbox`, `Template`, `Virtual Scroll`, `Lazy`, and `e2e/site/tree-select-docs.spec.ts`.

### Out of scope

- Cascading parent/child selection propagation changes in `TreeComponent` (already documented as independent per-node toggle in `TreeComponent` unless `propagateSelectionUp`/`Down` is used).

## Track

**Track:** full
**Rationale:** Adds public inputs, outputs, template slots, and `ControlValueAccessor` array value support to `@medra.dev/ui`.

## Capabilities

| Capability | Action | Requirements |
|---|---|---|
| form-selection-lists | modified | SEL-025, SEL-026, SEL-027 |

## Impact

- **Code:** `projects/medra/ui/src/lib/tree/*`, `projects/medra/ui/src/lib/tree-select/*`, `projects/site/src/app/pages/docs/components/tree-select.page.ts`, `demos/tree-select-*.demo.{ts,html}`, `content/docs/tree-select-*.txt`, `e2e/site/tree-select-docs.spec.ts`, `.changeset/tree-select-parity.md`.
- **Interfaces:** Public inputs/outputs on `TreeSelectComponent`, `TreeComponent`, and `TreeNode.leaf`.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
