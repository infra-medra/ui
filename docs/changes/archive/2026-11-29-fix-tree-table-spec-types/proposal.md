# Proposal: fix-tree-table-spec-types

## Why

Type-checking the library's specs (`npx tsc -p projects/medra/ui/tsconfig.spec.json --noEmit`) fails with six errors in `tree-table.component.spec.ts`, so the spec type-check cannot be used as a signal and real type errors in new tests go unnoticed. The DAT-067, DAT-068 and DAT-069 tests feed the `Employee`-typed test host with `{ name, size: number }` rows that lack `role` and use a numeric `size`; ts-jest runs them anyway, so the errors are silent.

## What Changes

- The three TreeTable parity tests build rows that match the host's `Employee` shape, with the same names, structure and assertions.

## Scope

### In scope

- `projects/medra/ui/src/lib/tree-table/tree-table.component.spec.ts`: type the DAT-067, DAT-068 and DAT-069 test data as `Employee` (add `role`, string `size`) and type the component reference as `TreeTableComponent<Employee>`.

### Out of scope

- Adding the spec type-check to `npm test` or CI — a policy change worth its own decision.
- Any TreeTable library change — the component behaves correctly; only test data is mistyped.

## Track

**Track:** fast
**Rationale:** Test-only type fix; no library code, public API or requirement changes.
**Security:** not-relevant
**Security rationale:** Test data typing only; no input, data, secret, permission or dependency change.

## Capabilities

None.

## Impact

- **Code:** `projects/medra/ui/src/lib/tree-table/tree-table.component.spec.ts`.
- **Interfaces:** None.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
