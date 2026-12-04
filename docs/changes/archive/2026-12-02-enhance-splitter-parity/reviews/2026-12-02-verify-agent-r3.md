# Review: enhance-splitter-parity — verify

**Stage:** verify
**Verdict:** pass
**Counts:** critical 0 · major 0 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-12-02

## Summary

T011 fixes r2 F-01, and no code or test changed. The changeset now documents the panel `id` input and says `resizeMove` emits only when the sizes change. The `applyDelta` TSDoc now matches the clamping and change-detection behavior shipped in T010. The suite is green (`.medra.yaml` suite at 19:52:57Z, exit 0), every locked test file still matches its lock hash, and no requirement is left partially covered or unverified.

## Round 2 findings — verification

| r2 | Change | Evidence | Result |
|---|---|---|---|
| F-01 | `.changeset/splitter-parity.md:5` now has "Each panel now has an `id` (a new `id` input, generated when unset)…" and "`resizeMove` … emits the sizes whenever a drag move or key step changes them". `splitter.component.ts:244-249` TSDoc: a move never takes a panel past its `minSize`/`maxSize`, a panel already outside its limits is left there, and sizes are set and emitted only when they differ | Both statements match the code at `:255-269`: the 0-capped bounds and the element-by-element comparison with `resolvedSizes()`. The diff stat against `9aa8ce6` changed from `+413/-128` to `+419/-129`, exactly the 1-line TSDoc becoming a 6-line block. The `.changeset` is untracked, so it is not in the stat | fixed |

**Regression check:**
- **Locked test files:** the SHA-256 hashes of `splitter-layout`, `splitter-keyboard`, `splitter-events`, `splitter-review` and `e2e/site/splitter-docs.spec.ts` are unchanged from their lock hashes (T001–T004, T009/T010).
- **Other test files:** `splitter-panel.component.spec.ts` is not modified against the base. `splitter.component.spec.ts` still differs from the base only by the two flipped `aria-orientation` expectations plus the `it` title.
- **Suite failure:** the first `medra suite` failure was in `virtual-scroller.component.spec.ts` (DAT-092.S1, a timing test). No virtual-scroller file is in this change's diff or working tree. The re-run is recorded green, so it does not bear on this change.
- **Site E2E:** the single failure, `listbox-template-examples` SITE-026.S3, is outside this change and passed on `--last-failed`. `e2e/site/splitter-docs.spec.ts` passed in the T010 green run.

## Findings

None.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `CNT-010` | `medra coverage`: S1–S5 at `splitter-layout.spec.ts:95-147`, which matches its T001 lock hash. T001 red, T006/T010 green, suite green at 19:52:57Z | met |
| `CNT-011` | `medra coverage`: S1–S6 at `splitter-keyboard.spec.ts:108-174`, which matches its T002 lock hash. The panel `id` input and the `step` fallback are pinned by T009. T002 red, T005/T010 green | met |
| `CNT-012` | `medra coverage`: S1–S5 at `splitter-events.spec.ts:104-154`, which matches its T003 lock hash. "Emits only when the sizes change" is pinned by T009, and the changeset and TSDoc now state it (T011). T003/T009 red, T007/T010/T011 green | met |
| `CNT-106` | `medra coverage`: `e2e/site/splitter-docs.spec.ts:34`, which matches its lock hash after the authorized T010 edit. T004 red, T008/T010 green | met |
