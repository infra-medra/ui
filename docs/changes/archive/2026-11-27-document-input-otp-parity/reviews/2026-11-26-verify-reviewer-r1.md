# Review: document-input-otp-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-11-26

## Summary

The fast-track documentation change `document-input-otp-parity` implements all 13 PrimeNG parity sections, "On this page" `EXAMPLES` navigation, `.txt` prose fragments, live demos, and Playwright E2E coverage in `e2e/site/input-otp-docs.spec.ts` without modifying `@medra.dev/ui` or violating the constitution. Both the Jest suite (`Suite: green`) and the focused Playwright site test (`npx playwright test --reporter=list --project=site e2e/site/input-otp-docs.spec.ts`, 1 passed, zero page/console/hydration errors) pass. One minor gap remains: the Playwright test verifies presence and count for the `Template`, `Sample`, and `Sizes` demos rather than exercising `InputOtpSampleDemo` actions (`Submit Code`/`Resend Code`), `#input` template `events.input` forwarding, non-digit rejection in `Integer Only`, or `digitLabel` in `Accessibility`.

## Findings

### F-01 [minor] E2E test does not exercise Sample actions, custom `#input` template events, non-digit rejection, or `digitLabel`

**Where:** `e2e/site/input-otp-docs.spec.ts:57-91` · `T001`
**Problem:** The new site demo components (`InputOtpSampleDemo.submit()` / `resend()` and `InputOtpTemplateDemo`'s `(input)="events.input($event)"` template bindings) are not covered by Jest unit tests, and `e2e/site/input-otp-docs.spec.ts` only checks input count (`toHaveCount(4)` at line 73) and button visibility (`toBeVisible()` at line 76) rather than interacting with them. Similarly, `Integer Only` only fills `'7'` (lines 57–59) without testing non-digit rejection, and `Accessibility` checks `aria-label` on `[role="group"]` (lines 90–91) without asserting `digitLabel="Code digit"` on the slot inputs.
**Fix:** In `e2e/site/input-otp-docs.spec.ts`, type into the first custom-template input and assert its value updates, click `Submit Code` and `Resend Code` in `app-input-otp-sample-demo` and assert the status messages, fill a letter into the first `integerOnly` input and assert it remains empty, and assert `aria-label="Code digit 1"` on the first input in `app-input-otp-accessibility-demo`.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| None (fast track; `Capabilities: None`) | All `proposal.md` deliverables and `T001`–`T002` verified: `projects/site/src/app/pages/docs/components/input-otp.page.ts` (`EXAMPLES` + 13 sections), 13 `projects/site/src/content/docs/input-otp-*.txt` files, 12 new `input-otp-*.demo.{ts,html}` pairs, Jest `Suite: green`, and `npx playwright test --reporter=list --project=site e2e/site/input-otp-docs.spec.ts` (`1 passed`, exit 0) | met |
