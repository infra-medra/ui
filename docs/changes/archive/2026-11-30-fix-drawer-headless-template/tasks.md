# Tasks: fix-drawer-headless-template

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] Add an untagged regression test to `projects/medra/ui/src/lib/drawer/drawer.component.spec.ts`: an open drawer whose projected content holds an element named `#headless` renders that element as plain content inside the default body, keeping its header — verify: `npx jest projects/medra/ui/src/lib/drawer` tests fail (red)
  - evidence red 2026-11-30: `npx jest projects/medra/ui/src/lib/drawer` exit 1 — "> 336 |     const attachResult = overlayRef.attach(portal); | |                                     ^ | 337 |"

## Phase 2: Fix

- [x] T002 after T001 Read `TemplateRef` in the `#headless` query of `projects/medra/ui/src/lib/drawer/drawer.component.ts`, and add `.changeset/drawer-headless-template.md` (`patch`, `@medra.dev/ui`) — verify: `npx jest projects/medra/ui/src/lib/drawer` passes (green) and `npm run build:ui` succeeds
  - evidence green 2026-11-30: `npx jest projects/medra/ui/src/lib/drawer && npm run build:ui` exit 0
