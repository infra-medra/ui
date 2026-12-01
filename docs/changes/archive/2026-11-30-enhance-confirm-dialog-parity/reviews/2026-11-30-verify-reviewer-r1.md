# Review: enhance-confirm-dialog-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 3
**Reviewer:** reviewer agent
**Date:** 2026-11-30

## Summary

All four touched requirements (DLD-008, OVL-010, OVL-011, OVL-029) are implemented as the deltas and plan describe. Every scenario has a test that asserts its Given and Then clauses, the TDD evidence is complete (T001, T002 and T007 red, the rest green), no baseline test was weakened, and the suite, site build and E2E are green. The three findings are all minor. The most important one is the class TSDoc in `confirm-dialog-content.component.ts`, which still says the trap's DOM-order focus agrees with the reject button. That is the exact assumption that D-04 showed to be false.

## Findings

### F-01 [minor] Stale TSDoc contradicts the D-04 focus fix

**Where:** `projects/medra/ui/src/lib/confirm-dialog/confirm-dialog-content.component.ts:18-30` · OVL-011, T008
**Problem:** The class doc still says that the focus trap "focuses the first tabbable element inside the trap zone once the view is stable — the reject button being first in DOM order makes that trap behavior agree with this deliberate `focus()` call rather than fight it". Plan D-04 and the new `initialFocus` member doc (lines 106-111 of the same file) say the opposite. The first tabbable element is the header close button, and agreement now comes from `cdkFocusInitial`. The two comments in one file contradict each other, and a maintainer who trusts the older one could drop the attribute as redundant.
**Fix:** Rewrite that paragraph so it says the trap's initial focus honors the `cdkFocusInitial` marker set on the `defaultFocus` target, or delete it and keep the `initialFocus` member doc as the single explanation.

### F-02 [minor] Headless demo opens an alert dialog with no accessible name

**Where:** `projects/site/src/app/pages/docs/components/demos/confirm-dialog-headless.demo.ts:23-28`; `projects/site/src/content/docs/confirm-dialog-headless.txt:1` · OVL-010, OVL-029
**Problem:** `confirm()` now always sets `role="alertdialog"`. A headless body gets no `aria-describedby`, and this demo passes no `header`, so the shell has no `aria-labelledby` either. The result is an `alertdialog` with neither a name nor a description, and WAI-ARIA requires a name for that role. The page's own prose says "the dialog is named by its header only", but the demo shows the case with no header. The plan's Accessibility section (Article VI) makes the confirm dialog "named by its header", and the E2E Headless step does not check the name.
**Fix:** Pass a `header` (for example 'Rate MedraUi') in the headless demo, or have the headless prose tell consumers to set `header` so the alert dialog has a name. Optionally, have the E2E Headless step use `getByRole('alertdialog', { name: ... })`.

### F-03 [minor] Only `#message` is tested for the ng-template-only rule

**Where:** `projects/medra/ui/src/lib/confirm-dialog/confirm-dialog-parity.spec.ts:17-19, 278-285` · OVL-011
**Problem:** OVL-011 says the host "SHALL use only `ng-template` elements named `#content`, `#message` or `#headless`". The untagged test "ignores an element named #message on the host" covers only `#message`. `#content` and `#headless` get the same `{ read: TemplateRef }` change (`confirm-dialog.component.ts`), but no test exercises it. Without a test, a regression on either query would go unnoticed, and a non-template `#headless` would wipe out the whole body.
**Fix:** Add a case to a new spec file, since the T001 file is locked. The case uses a host whose `#content` and `#headless` are plain elements, and asserts that the plain message, icon and buttons still render.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `DLD-008` | `dialog-role.spec.ts:35,43` (DLD-008.S1, S2); `dialog-shell.component.ts` host bindings; T003 green | met |
| `OVL-010` | `confirm-dialog-parity.spec.ts:120,136,146,168,179` (OVL-010.S1–S5) plus untagged modal, breakpoints, messageTemplate, headless and distinct-id cases; T004 green | met |
| `OVL-011` | `confirm-dialog-parity.spec.ts:239,246,256` (OVL-011.S1–S3); `confirm-dialog-focus.spec.ts` (trap initial focus, T007 red, T008 green); E2E Accessibility step asserts focus on the reject button in a browser; T005 green | met |
| `OVL-029` | `e2e/site/confirm-dialog-docs.spec.ts:22` (OVL-029.S1) covers all eight sections, the prose, demo and code-block counts, and each section's behavior; T002 red, T006 green (`npm run build:site` and E2E) | met |
