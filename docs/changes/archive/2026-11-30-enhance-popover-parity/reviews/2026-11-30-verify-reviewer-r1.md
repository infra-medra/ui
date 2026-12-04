# Review: enhance-popover-parity — verify

**Stage:** verify
**Verdict:** fail
**Counts:** critical 1 · major 0 · minor 3
**Reviewer:** reviewer agent
**Date:** 2026-11-30

## Summary

The implementation matches OVL-015, OVL-027 and OVL-028, the suite is green and the E2E interactions are not vacuous. The verdict is `fail` because one finding is critical: the test tagged OVL-015.S4 relies on the `focusOnShow` default but its host binds `focusOnShow = true`. That breaks Article XI, and the plan's Constitution Check says the opposite ("OVL-015.S3 and S4 leave `focusOnShow` unset"). The remaining findings are minor.

## Findings

### F-01 [critical] OVL-015.S4 test passes the default in from its host (Article XI)

**Where:** `projects/medra/ui/src/lib/popover/popover.component.spec.ts:283`, `:305`, `:358-363` · OVL-015.S4, T001
**Problem:** OVL-015.S4 ("a popover whose content is only text ... the pane has focus") depends on the library default `focusOnShow = true`. The S4 test uses `FocusHostComponent`, whose template always binds `[focusOnShow]="focusOnShow"`, and the host field starts at `focusOnShow = true` (line 305). If the library default changed to `false`, the test would still pass. Article XI says a tagged test MUST leave the inputs it relies on unset and "MUST NOT satisfy a Given clause by passing the expected value in from its host". The plan's Article XI row claims S4 leaves `focusOnShow` unset, and Complexity Tracking lists no exception.
**Fix:** Run S4 on a host that does not bind `focusOnShow`. Either add a second host component with text-only content and no `[focusOnShow]` binding, or add the text-only case to the original `HostComponent` suite, which never binds it. Keep `FocusHostComponent` for S5, where `false` is part of the Given.

### F-02 [minor] `#content` query does not restrict itself to templates

**Where:** `projects/medra/ui/src/lib/popover/popover.component.ts:107` · OVL-027, T004
**Problem:** `contentChild<TemplateRef<PopoverContentContext>>('content')` has no `read: TemplateRef`. A consumer whose projected content already names an element `#content` (for example `<div #content>`) gets an `ElementRef`. The `@if` branch then passes that to `ngTemplateOutlet`, which fails at runtime and hides the projected content. Before this change that markup worked. OVL-027 only covers "a `#content` template".
**Fix:** Use `contentChild('content', { read: TemplateRef })` so that a non-template `#content` resolves to `null` and the code falls back to `<ng-content />`. Add an untagged test that projects `<div #content>`.

### F-03 [minor] Some Given clauses are not asserted in the tagged tests

**Where:** `projects/medra/ui/src/lib/popover/popover.component.spec.ts:53-63` (OVL-015.S1), `:73-81` (OVL-015.S3) · T001
**Problem:** Article XI requires each Given clause to be asserted. S1 ("Given a closed popover") never checks that the pane is absent before the first `toggle()`. Only a separate, untagged test checks that. S3 ("a paragraph followed by a 'Do a thing' button") asserts the button but not the preceding paragraph.
**Fix:** In S1, assert `document.querySelector('.cdk-overlay-pane')` is `null` before the first click. In S3, assert that `.cdk-overlay-pane .content-marker` exists and comes before the button. Both are additive assertions.

### F-04 [minor] E2E Dismissable outside click has no in-browser control and relies on a fixed wait

**Where:** `e2e/site/popover-docs.spec.ts:107-109` · OVL-028.S1, T002
**Problem:** Clicking `h2#example-dismissable` cannot land inside the panel. Playwright's hit-target check would time out if the pane covered the heading, so this is not the vacuous backdrop case from earlier changes. Still, nothing in the browser shows that this click would close a *dismissable* popover. The only evidence is the Jest control test at `popover.component.spec.ts` (dismissable "defaults to true"). The test also uses `waitForTimeout(300)` instead of a condition.
**Fix:** Before the Dismissable step, click the same heading while another section's dismissable popover is open (for example Position), and assert that the dialog count drops to 0. Then do the non-dismissable check. Replace the fixed wait with an assertion like `expect(dialog).toBeVisible()` after a short `expect.poll`, or keep the wait but document why it exists.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `OVL-015` | `popover.component.ts:118,190-191`; tests S1 `spec.ts:53`, S2 `:344`, S3 `:73`, S4 `:358`, S5 `:366`; T003 green. S4 does not prove the default (F-01) | partial |
| `OVL-027` | `popover.component.ts:107,124-125` and template outlet; test OVL-027.S1 `spec.ts:391` (template shown, projected text absent, closes, `hidden` emitted once) plus the `$implicit` case; T004 green | met |
| `OVL-028` | `popover.page.ts` with `EXAMPLES` and seven `h2#example-*` sections; `e2e/site/popover-docs.spec.ts:21` covers the TOC, prose and code-block counts and every per-section behavior; T005 green | met |
