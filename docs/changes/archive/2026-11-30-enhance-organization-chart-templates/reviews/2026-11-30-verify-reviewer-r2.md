# Review: enhance-organization-chart-templates — verify

**Stage:** verify
**Verdict:** pass
**Counts:** critical 0 · major 0 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-11-30

## Summary

All three r1 findings (F-01 to F-03) are fixed, and the fixes add no new problem. The double-toggle guard on the built-in toggle is now tested two ways. A Jest test asserts `defaultPrevented` on the key events, and an E2E step presses the keys on a real toggle in the browser. The leaf clause of DAT-081 is tested with `collapsible` on. The test files remain additive only, and every requirement is met.

## Findings

None.

Resolution of the r1 findings:
- **F-01, fixed.**
  - **Jest:** the `OrganizationChartComponent (toggle follow-ups)` describe dispatches cancelable Enter keydown, Space keydown and Space keyup events on the built-in toggle. It asserts `defaultPrevented === true` on each one, so removing any of the three `preventDefault()` calls fails the test.
  - **E2E:** in `e2e/site/organization-chart-docs.spec.ts:58-65`, the "Tier 1 Support" toggle starts collapsed after the mouse step. The test focuses it, presses Space and checks that "Chat Agent" is visible and the log reads "Expanded: Tier 1 Support". It then presses Enter and checks that "Chat Agent" has count 0 and the log reads "Collapsed: Tier 1 Support". A double toggle would leave the node unchanged, so the visibility and log checks would fail. This matches my r1 probe in Chromium and Firefox: one toggle per key, no selection.
- **F-02, fixed:** in the untagged test "with collapsible on, the toggle templates render on the parent and not on a leaf", `.ti` and `.cb` render on the Root box and are absent from the Leaf box. This covers the clause "neither template SHALL render … on a leaf" while `collapsible` is `true`.
- **F-03, fixed:** the plan and the prose now match the demo.
  - `plan.md:48` says the Content prose tells consumers to set `aria-expanded` from `expanded`, and that the demo shows `#togglerIcon` on the built-in toggle.
  - `organization-chart-content.txt` adds "plus `expanded` to set your control's `aria-expanded` and label".

  The plan and tasks gates were re-approved, so the contract and the implementation agree.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `DAT-080` | DAT-080.S1 and S2 at `organization-chart.component.spec.ts:955` and `:967`. The code is unchanged since r1. Carried from r1. | met |
| `DAT-081` | DAT-081.S1 to S4 at `organization-chart.component.spec.ts:1076`, `:1093`, `:1148` and `:1157`, plus the `toggle follow-ups` describe (the `defaultPrevented` checks and the leaf with `collapsible` on). The E2E keyboard step is at `e2e/site/organization-chart-docs.spec.ts:58-65`. | met |
| `DAT-082` | DAT-082.S1 and S2 at `organization-chart.component.spec.ts:1213` and `:1225`. Carried from r1. | met |
| `DAT-079` | DAT-079.S1 at `e2e/site/organization-chart-docs.spec.ts:15`, with eight sections. The Content prose now covers `aria-expanded` for `#collapseButton`. | met |
