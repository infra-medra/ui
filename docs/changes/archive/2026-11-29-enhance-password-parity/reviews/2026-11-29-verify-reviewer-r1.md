# Review: enhance-password-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-11-29

## Summary

The implementation of `TXT-020` (`value = model('')` with `ControlValueAccessor` synchronization) and `TXT-021` (`#header` and `#footer` `TemplateRef` projection in `PasswordFeedbackPanelComponent`) satisfies the delta spec, constitution, and approved scope, with green Jest and Playwright E2E evidence. One minor test-completeness gap remains in `[TXT-020.S1]`, which does not exercise the clear action or a post-initialization programmatic update.

## Findings

### F-01 [minor] `[TXT-020.S1]` does not assert clearing or post-init programmatic updates

**Where:** `projects/medra/ui/src/lib/password/password.component.spec.ts:257-289` · TXT-020.S1 / Constitution Article XI
**Problem:** Scenario `TXT-020.S1` specifies "When the user types a password or clears it / Then the bound `value` model updates immediately and programmatic updates reflect in the native `<input>`". Although `<med-password [(value)]="twoWay" [showClear]="true" />` is rendered, the test only dispatches an `input` event for typing and checks the initial bound values (`'init'` and `'sig-init'`), without clicking the clear button or calling `twoWay.set(...)` / `model.set(...)` after initialization.
**Fix:** In `it('[TXT-020.S1] ...')`, click the clear button and assert `twoWay()` resets to `''`, and call `twoWay.set('prog')` (and `model.set({ secret: 'sig-prog' })`) followed by `fixture.detectChanges()` to assert the native `<input>` elements update accordingly.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `TXT-020` | `projects/medra/ui/src/lib/password/password.component.ts:112,145-150,188-197,203-205`; `projects/medra/ui/src/lib/password/password.component.spec.ts:257-289`; `e2e/site/password-docs.spec.ts:234-244`; tasks `T001`, `T003` (`red`/`green`) | met |
| `TXT-021` | `projects/medra/ui/src/lib/password/password.component.ts:113-114,169-170`; `projects/medra/ui/src/lib/password/password-feedback-panel.component.ts:18-33,47-48`; `projects/medra/ui/src/lib/password/password.component.spec.ts:291-318`; `e2e/site/password-docs.spec.ts:213-218`; tasks `T001`, `T003` (`red`/`green`) | met |
