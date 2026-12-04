# Review: enhance-progress-bar-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 2 · minor 3
**Reviewer:** reviewer agent
**Date:** 2026-12-01

## Summary

Both requirements are implemented. All 8 scenarios are covered by new tests that assert every Given and Then clause. TDD evidence is complete, and no existing test was edited. The most important finding is F-01: with `valuePosition="inside"`, the `px-2` padding on the fill makes the fill at least 16px wide, so low values are drawn wider than they are and the inside label is clipped away. F-02: the contrast wording in the TSDoc and the Basic prose understates a measured failure. The default `primary` inside label is about 2.4:1 in light mode, and the docs page's first demo shows exactly that case.

## Findings

### F-01 [major] Inside position: the fill is not proportional at low values, and the label disappears

**Where:** `projects/medra/ui/src/lib/progress-bar/progress-bar.component.ts:151` · FBK-011
**Problem:** With `valuePosition="inside"`, `determinateFillClass` adds `px-2` to the fill. Tailwind preflight sets `box-sizing: border-box` (`node_modules/tailwindcss/preflight.css:12`), and a border-box element can never be narrower than its padding. So `[style.width.%]="0"` still renders a 16px colored fill, and every value narrower than 16px of track (for example 5% of a 300px bar) is drawn wider than it is. That breaks FBK-011's "size the fill proportionally" for those values, and the bar contradicts its own `aria-valuenow="0"`. The fill's content box is 0 wide in that range. The label is a `truncate` flex item, so its min-width is 0 and it shrinks to nothing. The TSDoc promises the value is shown "inside the fill", but at low values no text appears. No unit or E2E test covers `inside` at a low value.
**Fix:** Move the horizontal padding from the fill onto the inside label span (`px-2` in `insideLabelClass`), so the fill width comes only from `clampedValue()`. Then say in the TSDoc and the Basic prose that the inside label is hidden while the fill is narrower than the text. Add a check to the E2E spec, which is a new file and can be extended: a bar with `[value]="0"`, `showValue` and `valuePosition="inside"` should have a fill whose bounding width is 0.

### F-02 [major] Inside-label contrast guidance understates a measured AA failure in the default severity

**Where:** `projects/medra/ui/src/lib/progress-bar/progress-bar.component.ts:51-52`, `projects/site/src/content/docs/progress-bar-basic.txt:3-4`, `projects/site/src/app/pages/docs/components/demos/progress-bar-basic.demo.html:1` · FBK-011, plan "Accessibility"
**Problem:** The TSDoc says small text on a mid-tone fill "can fall short of WCAG AA contrast", and the Basic prose says the label "has less contrast". The light-mode pairs actually shipped measure as follows. These are computed from the Tailwind oklch tokens that `tailwind-theme-medraui.css` maps to `brand`, `info` and so on.
- White text, below 3:1: `primary` (teal-500) 2.42:1, `info` (sky-500) 2.71:1, `success` (green-500) 2.22:1.
- White text, below AA 4.5:1: `danger` 3.82:1 and `help` 4.12:1.
- Passing: `secondary` 4.77:1, `contrast` 20.2:1, and `warn` with dark text 9.4:1.

In dark mode every severity passes, at 6.9:1 or more with `text-surface-950`. So the default severity fails AA, and even the 3:1 large-text threshold, in light mode, and the Basic demo, the first example on the page, shows that combination. "Can fall short" reads as an edge case, but it is the default.
**Fix:** Make the wording match the measurement. In the TSDoc and the Basic prose, say that in light mode the white inside label falls below WCAG AA on the `primary`, `info`, `success`, `help` and `danger` fills, including the default. Alternatively, amend the plan to use `text-surface-950` on those light fills, which computes to roughly 8:1 or better on teal-500, sky-500 and green-500, and update the TSDoc to match.

### F-03 [minor] Color docs ask for a color that "contrasts with the label text" without saying what that text is, and the demo fails in dark mode

**Where:** `projects/site/src/content/docs/progress-bar-color.txt:2`, `projects/site/src/app/pages/docs/components/demos/progress-bar-color.demo.html:1-7`, `projects/medra/ui/src/lib/progress-bar/progress-bar.component.ts:157`
**Problem:** When `color` is set, the inside label still takes its color from `INSIDE_TEXT_CLASS[severity]`. For the default `primary`, that is white in light mode and `surface-950` in dark mode. The docs never say this, so the advice can't be followed, and a single fixed `color` cannot contrast with text that changes between modes. The page's own demo (`#7c3aed`) measures 5.70:1 with white text in light mode but 3.49:1 with zinc-950 text in dark mode, which is below AA.
**Fix:** In the Color prose, say that the inside label keeps the severity's text color (white in light mode, dark in dark mode) and that `valueClass` sets a fixed text color for a custom fill. In the demo, add `valueClass="text-white"`, which gives 5.70:1 in both modes, and mention it in the TSDoc of `color`.

### F-04 [minor] `INSIDE_TEXT_CLASS` comment is wrong for `contrast` and `color`, and the map is not where the plan puts it

**Where:** `projects/medra/ui/src/lib/progress-bar/progress-bar.component.ts:22-36` · plan Summary
**Problem:**
- **The comment.** It says "The fills are 500-level in light mode and 400-level in dark mode". `contrast` is `bg-surface-950 dark:bg-surface-0` (`button.styles.ts:100`), and when `color` is set there is no severity fill at all. The label colors chosen for `contrast` are correct (20.2:1 and 19.9:1); only the rationale is wrong.
- **The location.** The plan puts this map in `progress-bar.styles.ts` as `PROGRESS_BAR_INSIDE_TEXT_CLASS`, next to the other style maps, but it is a private `INSIDE_TEXT_CLASS` constant in the component.
**Fix:** Reword the comment: "500-level in light mode and 400-level in dark mode, except `contrast`, which is near-black in light mode and white in dark mode; with `color` set, the severity's text color still applies." Move the map to `progress-bar.styles.ts` as `PROGRESS_BAR_INSIDE_TEXT_CLASS`, as the plan says, or record the deviation in the plan.

### F-05 [minor] Accessibility prose lacks the below-position advice the plan promises, and overstates `aria-valuenow`

**Where:** `projects/site/src/content/docs/progress-bar-accessibility.txt:1-4` · plan "Accessibility", FBK-018
**Problem:** The plan says "the Basic and Accessibility prose recommend the default `below` position when the value must be read reliably". The Accessibility prose doesn't mention label position or contrast. It also says the value "is exposed through `aria-valuenow` from 0 to 100, whether or not `showValue` is set". That is true only in `determinate` mode, because the component omits `aria-valuenow` in `indeterminate` mode (`progress-bar.component.ts`, the `[attr.aria-valuenow]` binding).
**Fix:** Add the below-position and contrast recommendation to the Accessibility prose (see F-02), and make the value sentence specific to determinate mode ("In determinate mode its value is exposed through `aria-valuenow`…").

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `FBK-011` | S1–S7 in `projects/medra/ui/src/lib/progress-bar/progress-bar-parity.spec.ts:79-141`, plus untagged inside-template, indeterminate-inside and indeterminate-color cases. T001 red, T003 green. Edge case in F-01. | met |
| `FBK-018` | S1 in `e2e/site/progress-bar-docs.spec.ts:18-19`: 9 TOC links and `h2` anchors, prose and code-block counts, and per-section behavior checks. T002 red, T004 green. | met |
