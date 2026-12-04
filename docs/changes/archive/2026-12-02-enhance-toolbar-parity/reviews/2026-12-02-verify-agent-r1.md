# Review: enhance-toolbar-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 3 · minor 5
**Reviewer:** reviewer agent
**Date:** 2026-12-02

## Summary

Every scenario has a test that asserts its Given and Then clauses, with defaults left unset where the scenario relies on them. The TDD evidence shows red (T001–T003) before green (T004–T006), the existing `toolbar.component.spec.ts` is unchanged, and the component matches the BTN-013 and BTN-014 deltas. So all three requirements are met. Three major findings concern the docs demos and a consumer-facing behaviour change. The most important one: in the Custom demo, `startClass="gap-6"` has no visible effect, so its prose describes something the demo does not show.

## Findings

### F-01 [major] Custom demo: `startClass`/`endClass` gaps have no visible effect, so the prose is wrong

**Where:** `projects/site/src/app/pages/docs/components/demos/toolbar-custom.demo.html:4-7,20` · `projects/site/src/content/docs/toolbar-custom.txt` · BTN-016
**Problem:** The start region's only child is the single `<div medToolbarStart class="flex items-center gap-6">`, and the end region's only child is `<div medToolbarEnd class="flex items-center gap-3">`. A flex `gap` affects only spacing between a region's own children, so `startClass="gap-6"` and `endClass="gap-3"` change nothing on screen. The spacing comes from the wrappers' own `gap-6`/`gap-3`. The prose says "here `startClass="gap-6"` spaces the brand and the links further apart", which is false. The E2E check that the start region's `columnGap` is 24px (`e2e/site/toolbar-docs.spec.ts:67`) passes, but it measures a gap that does not affect the layout. The section therefore teaches the region-class API with an example that does not show it working.
**Fix:** Make the brand and the nav direct children of the start region: put `medToolbarStart` on the brand `span` and on the `nav` and drop the wrapper `div`. Do the same for `medToolbarEnd` on the button and the avatar. Then `startClass`/`endClass` set the visible spacing and the prose becomes true. Alternatively, remove `gap-6`/`gap-3` from the wrappers and rewrite the prose so that it does not claim a visual effect. The locked E2E keeps passing either way.

### F-02 [major] Accessibility demo: the toggled state is only exposed through `aria-pressed`, with no visible change

**Where:** `projects/site/src/app/pages/docs/components/demos/toolbar-accessibility.demo.html:10-20` · BTN-016, Article VI
**Problem:** The Bold, Italic and Underline buttons toggle `aria-pressed`. However, `medButton` has no pressed styling: `projects/medra/ui/src/lib/button/button.styles.ts` contains no `aria-pressed` variant. A sighted user sees no difference between a pressed and an unpressed button. The section's prose ("Toggle buttons like these report their state with `aria-pressed`") presents this as the pattern to copy, so the docs teach a toggle whose state is invisible. The plan's Accessibility section does not cover the toggle state.
**Fix:** Give pressed buttons a visible state. One option is to bind the variant or severity to `active().includes(style.label)`, for example a filled or `outlined` variant while pressed, or an `aria-pressed:` utility class. Another is to use the library's existing `med-toggle-button`, which already manages `aria-pressed`, if it supports icon-only buttons with an `aria-label`.

### F-03 [major] Centre content is silently dropped when `ToolbarCenterDirective` is not imported, and neither the TSDoc nor the changeset says so

**Where:** `projects/medra/ui/src/lib/toolbar/toolbar.component.ts:71-72` · `projects/medra/ui/src/lib/toolbar/toolbar.directives.ts:6` · `.changeset/toolbar-parity.md` · BTN-013
**Problem:** The centre region is now gated by `contentChild(ToolbarCenterDirective)`. Before this change, `<ng-content select="[medToolbarCenter]">` matched the bare attribute, so a consumer who wrote `medToolbarCenter` without importing `ToolbarCenterDirective` still saw the centre content. After this change, the query returns `undefined`, the `@if` never renders the region, and the content disappears without any error. The start and end slots still work without their directives. In that setup the toolbar has content marked `medToolbarCenter` but no centre region, which goes against the BTN-013 wording, and the change ships as a `minor`. The directive TSDoc still says the markers are "used only to route `<ng-content select="...">`", which is no longer true for the centre directive. No test covers the missing-import case.
**Fix:** Pick one of these:
- Document the requirement: update the `toolbar.directives.ts` TSDoc to say that `ToolbarCenterDirective` must be imported for the centre region to render, mention it in the component TSDoc's **Regions** paragraph, and add one sentence to the changeset.
- Remove the dependency on the directive import, for example by checking for projected `[medToolbarCenter]` nodes instead of querying the directive.

### F-04 [minor] An empty `ariaLabelledBy` renders `aria-labelledby=""`

**Where:** `projects/medra/ui/src/lib/toolbar/toolbar.component.ts:40-41` · BTN-014
**Problem:** With `ariaLabelledBy=""` (for example a cleared binding), `ariaLabelledBy() ? null : ariaLabel()` treats it as unset, but `[attr.aria-labelledby]="ariaLabelledBy()"` still writes an empty `aria-labelledby` attribute. With no `ariaLabel` either, the toolbar then carries an `aria-labelledby` attribute, although the requirement says it has none when neither input is given.
**Fix:** Bind `[attr.aria-labelledby]="ariaLabelledBy() || null"`.

### F-05 [minor] Task traceability: `ariaLabelledBy` was delivered in T004, but tasks.md attributes it to T005

**Where:** `docs/changes/enhance-toolbar-parity/tasks.md` T004, T005 · BTN-014
**Problem:** T004's verify command (`npx jest projects/medra/ui/src/lib/toolbar`) also runs the BTN-014 spec, which T002 had already locked red. So T004 could not go green without `ariaLabelledBy`, and it was implemented there. T005's green evidence therefore covers only the TSDoc rewrite, yet the task text still says "Add `ariaLabelledBy`". This does not undermine the TDD evidence: T002 was red before any implementation and green after it. The cause is a plan defect: a task's verify command ran a spec that a later task owns.
**Fix:** Leave the checkpoints as they are and record the deviation in the archive lessons. In future plans, limit each implementation task's verify command to its own spec files, for example `npx jest projects/medra/ui/src/lib/toolbar/toolbar-layout.spec.ts`, and run the whole toolbar folder only in the last task.

### F-06 [minor] Basic demo: the status line is not announced

**Where:** `projects/site/src/app/pages/docs/components/demos/toolbar-basic.demo.html:35` · BTN-016
**Problem:** "Last action: …" changes when a button is clicked, but it is a plain `<p>`, so a screen-reader user does not hear the change.
**Fix:** Add `aria-live="polite"` (or `role="status"`) to the paragraph.

### F-07 [minor] Custom demo: a `nav` landmark of inert buttons

**Where:** `projects/site/src/app/pages/docs/components/demos/toolbar-custom.demo.html:9-17` · BTN-016
**Problem:** The demo adds a `<nav aria-label="Sections">` landmark to the docs page. Its "links" are `<button>`s with no action. A screen-reader user gets an extra navigation landmark, and a set of buttons where navigation links are expected.
**Fix:** Use `<a href="#">` (or real anchors) for Product, Pricing and Docs, or drop the `nav` element and its `aria-label` and keep a plain group.

### F-08 [minor] E2E does not assert that the naming heading is visible

**Where:** `e2e/site/toolbar-docs.spec.ts:74-76` · BTN-016.S1
**Problem:** The scenario says the toolbar is "named by a visible heading". The test checks the accessible name and the `aria-labelledby` attribute, but `aria-labelledby` also resolves names from hidden elements, so a hidden heading would still pass. The test file is locked, so this applies to a future round or a follow-up.
**Fix:** If the user authorizes a test edit, add `await expect(accessibility.getByRole('heading', { name: 'Text formatting' })).toBeVisible();`.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `BTN-013` | `toolbar-layout.spec.ts:86-130` (S1–S4: region count, order, empty end region, no centre region, `justify-end`, class merge with gap replacement); T001 red → T004 green; `medra coverage` 9/9 | met |
| `BTN-014` | `toolbar-semantics.spec.ts:25-70` (S1–S4: `aria-label`; neither attribute; label then `labelledby` swap with the input unset first; ArrowRight keeps focus, no `tabindex`); T002 red → T004/T005 green | met |
| `BTN-016` | `e2e/site/toolbar-docs.spec.ts:9-85` (three TOC anchors, prose/demo/code counts, search centred within 2px, start/end ordering, Save reported, two Custom regions with a 24px start gap, labelled toolbar with Tab and no ArrowRight navigation); T003 red → T006 green | met |
