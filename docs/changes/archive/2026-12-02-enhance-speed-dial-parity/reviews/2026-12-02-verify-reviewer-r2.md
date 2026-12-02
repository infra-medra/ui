# Review: enhance-speed-dial-parity — verify

**Stage:** verify
**Verdict:** pass
**Counts:** critical 0 · major 0 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-12-02

## Summary

Round 2 confirms that all four r1 findings (F-01 to F-04) are fixed, and it raises no new findings. medra flagged the locked-test edits in `speed-dial-menu.spec.ts` and `speed-dial-layout.spec.ts` as possible weakening; they are not. A diff against the r1 snapshots shows every assertion kept unchanged, and the only change is that the default steps now run on hosts that leave the relevant inputs unbound. The focused Jest folder passes (5 suites, 43 tests), and `medra suite` is green.

## Findings

None.

Status of the r1 findings:
- **F-01 (Article XI): fixed.** `speed-dial-menu.spec.ts` adds `DefaultsHostComponent`, which binds neither `ariaLabelledBy` nor `hideOnClickOutside`. BTN-009.S3's first part and BTN-009.S4's first part now run on it, and the `external-label` and `hideOnClickOutside=false` steps still run on `HostComponent`. `speed-dial-layout.spec.ts` adds `RotationDefaultsHostComponent`, which binds neither `rotateAnimation` nor `hideIcon`, for BTN-012.S6's default step; the `false` step uses `HostComponent` with `rotateAnimation` set before the first render. In the r1→r2 diff, every `expect` line from r1 is still there with the same matcher and expected value. Only the fixture variable changed (`fixture` → `defaults`), and `destroy()` calls were added. No assertion was removed or loosened. The new hashes match `test_hashes` T001/T003 in `.medra.yaml`, and the edits carry the user's authorization (T010 evidence line).
- **F-02 (`target="null"`): fixed.** `speed-dial.component.ts:148,169` now binds `[attr.target]="item.target ?? null"`. The new `speed-dial-review.spec.ts` (T009 red, T010 green) asserts that `url` and `routerLink` items without a `target` have no `target` attribute, and that a `url` item with `_blank` keeps it.
- **F-03 (browser placement): fixed.** The new `e2e/site/speed-dial-review.spec.ts` waits for animations to settle, then measures each action's centre against the main button. It checks:
  - **Linear:** each of the four directions has every action on the expected side, in order, within 1 px across the axis.
  - **Circle and semi circle:** six circle actions at radius 90 ± 2; semi-circle actions at that radius with `dy <= 1`.
  - **Quarter circle:** each diagonal at radius 100 ± 2 in its own quadrant.
  These match the r1 manual Chromium measurements. T010's evidence line records the run passing.
- **F-04 (capture listener): fixed.** `speed-dial.component.ts:313-318` passes `{ capture: true }` to `Renderer2.listen`, which matches the comment at line 305 and the amended plan.

Scope: the r2 changes are limited to the files the amended plan and tasks (T009, T010) name; there is no unapproved scope creep.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `BTN-009` | `speed-dial-menu.spec.ts` BTN-009.S1–S4 (T001 red, T005 green, edited under authorization in T010), with S3/S4 defaults now unbound; capture listener at `speed-dial.component.ts:313-318`; e2e Accessibility outside click (carried from r1) | met |
| `BTN-010` | `speed-dial-items.spec.ts` BTN-010.S1–S4 (unchanged, carried from r1); `[attr.target]` at `speed-dial.component.ts:148,169` with `speed-dial-review.spec.ts` (T009 red, T010 green) | met |
| `BTN-012` | `speed-dial-layout.spec.ts` BTN-012.S1–S6 (T003 red, T007/T010 green), with the S6 default step on `RotationDefaultsHostComponent`; placement locked by `e2e/site/speed-dial-review.spec.ts` (T010 green) | met |
| `BTN-015` | `e2e/site/speed-dial-docs.spec.ts` BTN-015.S1 (unchanged, T004 red, T008 green, carried from r1); layout depth added by `e2e/site/speed-dial-review.spec.ts` | met |
