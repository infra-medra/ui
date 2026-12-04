# Review: enhance-confirm-popup-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-12-01

## Summary

Round 2 fixes F-01, F-03 and F-04 from r1, through plan D-05 and task T007. The fixes add no new problems, and the new test file adds coverage without weakening anything. The only open item is F-02, carried from r1. T005's recorded evidence still covers only the Jest half of its verify line, though the build passes and the gap will be noted at the verify gate. Both requirements remain `met`.

## Findings

### F-01 [minor] T005 evidence omits the `npm run build:ui` half of its verify line (carried from r1 F-02)

**Where:** `docs/changes/enhance-confirm-popup-parity/tasks.md` T005 evidence line · T005
**Problem:** The evidence line is unchanged since r1. It records only `npx jest projects/medra/ui/src/lib/confirm-popup exit 0`, while the verify line also requires `npm run build:ui`. In r1 the reviewer ran `npm run build:ui` on the working tree and it exited 0. T007 has since been checkpointed with its full verify line, which includes `npm run build:site`. The coordinator says the T005 build result will be noted at the verify gate, so this is an audit-trail gap only.
**Fix:** At the verify gate (or in the PR description), record that `npm run build:ui` passed for T005. Do not hand-edit `tasks.md`.

## Resolved since r1

- **r1 F-01 (major), resolved.** `confirm-popup.service.ts` now keeps one popup per trigger in `openByTrigger` (a `WeakMap`). Before a new popup opens on a trigger, `closeOpenPopup(origin)` runs. It deletes the map entry, restores the trigger's attributes and then closes the old handle. The old handle's `complete` callback finds that it is no longer the current entry and skips its own restore. The new `markTriggerExpanded` call then saves the already-restored values. Because popups on one trigger can no longer overlap, the out-of-order restore described in r1 can no longer happen. `OverlayService.close()` disposes synchronously when there is no `beforeClose`, so restoring focus to the trigger finishes before the new overlay captures `previouslyFocused`. The new `confirm-popup-trigger.spec.ts` checks the following:
  - the first popup resolves `undefined`;
  - exactly one popup, the second, is left open;
  - `aria-expanded="true"` and `aria-controls` point at the second popup's id;
  - after the second popup closes, both attributes are removed.

  The test matches plan D-05 and T007.
- **r1 F-03 (minor), resolved.** The inner `aria-labelledby`/`id` is gone from `confirm-popup-headless.demo.html`. `confirm-popup-headless.txt` now says that a headless popup is not described automatically and advises a visible title and question. It no longer recommends an `aria-labelledby` pattern that has no effect.
- **r1 F-04 (minor), resolved.** `git status` now shows `M  projects/site/src/content/docs/confirm-popup-headless.txt`, a staged modification. The earlier staged deletion plus untracked copy is gone.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `OVL-012` | Carried from r1: S1–S5, S7, S8 in `projects/medra/ui/src/lib/confirm-popup/confirm-popup-parity.spec.ts:88–177`; S6 in `projects/medra/ui/src/lib/confirm-popup/confirm-popup-focus.spec.ts:68`; T001 red, T003–T005 green. New in r2: the trigger-state clause on one trigger is covered by `projects/medra/ui/src/lib/confirm-popup/confirm-popup-trigger.spec.ts`; T007 green (`npx jest … && npm run build:site && npx playwright test … exit 0`). The CLI reports coverage 9/9 and no weakened test files. | met |
| `OVL-030` | Carried from r1: `e2e/site/confirm-popup-docs.spec.ts:16` (OVL-030.S1), T002 red, T006 green. Re-run in T007 after the Headless demo and prose changes (E2E exit 0). | met |
