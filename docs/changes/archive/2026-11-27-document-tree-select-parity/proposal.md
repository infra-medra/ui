# Proposal: document-tree-select-parity

## Why

TreeSelect documentation (`projects/site/src/app/pages/docs/components/tree-select.page.ts`) currently has only Basic, Filtering and clearing, and Loading state without `EXAMPLES` ("On this page"), while `TreeSelectComponent` already supports `Sizes`, `Disabled`, `Invalid`, `Float Label`, `Ifta Label`, `Template Driven`, `Reactive Forms`, `Signal Forms`, and `Accessibility`.

## What Changes

Add `EXAMPLES` ("On this page") with `example-*` IDs and 11 documented sections (`Basic`, `Filter & Clear`, `Loading`, `Sizes`, `Disabled`, `Invalid`, `Float Label`, `Ifta Label`, `Template Driven`, `Reactive Forms`, `Signal Forms`, `Accessibility`) to `tree-select.page.ts` with `.txt` prose, interactive demos, and Playwright E2E coverage (`e2e/site/tree-select-docs.spec.ts`).

## Scope

### In scope

- Update `projects/site/src/app/pages/docs/components/tree-select.page.ts` with `EXAMPLES` ("On this page") and all 12 already-supported sections (`Basic`, `Filter & Clear`, `Loading`, `Sizes`, `Disabled`, `Invalid`, `Float Label`, `Ifta Label`, `Template Driven`, `Reactive Forms`, `Signal Forms`, `Accessibility`).
- Add `.txt` prose files in `projects/site/src/content/docs/tree-select-*.txt` and demo components in `projects/site/src/app/pages/docs/components/demos/tree-select-*.demo.{ts,html}`.
- Add Playwright E2E spec `e2e/site/tree-select-docs.spec.ts`.

### Out of scope

- Missing library features deferred to Change 2 (`Filled` / `Fluid`, `Multiple` / `Checkbox` selection modes, `Template`, `Virtual Scroll`, `Lazy`).
- Library changes in `projects/medra/ui/`.

## Track

**Track:** fast
**Rationale:** Documentation-only change with zero library API changes.

## Capabilities

None. (Documentation-only change; `form-selection-lists` spec unchanged.)

## Impact

- **Code:** `projects/site/src/app/pages/docs/components/tree-select.page.ts`, `projects/site/src/app/pages/docs/components/demos/tree-select-*.demo.{ts,html}`, `projects/site/src/content/docs/tree-select-*.txt`, `e2e/site/tree-select-docs.spec.ts`
- **Interfaces:** None.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
