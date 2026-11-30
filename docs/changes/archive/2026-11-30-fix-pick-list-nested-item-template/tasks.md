# Tasks: fix-pick-list-nested-item-template

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] Add untagged regression tests to `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts`: an unnamed item template nested in a `<div>` renders the options of both lists; a `#sourceHeader` and a `#targetHeader` holding an `*ngIf` and placed before an unnamed item template nested in a `<div>` render in their headers while both lists render the options through the unnamed template; `#item` still takes precedence over an unnamed template projected before it — verify: `npx jest projects/medra/ui/src/lib/pick-list` tests fail (red)
  - evidence red 2026-11-30: `npx jest projects/medra/ui/src/lib/pick-list` exit 1 — "Array [ | -   'Apple', | -   'Banana',"

## Phase 2: Fix

- [x] T002 after T001 Query projected templates with `{ descendants: true }` and skip templates anchored inside the host element in `projects/medra/ui/src/lib/pick-list/pick-list.component.ts`, and add `.changeset/pick-list-nested-item-template.md` (`patch`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/pick-list` passes (green) and `npm run build:ui` succeeds
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/pick-list && npm run build:ui` exit 0
