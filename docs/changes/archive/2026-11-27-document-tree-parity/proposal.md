# Proposal: document-tree-parity

## Why

Tree documentation (`projects/site/src/app/pages/docs/components/tree.page.ts`) currently has only Basic, Filtering and virtual scroll, and Per-node/per-type templates without `EXAMPLES` ("On this page"), while `TreeComponent` already supports `Controlled`, `Single`, `Multiple`, `Checkbox`, `Template`, `Filter`, `Virtual Scroll`, `Lazy` (`leaf: false` + `nodeExpand`), `DragDrop`, `Events`, and `Accessibility`.

## What Changes

Add `EXAMPLES` ("On this page") with `example-*` IDs and all 12 already-supported sections (`Basic`, `Controlled`, `Single`, `Multiple`, `Checkbox`, `Template`, `Filter`, `Virtual Scroll`, `Lazy`, `DragDrop`, `Events`, `Accessibility`) to `tree.page.ts` with `.txt` prose, interactive demos, and Playwright E2E coverage (`e2e/site/tree-docs.spec.ts`), and update `NO_EXAMPLES_URL` in `e2e/site/component-toc.spec.ts` to `/docs/components/tree-table`.

## Scope

### In scope

- Update `projects/site/src/app/pages/docs/components/tree.page.ts` with `EXAMPLES` ("On this page") and all 12 already-supported sections.
- Add `.txt` prose files in `projects/site/src/content/docs/tree-*.txt` and demo components in `projects/site/src/app/pages/docs/components/demos/tree-*.demo.{ts,html}`.
- Add Playwright E2E spec `e2e/site/tree-docs.spec.ts` and update `NO_EXAMPLES_URL` in `e2e/site/component-toc.spec.ts` to `/docs/components/tree-table`.

### Out of scope

- Missing library features deferred to Change 2 (`Toggle Indicator`, `Loading`/`Overlay`/`Skeleton`, `Empty` template, `Context Menu`, `nodeCollapse`/`nodeSelect`/`nodeUnselect`).
- Library changes in `projects/medra/ui/`.

## Track

**Track:** fast
**Rationale:** Documentation-only change with zero library API changes.

## Capabilities

None. (Documentation-only change; `TreeComponent` API unchanged.)

## Impact

- **Code:** `projects/site/src/app/pages/docs/components/tree.page.ts`, `projects/site/src/app/pages/docs/components/demos/tree-*.demo.{ts,html}`, `projects/site/src/content/docs/tree-*.txt`, `e2e/site/tree-docs.spec.ts`, `e2e/site/component-toc.spec.ts`
- **Interfaces:** None.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
