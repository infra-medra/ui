# Review: enhance-skeleton-parity — verify

**Stage:** verify
**Verdict:** pass
**Counts:** critical 0 · major 0 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-12-01

## Summary

Round 2 resolves both r1 findings. I inspected only the file changed since r1, `e2e/site/skeleton-layouts.spec.ts`, plus the open findings. Everything else is carried from r1.

**F-01 (fixed):** the new test is tagged `@scenario FBK-020.S1`. It asserts the "under reduced motion no shimmer is shown" clause:
- It calls `emulateMedia({ reducedMotion: 'reduce' })`.
- It checks that every `med-skeleton` on the page has `::after` `display: none`, with a non-empty guard.

That check is sound because no Skeleton demo uses `animation="none"`.

**F-02 (fixed):** Grid and Card are now checked by layout, not by count:
- The Grid root is asserted to have `display: grid`, with tiles at 3 distinct x positions.
- The Card root (`border` class) is asserted to have a non-zero, non-`none` top border.

No test file was edited (CLI pre-check: 1 new, none weakened; `git diff` shows no tracked spec changes). T005 has green evidence. The plan's test table and Test Strategy list the new spec. The suite is green.

## Findings

None.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `FBK-015` | Carried from r1: `skeleton-parity.spec.ts:29`, `:39`, `:46`, and E2E `skeleton-docs.spec.ts:84`. Red T001, then green T003. Site CSS compile confirms the `prefers-reduced-motion` rule | met |
| `FBK-020` | `skeleton-docs.spec.ts:17` (carried from r1). `skeleton-layouts.spec.ts:6` adds the reduced-motion, Grid layout and Card frame clauses. Green T004 and green T005 (`npx playwright test --reporter=list --project=site e2e/site/skeleton-layouts.spec.ts` exit 0) | met |
