# Review: enhance-organization-chart-templates — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 1 · minor 2
**Reviewer:** reviewer agent
**Date:** 2026-11-30

## Summary

DAT-079 (modified) and DAT-080 to DAT-082 are implemented as the deltas describe. Each tagged test asserts its Given and Then clauses, and the plan's surface checklist is covered. The test files are additive only, so the parity behavior is still guarded.

I probed the built-in toggle's handlers in real Chromium and Firefox. A Space press toggles exactly once and Enter toggles once; neither reaches the box. I also checked the accessible name of a templated node in Chromium: it is "Amara Osei Head of Design", and the `aria-hidden` initials are left out.

The most important finding is that nothing in the repository tests the double-toggle guard in a real browser. jsdom does not synthesize the native click, so removing either `preventDefault` would leave every test green.

## Findings

### F-01 [major] The guard against a double toggle has no real-browser test

**Where:** `projects/medra/ui/src/lib/organization-chart/org-chart-node.component.ts:286` and `:293`; `projects/medra/ui/src/lib/organization-chart/organization-chart.component.spec.ts:1157` and `:1173` · DAT-081
**Problem:** On a `<button>`, a browser turns Enter (on keydown) and Space (on keyup) into a native `click`. That click would run `toggleExpanded` a second time. The `preventDefault()` in `onToggleKeydown` and `onToggleKeyup` is the only thing that stops this.

The Jest tests at lines 1157 and 1173 dispatch synthetic `keydown` events. jsdom never synthesizes the click, so these tests pass whether or not `preventDefault()` is called. The untagged test at line 1173 is described in the plan as checking that Space does "not scroll", but it never reads `event.defaultPrevented`. The E2E reaches the toggles only with mouse clicks (lines 53, 55 and 78).

My probe reproduced the handler chain in Playwright Chromium and Firefox (`page.keyboard.press`). The current code toggles once per Space and once per Enter, with zero selections, so the behavior is correct today. Nothing in the repository would catch a regression, and this keyboard path is the fix the changeset announces.
**Fix:**
- **E2E:** in `e2e/site/organization-chart-docs.spec.ts`, use the Collapsible section. Focus the "Tier 1 Support" toggle and press Space. Check that "Chat Agent" has count 0 and that the log reads "Collapsed: Tier 1 Support". Press Enter and check that "Chat Agent" is visible again and the log reads "Expanded: Tier 1 Support".
- **Jest:** at lines 1157 and 1173, keep the dispatched events. Assert `defaultPrevented === true` for Enter and Space on keydown, and for Space on keyup.

### F-02 [minor] The DAT-081 leaf clause is not tested while `collapsible` is on

**Where:** `projects/medra/ui/src/lib/organization-chart/organization-chart.component.spec.ts:1093` · DAT-081
**Problem:** DAT-081 says neither template SHALL render "when `collapsible` is `false` or on a leaf". DAT-081.S3 combines both conditions, so with `collapsible` `false` the leaf part cannot fail. No test projects `#collapseButton` with `collapsible` `true` and then looks at the leaf. If the `#collapseButton` outlet moved outside the `hasToggle()` block, every test would still pass.
**Fix:** In the DAT-081.S2 test (or a new untagged test using `CollapseButtonHost`), assert that the "Leaf" box contains no `.cb` while the root's `.cb` renders. Do the same for `.ti` in the `TogglerHost` test.

### F-03 [minor] The plan says the docs demo shows `#collapseButton`, but no demo does

**Where:** `docs/changes/enhance-organization-chart-templates/plan.md:48`; `projects/site/src/app/pages/docs/components/demos/organization-chart-content.demo.html` · DAT-079
**Problem:** The plan's Accessibility section says a `#collapseButton` template "receives `expanded` to set `aria-expanded`; the docs demo does." The Content demo uses only `#node` and `#togglerIcon`. Searching `projects/site/src` for `collapseButton` finds it only in the prose (`organization-chart-content.txt`) and the generated API JSON. No demo shows a consumer how to keep `aria-expanded` and a name on a custom toggle. DAT-079 itself only requires the custom toggle icon, so this is a mismatch with the plan, not a violation of a requirement.
**Fix:** Pick one:
- Add a `#collapseButton` to a demo, for example a second chart in the Content section, using a `<button type="button" [attr.aria-expanded]="expanded" [attr.aria-label]="..." (click)="toggle()">`, and cover it with one E2E click.
- Have the author amend plan.md:48 so it no longer claims the demo exists.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `DAT-080` | DAT-080.S1 and S2 at `organization-chart.component.spec.ts:955` and `:967`, plus the untagged test for `selected` false without `selectionMode`. The `#node` outlet sits inside the `labelId` holder (`org-chart-node.component.ts`). The Chromium probe gives the name "Amara Osei Head of Design". | met |
| `DAT-081` | DAT-081.S1 to S4 at `organization-chart.component.spec.ts:1076`, `:1093`, `:1148` and `:1157`, plus the untagged tests for: `toggle()` expanding again; a click in the area outside the button; ArrowDown with `#collapseButton` projected; a template in a wrapper element; Space in checkbox mode. Real-browser probe: one toggle per Space and per Enter in Chromium and Firefox, with no selection. The test gaps are in F-01 and F-02. | met |
| `DAT-082` | DAT-082.S1 and S2 at `organization-chart.component.spec.ts:1213` and `:1225`. The template renders inside the `aria-hidden` `data-org-chart-checkbox` box, and `aria-checked` is unchanged. | met |
| `DAT-079` | DAT-079.S1 at `e2e/site/organization-chart-docs.spec.ts:15`. Eight `EXAMPLES` sections, including Content with English prose, a demo and code. The test checks the custom content, the custom toggle icon and the treeitem name. The `#collapseButton` demo gap is in F-03. | met |
