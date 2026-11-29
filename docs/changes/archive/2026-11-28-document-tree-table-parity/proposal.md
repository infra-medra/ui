# Proposal: document-tree-table-parity

## Why

TreeTable documentation (`projects/site/src/app/pages/docs/components/tree-table.page.ts`) currently has only Basic, Resizable columns and virtual scroll, and Inline editing and frozen columns without `EXAMPLES` ("On this page"), while `TreeTableComponent` already supports `Dynamic Columns`, `Template`, `Controlled`, `Paginator`, `Sort` (`single`/`multiple`/presort), `Selection` (`single`/`multiple`/`nodeSelect`/`nodeUnselect`), `Column Resize`, `Virtual Scroll`, `Cell Edit`, `Frozen Columns`, `Empty State`, and `Accessibility`.

## What Changes

Add `EXAMPLES` ("On this page") with `example-*` IDs and all 13 already-supported sections (`Basic`, `Dynamic Columns`, `Template`, `Controlled`, `Paginator`, `Sort`, `Selection`, `Column Resize`, `Virtual Scroll`, `Cell Edit`, `Frozen Columns`, `Empty State`, `Accessibility`) to `tree-table.page.ts` with `.txt` prose, interactive demos, and Playwright E2E coverage (`e2e/site/tree-table-docs.spec.ts`), and update `NO_EXAMPLES_URL` in `e2e/site/component-toc.spec.ts` to `/docs/components/galleria`.

## Scope

### In scope

- Update `projects/site/src/app/pages/docs/components/tree-table.page.ts` with `EXAMPLES` ("On this page") and all 13 already-supported sections.
- Add `.txt` prose files in `projects/site/src/content/docs/tree-table-*.txt` and demo components in `projects/site/src/app/pages/docs/components/demos/tree-table-*.demo.{ts,html}`.
- Add Playwright E2E spec `e2e/site/tree-table-docs.spec.ts` and update `NO_EXAMPLES_URL` in `e2e/site/component-toc.spec.ts` to `/docs/components/galleria`.

### Out of scope

- Missing library features deferred to Change 2 (`Size`, `Grid Lines`, `Checkbox` selection, `Filter`, `Loading`/`Overlay`, `Lazy Load`, `Context Menu`).
- Library changes in `projects/medra/ui/`.

## Track

**Track:** fast
**Rationale:** Documentation-only change with zero library API changes.

## Capabilities

None. (Documentation-only change; `TreeTableComponent` API unchanged.)

## Impact

- **Code:** `projects/site/src/app/pages/docs/components/tree-table.page.ts`, `projects/site/src/app/pages/docs/components/demos/tree-table-*.demo.{ts,html}`, `projects/site/src/content/docs/tree-table-*.txt`, `e2e/site/tree-table-docs.spec.ts`, `e2e/site/component-toc.spec.ts`
- **Interfaces:** None.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
