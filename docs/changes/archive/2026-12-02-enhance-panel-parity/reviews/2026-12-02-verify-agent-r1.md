# Review: enhance-panel-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 2 · minor 3
**Reviewer:** reviewer agent
**Date:** 2026-12-02

## Summary

All three requirements are implemented and their 14 scenarios are covered by tests that assert each Given and Then clause. The tests leave defaults unset where a scenario relies on them (`toggleable` in CNT-002.S2 and S6, `headerLevel` in CNT-003.S7). The suite is green, and the unit spec files match their locked hashes byte for byte. There are two major findings, both in the Template demo. Its footer stacks its children vertically, and `panel-template.txt` explains that layout incorrectly. Its region's accessible name is "Amy Rivera Amy Rivera", which I measured in Chromium against the built site. The E2E's `/Amy Rivera/` regex hides that duplication.

I could not prove from stored state that the T006 test edit changed only the one locator line. Re-locking stored the edited file as the T003 snapshot (hash `c3c0d31b…`, equal to the current file), so the red version is no longer available. The CLI evidence line records `+1/-1`, and the current line 63, `toggleable.locator('button[aria-controls]').first()`, matches the authorized change. That is consistent with a one-line edit, but it is not independent proof.

## Findings

### F-01 [major] Template demo footer stacks its content, and its prose describes the layout wrongly

**Where:** `projects/site/src/app/pages/docs/components/demos/panel-template.demo.html:23`, `projects/site/src/content/docs/panel-template.txt:4-5` · CNT-104.S1, T006
**Problem:** The panel's footer region (`flex items-center gap-2 …`) has one flex item: the projected `<div medPanelFooter class="justify-between">`. That div is `display: block`, so `justify-between` has no effect. Its children are laid out as blocks. On the built site at 1280px, the footer div is 112px wide inside a 446px panel. The icon-button group sits at y=3419 and "Updated 2 hours ago" at y=3453, at the same x. The prose says "the footer lays out its content in a row, so `justify-between` on it spreads the actions and the note". This is wrong: the row applies to the footer region, not to the consumer's element, so readers copying the code block will get the same broken layout. The E2E only asserts that the text is visible, so it does not catch this.
**Fix:** Choose one of these:
- (a) Make the projected element span the row and be its own flex row: `<div medPanelFooter class="flex flex-1 items-center justify-between">`. Reword the prose to say that the footer region is a flex row holding your `medPanelFooter` element, and that you lay out its children yourself.
- (b) Project two `medPanelFooter` elements (the button group and the note) so that each one is a flex item of the region. Then set `footerClass="justify-between"` on the panel, which also demonstrates `footerClass`, and say so in the prose.

Re-check the layout in the browser in both themes.

### F-02 [major] Template demo region name duplicates the person's name

**Where:** `projects/site/src/app/pages/docs/components/demos/panel-template.demo.html:3`; `e2e/site/panel-docs.spec.ts:82` · CNT-104.S1, CNT-003.S4
**Problem:** The region is named through `aria-labelledby` by the title wrapper, which contains both `<med-avatar label="Amy Rivera">` and `<span>Amy Rivera</span>`. The avatar renders a span with `aria-label="Amy Rivera"` (see `avatar.component.ts`, `fallbackAriaLabel`), and the name-from-content computation picks that label up as well. Chromium's aria snapshot of the built page reports `region "Amy Rivera Amy Rivera"`, and the header reads as "AR Amy Rivera". Screen-reader users hear the name twice in the landmarks list, in a demo meant to show a correctly named region (plan, Accessibility section; constitution article VI). The E2E locator `getByRole('region', { name: /Amy Rivera/ })` matches by substring, so it passes despite the duplication.
**Fix:**
- Hide the avatar from assistive technology when it sits next to a visible name: `<med-avatar aria-hidden="true" label="Amy Rivera" shape="circle" />`. The visible span then names the region on its own. Confirm that the name becomes exactly "Amy Rivera".
- Optionally add one sentence to `panel-template.txt` or `panel-accessibility.txt` warning that everything inside `medPanelHeader` contributes to the region's name.
- Tightening the E2E to `{ name: 'Amy Rivera', exact: true }` would lock this in, but the file is locked. Do it only with the user's explicit authorization (`--allow-test-edit`).

### F-03 [minor] `#toggleIcon` query reaches into nested panels

**Where:** `projects/medra/ui/src/lib/panel/panel.component.ts:188-189` · CNT-003
**Problem:** The three slot queries use `{ descendants: false }`, and the directive TSDoc says "Only the panel's own children count". `contentChild('toggleIcon')`, however, keeps the default `descendants: true`. A panel nested in another panel's content, as in the Accessibility demo, that declares its own `#toggleIcon` would also be picked up by the outer panel. The outer panel would then render the inner panel's indicator in place of its own chevron.
**Fix:** Use `contentChild<TemplateRef<PanelToggleIconContext>>('toggleIcon', { descendants: false })`. Optionally add a unit case with a nested panel to `panel-layout.spec.ts`, as a new, unlocked test.

### F-04 [minor] Controlled demo does not use `afterToggle`, so no demo shows the new events

**Where:** `projects/site/src/app/pages/docs/components/demos/panel-controlled.demo.html:30` · CNT-104, plan "Docs" (Controlled)
**Problem:** The plan says the Controlled demo has "a status line fed by `afterToggle`". The demo instead derives the status from `collapsed()`, and no demo binds `beforeToggle` or `afterToggle`. `panel-controlled.txt` documents both outputs, but readers have no example of them. CNT-104.S1 does not require this, so this is a deviation from the plan rather than a spec failure.
**Fix:** Bind `(afterToggle)` in the Controlled demo, for example to a "Last toggled by you: open/closed" line that only user toggles update. This also shows that outside writes do not emit. If you prefer to keep the demo as it is, record the deviation in the plan.

### F-05 [minor] Avatar initials in the Template demo fail contrast in dark mode

**Where:** `projects/site/src/app/pages/docs/components/demos/panel-template.demo.html:3` (styling from `projects/medra/ui/src/lib/avatar/avatar.component.ts`) · plan, Accessibility section (Contrast)
**Problem:** In dark mode, the avatar's white "AR" initials sit on a `lab(65.6 …)` background, about 2.6:1. That fails WCAG 1.4.3 (4.5:1) and even the large-text threshold of 3:1. In light mode they reach about 4.8:1. The other demo text I measured passes in both themes: the `dt` and status text are about 4.8:1 in light mode and 5.6 to 7.5:1 in dark mode. The cause is the existing Avatar `secondary` dark styling, not this change, but the new demo puts it on the Panel page. F-02's fix (`aria-hidden`) does not change the visual contrast.
**Fix:** Record an Avatar dark-mode contrast item in the `roadmap/` backlog. Alternatively, choose an avatar severity for this demo whose dark-mode pair reaches 4.5:1.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `CNT-002` | `panel-collapse.spec.ts` covers S1–S6 (`medra coverage`: 14/14). S5 asserts that `beforeToggle` fires while the host still sees `false`, its order before `collapsedChange` and `afterToggle`, and no emission on a host write. S6 uses an unset `toggleable` for the static panel. T001 red and T004 green evidence lines are present. `toggle()` emits before `collapsed.set` and after it. | met |
| `CNT-003` | `panel-layout.spec.ts` covers S1–S7. S4 checks that the slot carries the title id, that the action precedes the toggle and that its click leaves `collapsed` unchanged; the `#icons` containment guard is in `onHeaderClick`. S6 checks `py-4` replacing `py-3`, `pt-0` alongside `p-4`, the footer order and divider, and that the footer is absent without content and hidden when collapsed (Tailwind v4 preflight makes `[hidden]` override `flex`; measured `display: none`). S7 renders an h3 with `headerLevel` unset, then an h4. Browser layout: `iconPos="start"` puts the button at x=281 before the h3 at x=317. With actions, `me-auto` puts the title first, then the actions and the toggle. T002 red and T005 green evidence lines are present. | met |
| `CNT-104` | `e2e/site/panel-docs.spec.ts` covers CNT-104.S1: the table-of-contents anchors, prose, demo and code-block counts, and each section's behavior. T003 red and T006 green evidence lines are present, with the authorized one-line locator edit. Template-demo defects are in F-01 and F-02. | met |
