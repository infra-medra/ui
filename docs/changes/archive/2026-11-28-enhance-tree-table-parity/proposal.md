# Proposal: enhance-tree-table-parity

## Why

Change 1 (`document-tree-table-parity`) documented the 13 already-supported PrimeNG sections for `TreeTable`, leaving seven PrimeNG parity features unimplemented: `Size`, `Grid Lines`, `Checkbox` selection, `Filter`, `Loading` / `Overlay`, `Lazy Load` (`leaf` + `nodeExpand`/`nodeCollapse`), and `Context Menu` (`nodeContextMenu`).

## What Changes

Extend `TreeTableComponent` and `TreeTableNode<T>` (plus `.changeset/tree-table-parity.md`, delta specs `DAT-067`–`DAT-069`, unit tests, docs, and E2E):

1. **`Size` & `Grid Lines`:** Add `size: 'sm' | 'default' | 'lg'` (default `'default'`) and `showGridlines: boolean` (default `false`) to `TreeTableComponent`.
2. **`Checkbox` selection:** Extend `selectionMode` to `'single' | 'multiple' | 'checkbox' | null` (with `propagateSelectionUp` / `propagateSelectionDown` defaulting to `true`) and render checkbox indicators with `aria-checked`.
3. **`Filter`:** Add `filterable` and `filterPlaceholder` inputs to render a search box that filters nodes across column fields while preserving ancestor paths.
4. **`Loading` / `Overlay`:** Add `loading` and `loadingLabel` inputs rendering `data-slot="loading-mask"` (`role="status"`, `aria-busy="true"`, `inert="true"`).
5. **`Lazy Load` & `Context Menu`:** Add `leaf?: boolean` on `TreeTableNode<T>` and `nodeExpand`, `nodeCollapse`, and `nodeContextMenu` outputs on `TreeTableComponent`.

## Scope

### In scope

- `projects/medra/ui/src/lib/tree-table/tree-table.types.ts`, `tree-table.component.ts`, `tree-table.component.spec.ts`, `.changeset/tree-table-parity.md`.
- Docs & E2E: `projects/site/src/app/pages/docs/components/tree-table.page.ts`, new demos + `.txt` files for `Size`, `Grid Lines`, `Checkbox`, `Filter`, `Loading`, `Lazy`, `Context Menu`, and `e2e/site/tree-table-docs.spec.ts`.

### Out of scope

- Multi-row inline editing (`row` edit mode), column reorder, and column toggle.

## Track

**Track:** full
**Rationale:** Adds public inputs, outputs, and `TreeTableNode.leaf` to `@medra.dev/ui`.

## Capabilities

| Capability | Action | Requirements |
|---|---|---|
| data-display | modified | DAT-067, DAT-068, DAT-069 |

## Impact

- **Code:** `projects/medra/ui/src/lib/tree-table/*`, `projects/site/src/app/pages/docs/components/tree-table.page.ts`, `demos/tree-table-*.demo.{ts,html}`, `content/docs/tree-table-*.txt`, `e2e/site/tree-table-docs.spec.ts`, `.changeset/tree-table-parity.md`.
- **Interfaces:** Public inputs/outputs on `TreeTableComponent` and `TreeTableNode.leaf`.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
