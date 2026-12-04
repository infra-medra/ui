# Review: enhance-dock-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 1 · minor 3
**Reviewer:** reviewer agent
**Date:** 2026-12-02

## Summary

All three requirements are met. The code matches the deltas on positions, orientation, origin classes, focus events, link items, hidden items, tooltip sides and the template context. The tests check every Given and Then clause, and inputs whose defaults a scenario relies on stay unbound (Article XI holds). The three locked test files match their red-checkpoint snapshots byte for byte. Focused Jest passes (3 suites, 22 tests). The most important finding is in the Template demo, which consumers will copy: it puts white icons on tiles whose contrast is below 3:1 and gives them no `dark:` pair, so the plan's Article II and contrast claims are false for that demo (F-01).

## Findings

### F-01 [major] Template demo tiles fail non-text contrast and have no dark-mode pair

**Where:** `projects/site/src/app/pages/docs/components/demos/dock-template.demo.ts:18-23`, `dock-template.demo.html:6` · NAV-039, plan Constitution Check II and Accessibility "Contrast"
**Problem:** The tiles draw white icons on `bg-brand-500` (teal-500, about 2.5:1), `bg-success-500` (green-500, about 2.3:1) and `bg-warn-500` (amber-500, about 2.2:1). Each icon is the only visual identifier of its launcher, so WCAG 1.4.11 asks for at least 3:1. `text-white` is a raw color, not a design token. No tile has a `dark:` variant, although the plan's Article II row says "demo classes use tokens with `dark:` pairs" and its Accessibility section says "colors are unchanged". The slider demo is the precedent for the pairing pattern (`slider-custom.demo.html:4` uses `success-500` with `dark:…success-400`).
**Fix:** Pick tile and icon tokens that reach 3:1 in both themes, for example `bg-brand-700`, `bg-success-700`, `bg-warn-600` with a dark foreground (or the 700 tones with `text-surface-0`). Add a `dark:` pair to each entry in `tileColors`, the same way the other demos do.

### F-02 [minor] Some contract behavior is implemented but no test checks it

**Where:** `projects/medra/ui/src/lib/dock/dock.component.ts:331-336` (Space on links), `:177` (command on a `url` item), `:57` (`origin-top`) · NAV-038, NAV-020, plan Accessibility "Keyboard" (Article VI: "with a test or check for each")
**Problem:** No unit or E2E test covers these three behaviors:
- NAV-038 says a `url` item SHALL keep its command. NAV-038.S1 only clicks the `routerLink` item, and its `url` items have no command.
- The plan promises Space activation for link items. No test presses Space on an `<a>`.
- `position="top"` producing `origin-top` has no test (the E2E checks only `aria-orientation` at Top).

The code for all three is correct as written, and it matches the Steps pattern at `steps.component.ts:234`.
**Fix:** In a non-locked spec file (for example a new `dock-keys.spec.ts`, or `dock.component.spec.ts`), add three cases:
- Space on a `routerLink` item calls `strategy.navigate` and the command.
- Clicking a `url` item that has a command runs it.
- `position="top"` puts `origin-top` on every item.

### F-03 [minor] Basic demo does not use the `med-select-button` the plan names

**Where:** `projects/site/src/app/pages/docs/components/demos/dock-basic.demo.html:2-14` · T006, plan Summary "Docs"
**Problem:** The plan says Basic switches the position "with a `med-select-button`". The demo instead builds its own `role="group"` of `medButton`s with `aria-pressed`. It works and is accessible, but it reimplements a library component the plan chose, and other demos use `SelectButtonComponent` for this (`data-view-layout.demo.ts:3`).
**Fix:** Replace the button group with `<med-select-button>` bound to `position`, and check that the E2E role/name locators still match. Or record the deviation in the plan.

### F-04 [minor] `position` has no member TSDoc, so the API table row for it is blank

**Where:** `projects/medra/ui/src/lib/dock/dock.component.ts:215` · NAV-020, T005 ("rewritten TSDoc")
**Problem:** The generated `content/api/dock.json` shows `position | DockPosition | 'bottom'` with an empty description. The input's type changed in this change, and a reader of the API table cannot see the four values or the orientation each one sets. Newer components document each input (see `speed-dial.json`, e.g. `type`, `tooltipPosition`).
**Fix:** Add a one-line TSDoc to `position`, for example: "Screen edge the dock stands against: `bottom` (default) and `top` are horizontal rows, `left` and `right` vertical columns."

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `NAV-020` | `dock-layout.spec.ts:80,107,127,139,161` (S1–S5). T001 red and T004 green evidence. `medra coverage` 8/8. Default-host pattern for S2/S3. Real `focusin`/`focusout` with `relatedTarget` in S4. E2E checks orientation at all four positions (`dock-docs.spec.ts:52-66`) | met |
| `NAV-038` | `dock-links.spec.ts:97` (S1: five rendered, `href`/`target`, Router `href`, disabled button, ArrowRight over links, navigate plus command) and `:141` (S2: label text plus default side at each position with `tooltipPosition` unbound, then override). T002 red and T005 green evidence. E2E checks real tooltip placement above a bottom dock (`dock-docs.spec.ts:67-72`) | met |
| `NAV-039` | `e2e/site/dock-docs.spec.ts:15` (five TOC anchors, prose/demo/code counts, four positions, launched-item status, vertical docks, template tiles, labelled toolbar with arrow keys, Router navigation without reload). T003 red and T006 green evidence | met |
