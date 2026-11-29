# Review: document-float-label-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-11-29

## Summary

The fast-track documentation parity update for `/docs/components/float-label` implements all four `EXAMPLES` sections (`Basic`, `Variants`, `Invalid`, `Accessibility`), their `.txt` prose files, interactive demos, and the Playwright E2E spec with valid TDD `red`/`green` evidence and a green suite. One minor finding remains: `e2e/site/float-label-docs.spec.ts` verifies element visibility and attributes but does not exercise interactive input focus as listed in `proposal.md`.

## Findings

### F-01 [minor] E2E spec does not exercise interactive input focus

**Where:** `e2e/site/float-label-docs.spec.ts:89-93` · Proposal In Scope #2 / T001
**Problem:** `proposal.md` In Scope #2 specifies that `e2e/site/float-label-docs.spec.ts` covers "interactive input focus", and `T001` references "interactive controls". The test currently checks `toBeVisible()`, `toHaveCount(3)`, and `toHaveAttribute('aria-invalid', 'true')`, without focusing or typing into any input.
**Fix:** Focus an input (for example `page.locator('app-float-label-basic-demo input')`) with `.focus()` / `.fill('test@example.com')` and assert focus (`toBeFocused()`) and input value (`toHaveValue('test@example.com')`) in `e2e/site/float-label-docs.spec.ts`.

## Coverage

None (fast-track change; no delta spec requirements).
