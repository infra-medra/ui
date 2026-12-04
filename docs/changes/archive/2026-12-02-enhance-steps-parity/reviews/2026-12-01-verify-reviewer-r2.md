# Review: enhance-steps-parity — verify

**Stage:** verify
**Verdict:** pass
**Counts:** critical 0 · major 0 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-12-01

## Summary

Round 2 confirms that both r1 findings are fixed and that no new problem was introduced. F-01 is fixed by a new characterization E2E. It asserts the step has no `box-shadow` before focus and has one after ArrowRight, and the locked `steps-docs.spec.ts` was left untouched. F-02 is fixed by `onLinkClick`, which sets `activeIndex` only for an in-place left click with no modifier and no `target` other than `_self`. New red-first tests cover it (T005 red, then T006 green), and the TSDoc and site prose now describe the same rule. The suite is green, coverage is 7/7, and every locked test file still matches its recorded hash.

## Findings

None.

Resolved from r1 (`2026-12-01-verify-reviewer-r1.md`):
- **F-01:** `e2e/site/steps-review.spec.ts:13–17` asserts `boxShadow` is `none` on Shipping before focus and not `none` after ArrowRight, with `toBeFocused()`. Green evidence comes from T006.
- **F-02:** `projects/medra/ui/src/lib/steps/steps.component.ts:219–226` (`onLinkClick`), bound at line 103. `projects/medra/ui/src/lib/steps/steps-review.spec.ts` covers Ctrl-click, `target: '_blank'` and a plain click. The test helper's `preventDefault` listener is registered after the directive's host listener, so the directive's modifier and target guards are actually exercised. The T005 red evidence shows the `activeIndex` assertion failing before the fix. Space on a link step still selects it, because the synthesized `click()` is an unmodified left click, and NAV-015.S5 stays green. The TSDoc in `steps.types.ts`, the component's TSDoc and `projects/site/src/content/docs/steps-router.txt` all state that modified clicks or an explicit `target` leave `activeIndex` unchanged.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `NAV-015` | S1–S3 are carried from r1 (`steps-parity.spec.ts`, hash unchanged). S4–S6 are carried from r1 (`steps-links.spec.ts`, hash `c52a92…` unchanged). The router click change was re-inspected, since it touches the S5 path: `steps-review.spec.ts` (T005 red, then T006 green), with S5 still green under `medra suite`. The focus ring is now also covered by the `e2e/site/steps-review.spec.ts` baseline. `medra coverage` 7/7. | met |
| `NAV-037` | Carried from r1: `e2e/site/steps-docs.spec.ts:15` (hash `7052d8…` unchanged), with T002 red then T004 green. T006 green re-ran it alongside `steps-review.spec.ts`. | met |
