# Review: enhance-fieldset-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 3
**Reviewer:** reviewer agent
**Date:** 2026-12-02

## Summary

Both requirements are met. `med-fieldset` names the `<fieldset>` through `aria-labelledby` pointing at a `<span [id]="labelId">` that holds only the legend text or the rich legend. The toggle button sits next to that span, not inside it. Content gets `role="region"` and `aria-labelledby` only while `toggleable()` is true. The legend and `#toggleIcon` queries use `descendants: false`. The seven docs sections, the demos and the `minor` changeset match the plan. The Template demo's exact group name `Amy Rivera`, with an `aria-hidden` avatar, is asserted in Chromium (`e2e/site/fieldset-docs.spec.ts:86`). The tagged tests assert every Given and Then clause, and S3 leaves `toggleable` unset. Both locked test files still match their T001 and T002 hashes, and the suite is green. The most important finding is minor: the "Disable form" toggle shows its pressed state only through `aria-pressed`, with no visual change (F-01).

The class-level TSDoc rewrap after the T003 checkpoint could not be checked line by line, because medra keeps snapshots only of test files, not of `fieldset.component.ts` at T003. Two facts make a hidden code change unlikely to matter. First, the current file hash (`57adc31f…`) equals the round-1 handoff snapshot. Second, the file's last write (13:55:48 local) is earlier than both the T004 E2E green and the suite run at 17:08Z. So the bytes under review are the bytes that were tested. Every non-comment hunk in the diff against `b708386` is T003 scope from the plan: the label span, `aria-labelledby`, the region bindings, the queries, the template outlet, the two class inputs, the `legendElementClass` rename and the 100-column reflow of existing `computed` calls. The TSDoc block itself is 100 columns or less and describes the code accurately: the single legend click handler, the order of `beforeToggle`/`afterToggle`, no events on programmatic writes, the no-animation note, and that the directive must be imported where it is used.

## Findings

### F-01 [minor] "Disable form" toggle has no visible pressed state

**Where:** `projects/site/src/app/pages/docs/components/demos/fieldset-disabled.demo.html:2-13` · CNT-105
**Problem:** The button keeps a constant label and sets `[attr.aria-pressed]="locked()"`. That is the correct pattern, and assistive technology gets the state. Sighted users do not: the button is `variant="outlined" severity="secondary"` in both states, and `medButton` has no `aria-pressed` styling (no `aria-pressed` match under `projects/medra/ui/src/lib/button/`). The disabled fields are the only visual hint that the toggle is on. The repo's own toggle demo `dock-basic.demo.html` switches `variant` with the pressed state.
**Fix:** Bind the variant to the state, for example `[variant]="locked() ? 'filled' : 'outlined'"`, so pressed and unpressed look different in light and dark.

### F-02 [minor] E2E checks prose and code blocks with page-wide counts, not per section

**Where:** `e2e/site/fieldset-docs.spec.ts:42-47` · CNT-105.S1
**Problem:** The Then clause says each section "shows its prose, demo and code block". The test counts `app-prose` and `app-code-block` across the whole page (8 each) and checks that each demo exists once. It never checks that a block sits under its own `h2`. If one section lost its prose and another gained a second block, the test would still pass. The current page is correct (`fieldset.page.ts` puts prose, demo and code after each `h2`), so this is a gap in the test's strength, not a defect.
**Fix:** In a later change, or now via `medra task done … --allow-test-edit --reason`, assert per section. For example, for each `id`, check that the `h2#id` element's following siblings before the next `h2` include one `app-prose`, the `app-fieldset-<slug>-demo` and one `app-code-block` (an XPath `following-sibling` locator scoped up to the next `h2`).

### F-03 [minor] Generated API table has blank descriptions for `#toggleIcon`, `toggleable`, `collapsed` and `collapseLabel`

**Where:** `projects/medra/ui/src/lib/fieldset/fieldset.component.ts:106,107,112,130` · CNT-004
**Problem:** The generated `projects/site/src/content/api/fieldset.json` has `"description": null` for `#toggleIcon`, `toggleable`, `collapsed` and `collapseLabel`. `#toggleIcon` is on the plan's public-surface checklist, and the plan says the TSDoc is rewritten. The class-level block describes these members, but the per-member comments the API table reads are missing. Other components' template entries have descriptions, for example "An `<ng-template #icon>` that replaces the icon element.", so the generator supports them.
**Fix:** Add one-line TSDoc to `toggleIconTemplate` (for example "An `<ng-template #toggleIcon let-collapsed>` that replaces the default chevron; context `FieldsetToggleIconContext`."), to `toggleable`, to `collapsed` and to `collapseLabel`.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `CNT-004` | `fieldset-legend.spec.ts:79-171` (S1–S7, each Given/Then asserted; S3 leaves `toggleable` unset; S6 checks that `px-2`/`pt-2` are gone); T001 red evidence, T003 green evidence (`npx jest projects/medra/ui/src/lib/fieldset && npm run build:ui` exit 0); `medra coverage` 7/7 for CNT-004; test hash matches the T001 lock; suite green at 2026-12-02T17:08Z | met |
| `CNT-105` | `e2e/site/fieldset-docs.spec.ts:16-111` (TOC ids, group/region exact names incl. `Amy Rivera` with an aria-hidden avatar, toggle/controlled/indicator/disabled behaviour, no console errors); T002 red evidence, T004 green evidence; test hash matches the T002 lock; page and demos in `fieldset.page.ts` and `demos/fieldset-*.demo.*` | met |
