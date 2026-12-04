# Proposal: enhance-tree-parity

## Why

Change 1 (`document-tree-parity`) documented the 12 already-supported PrimeNG sections for `Tree`, leaving four PrimeNG parity feature groups unimplemented: custom `Toggle Indicator` (`#togglericon`), `Loading` / `Overlay` (`loading`, `loadingMode: 'mask' | 'icon'`, `TreeNode.loading`), `Empty` state (`#empty` / `emptyMessage`), and `nodeCollapse` / `nodeSelect` / `nodeUnselect` / `nodeContextMenu` events (for `Events` & `Context Menu` docs).

## What Changes

Extend `TreeComponent`, `TreeNodeComponent`, `TreeHost`, and `TreeNode` (plus `.changeset`, delta specs, unit tests, docs, and E2E):

1. **`Toggle Indicator` (`#togglericon`):** Add `togglerIconTemplate = contentChild<TemplateRef<{ $implicit: boolean }>>('togglericon')` on `TreeComponent`, rendering it in both recursive `TreeNodeComponent` and `virtualScroll` rows.
2. **`Loading` & `Overlay` (`loading`, `loadingMode`, `TreeNode.loading`):** Add `loading`, `loadingMode: 'mask' | 'icon'` (default `'mask'`) on `TreeComponent` and optional `loading?: boolean` on `TreeNode`. When `loading()` is true in `'mask'` mode, render a spinner overlay mask (`data-slot="loading-mask"`); when `node.loading` is true (or `loading()` in `'icon'` mode), render a spinner icon in place of the expand toggle.
3. **`Empty` (`#empty` & `emptyMessage`):** Add `emptyMessage = input('No records found')` and `emptyTemplate = contentChild<TemplateRef<void>>('empty')` rendered when no visible nodes exist.
4. **Events (`nodeCollapse`, `nodeSelect`, `nodeUnselect`, `nodeContextMenu`):** Emit `nodeCollapse` on collapse, `nodeSelect`/`nodeUnselect` on selection changes, and `nodeContextMenu` on row `(contextmenu)` for `Context Menu` integration.

## Scope

### In scope

- `projects/medra/ui/src/lib/tree/tree.types.ts`, `tree.tokens.ts`, `tree.component.ts`, `tree-node.component.ts`, `tree.component.spec.ts`.
- `.changeset/tree-parity.md` (`minor` bump on `@medra.dev/ui`).
- Docs & E2E: `projects/site/src/app/pages/docs/components/tree.page.ts`, new demos + `.txt` files for `Toggle Indicator`, `Loading`, `Empty`, `Context Menu`, and `e2e/site/tree-docs.spec.ts`.

### Out of scope

- Dedicated `Skeleton` loading mode (consumers can compose `SkeletonComponent` or `#empty` / `loading`).

## Track

**Track:** full
**Rationale:** Adds public inputs, outputs, template slots, and `TreeNode.loading` to `@medra.dev/ui`.

## Capabilities

| Capability | Action | Requirements |
|---|---|---|
| data-display | modified | DAT-064, DAT-065, DAT-066 |

## Impact

- **Code:** `projects/medra/ui/src/lib/tree/*`, `projects/site/src/app/pages/docs/components/tree.page.ts`, `demos/tree-*.demo.{ts,html}`, `content/docs/tree-*.txt`, `e2e/site/tree-docs.spec.ts`, `.changeset/tree-parity.md`.
- **Interfaces:** Public inputs/outputs/templates on `TreeComponent` and `TreeNode.loading`.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
