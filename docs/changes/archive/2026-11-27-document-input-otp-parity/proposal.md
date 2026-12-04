# Proposal: document-input-otp-parity

## Why

InputOtp documentation (`projects/site/src/app/pages/docs/components/input-otp.page.ts`) currently has only the intro and a single Basic demo without `EXAMPLES` ("On this page"), even though `InputOtpComponent` already supports every PrimeNG parity feature (`Controlled`, `Mask`, `Integer Only`, `Filled`, `Sizes`, `Disabled`, `Template`, `Sample`, `Template Driven`, `Reactive Forms`, `Signal Forms`, `Accessibility`).

## What Changes

Add `EXAMPLES` ("On this page") with `example-*` IDs and all 13 documented sections (`Basic`, `Controlled`, `Mask`, `Integer Only`, `Filled`, `Sizes`, `Disabled`, `Template`, `Sample`, `Template Driven`, `Reactive Forms`, `Signal Forms`, `Accessibility`) to `input-otp.page.ts` with `.txt` prose, interactive demos, and Playwright E2E coverage (`e2e/site/input-otp-docs.spec.ts`).

## Scope

### In scope

- Update `projects/site/src/app/pages/docs/components/input-otp.page.ts` with `EXAMPLES` ("On this page") and all 13 sections.
- Add `.txt` prose files in `projects/site/src/content/docs/input-otp-*.txt` and demo components in `projects/site/src/app/pages/docs/components/demos/input-otp-*.demo.{ts,html}`.
- Add Playwright E2E spec `e2e/site/input-otp-docs.spec.ts`.

### Out of scope

- Library changes in `projects/medra/ui/` (all PrimeNG features are already implemented in `InputOtpComponent`).
- PrimeNG `Customization` (PassThrough / Styled-Unstyled does not apply).

## Track

**Track:** fast
**Rationale:** Documentation-only change with zero library API changes.

## Capabilities

None. (Documentation-only change; `form-text-inputs` spec unchanged.)

## Impact

- **Code:** `projects/site/src/app/pages/docs/components/input-otp.page.ts`, `projects/site/src/app/pages/docs/components/demos/input-otp-*.demo.{ts,html}`, `projects/site/src/content/docs/input-otp-*.txt`, `e2e/site/input-otp-docs.spec.ts`
- **Interfaces:** None.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
