# Tasks: fix-tree-table-spec-types

## Phase 1: Spec typing

- [x] T001 Type the DAT-067, DAT-068 and DAT-069 test data and component reference as `Employee` in `projects/medra/ui/src/lib/tree-table/tree-table.component.spec.ts`, keeping every assertion unchanged — verify: `npx tsc -p projects/medra/ui/tsconfig.spec.json --noEmit` exits 0 and `npx jest projects/medra/ui/src/lib/tree-table` passes
  - evidence green 2026-11-29: `npx tsc -p projects/medra/ui/tsconfig.spec.json --noEmit && npx jest projects/medra/ui/src/lib/tree-table` exit 0
