# Review: enhance-file-upload-parity — verify

**Stage:** verify
**Verdict:** fail
**Counts:** critical 1 · major 0 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-11-29

## Summary

`FileUploadComponent` exposes `value = model<File[]>([])` synchronized with `ControlValueAccessor`, and the 11 PrimeNG parity documentation sections, demos, changeset, and Playwright E2E spec are in place with a green suite. However, the unit test `[UTL-015.S1]` does not assert file removal, programmatic `value` updates after initialization, or pending file list DOM synchronization after selection, which violates Constitution Article XI.

## Findings

### F-01 [critical] `[UTL-015.S1]` test omits file removal, programmatic updates, and post-selection DOM assertions

**Where:** `projects/medra/ui/src/lib/file-upload/file-upload.component.spec.ts:449-482` · `UTL-015.S1` / Constitution Article XI
**Problem:** Scenario `UTL-015.S1` requires that when files are selected or removed, or `value` is updated programmatically, the pending file list and bound `value` model stay synchronized. The test at `file-upload.component.spec.ts:449-482` only verifies initial `[(value)]` rendering (`initial.txt`) and model updates on file selection (`added.txt` and `signal.pdf`); it never exercises file removal, never updates `twoWay` or the Signal Forms model programmatically after initialization, and never asserts `fileNames(fixture)` after file selection on either host binding. Under Constitution Article XI, every test tagged with a scenario ID must assert each Given and Then clause of that scenario.
**Fix:** Extend `[UTL-015.S1]` in `projects/medra/ui/src/lib/file-upload/file-upload.component.spec.ts` to: (1) assert the rendered pending file list DOM after selecting files on both `[(value)]` and `[formField]` hosts; (2) trigger file removal (e.g., clicking the remove button) and assert both the DOM list and bound `twoWay()` / `currentFiles()` signals update; and (3) programmatically update `twoWay.set(...)` and the Signal Forms `model.set(...)` after initialization and assert the rendered pending file list updates accordingly.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `UTL-015` | `projects/medra/ui/src/lib/file-upload/file-upload.component.ts:199-200`, `projects/medra/ui/src/lib/file-upload/file-upload.component.spec.ts:449-482`, `T001` (`red`), `T003` (`green`) — missing removal, programmatic update, and post-selection DOM assertions in `[UTL-015.S1]` | partial |
