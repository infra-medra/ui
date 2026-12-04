# Review: enhance-panel-parity — verify

**Stage:** verify
**Verdict:** pass
**Counts:** critical 0 · major 0 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-12-02

## Summary

Round 2 fixes all five r1 findings, and I found no regression. I ran Chromium against the site build, which postdates every T008 edit (built 13:29:58, latest source edit 13:25:38). The Template region is now named exactly "Amy Rivera", and its footer lays out on one row. The Controlled demo's `afterToggle` line changes only for toggles made in the panel. The T007 red test fails for the intended reason and passes after T008. Every locked test file (T001, T002, T003, T007) matches its stored hash, the suite is green, and coverage is 14/14.

### Status of r1 findings

- **F-01 (fixed).** `panel-template.demo.html:23` now reads `<div medPanelFooter class="flex flex-1 items-center justify-between">`. In Chromium the footer element is `display: flex` and 414px wide, inside a 446px region whose `px-4` leaves 414px. The button group spans x=281–341 at y=3633, and "Updated 2 hours ago" spans x=583–695 at y=3639. So both sit on one row, with the note flush to the region's end padding. `panel-template.txt` now says the footer region is a row and that you make your footer element a flex row that fills it (`flex flex-1 justify-between`), which is accurate. Collapsing still gives the footer `display: none`.
- **F-02 (fixed).** `aria-hidden="true"` was added to `med-avatar`. The aria snapshot shows `region "Amy Rivera"`, and `getByRole('region', { name: 'Amy Rivera', exact: true })` matches exactly 1 element. The header text now reads "Amy Rivera" without the "AR" initials. The E2E keeps its `/Amy Rivera/` regex, as agreed. No further edit was made to the locked file.
- **F-03 (fixed).** `panel.component.ts:188-193` now passes `{ descendants: false }` to the `#toggleIcon` query, matching the three slots. The new test `panel-review.spec.ts` asserts that the outer panel keeps its `med-icon` chevron and does not render `.inner-indicator`. It also asserts that the inner panel still renders its own template ("open"). Its red evidence line (`expect(outerToggle.querySelector('med-icon')).not.toBeNull()`) shows it failed for the right reason. The case is untagged, as the plan states.
- **F-04 (fixed).** The Controlled demo binds `(afterToggle)` to `lastPanelToggle`. I checked it in Chromium:
  - after the outside "Close" button, the line still reads "none yet";
  - after a header click it reads "opened" (status "Panel is open"), and after a second header click "closed";
  - after the outside "Open" button it stays "closed";
  - a click on the toggle button updates it.

  The `panel-status` line still follows `collapsed()`. The new line reuses the status line's token pair (surface-500 and surface-400), which was measured in r1 at about 4.8:1 in light mode and 7.5:1 in dark mode. `panel-controlled.txt` describes the behavior correctly.
- **F-05 (addressed as agreed).** `roadmap/roadmap-execucao.md` adds, in Portuguese, the `secondary` Avatar's dark-mode initials (about 2.6:1, Panel Template demo) to the existing contrast audit item. Neither the component nor the demo changed, which matches the approved scope.

### Regression checks

- The browser console showed no page errors.
- The rest of `panel.component.ts` is unchanged since r1 apart from the query option.
- The changeset and public API are unchanged.
- T008's green evidence covers `jest projects/medra/ui/src/lib/panel`, `build:ui`, `build:site` and the panel E2E, and `medra suite` is green (fingerprint `4bb2cc6c…`).

## Findings

None.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `CNT-002` | `panel-collapse.spec.ts` covers S1–S6 and is unchanged since its lock (`medra coverage` 14/14). T001 red and T004 green evidence lines are present. | met |
| `CNT-003` | `panel-layout.spec.ts` covers S1–S7 and is unchanged since its lock. `panel-review.spec.ts` (T007 red, T008 green) covers the nested `#toggleIcon` case. T002 red and T005/T008 green evidence lines are present. | met |
| `CNT-104` | `e2e/site/panel-docs.spec.ts` covers S1, with T003 red and T006/T008 green evidence lines. The Template and Controlled demos were checked in Chromium on the fresh build: region name exact, footer on one row, `afterToggle` line correct. | met |
