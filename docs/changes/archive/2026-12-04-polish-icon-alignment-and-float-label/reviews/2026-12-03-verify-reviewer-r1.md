# Review: polish-icon-alignment-and-float-label — verify

**Stage:** verify
**Verdict:** fail
**Counts:** critical 2 · major 1 · minor 2
**Reviewer:** reviewer agent
**Date:** 2026-12-03

## Summary

Unit tests pass (`suite: green`, `ICO-001.S1..S3` covered in `icon.component.spec.ts` with `T001` locked `red` before `T002` `green`), and Chromium inspection of `projects/site/dist/analog/public` confirms `[--fa-display:inline-flex]` centering (`dy: 0`), `Checkbox` (`sm`/`default`/`lg`) glyph scaling, `FloatLabel` (`over`/`in`) clearances, and `DataTable` top frozen row alignment/opacity (`0px` gap, opaque `rgb(255, 255, 255)` cells). Verification fails on two critical issues: `IconComponent` emits `text-[length:var(--icon-size,1em)]` alongside `:root { --icon-size: 1.5rem; }` without overriding Font Awesome's unlayered `--fa-width: 1.25em`, so every `size-*`-sized `<med-icon>` lacking an explicit `text-*` class (`Button`, `SplitButton`, `DatePicker`, `InputNumber`, `DataTable` inline checkboxes, and `Rating` `sm`/`lg`) still renders at `24px` font size and `30px` width in Chromium; additionally, Constitution Article V is unmet because none of the Playwright E2E specs assert `<med-icon>` CSS/layout sizing or `FloatLabel`/`Checkbox` layout in a real browser. One major gap (`checkbox.component.spec.ts` has no assertions for `ICON_SIZE_CLASS`) and two minor findings (`leading-none` stripped by `tailwind-merge` in `IconComponent`, plus undocumented/untested `RatingComponent` half-star edits) remain. (Note: the diff against `abb0287` also includes uncommitted working-tree changes from prior archived changes such as `default-fontawesome-icons`, `fix-ui-visual-polish`, `redesign-docs-layout`, and `enhance-*-parity`; inspecting all 37 CLI-flagged test files confirmed they update Heroicons assertions or docs TOC parity from those prior changes rather than weakening tests here.)

## Findings

### F-01 [critical] `IconComponent` forces `24px` font-size and `30px` width on `size-*`-sized icons without `text-*` in real browsers

**Where:** `projects/medra/ui/src/lib/icon/icon.component.ts:161-168`, `projects/medra/ui/src/styles/tailwind-theme-medraui.css:207-209`, `projects/medra/ui/src/lib/data-table/data-table.component.ts:546,696,698`, `projects/medra/ui/src/lib/input-number/input-number.component.ts:53,58,87,90,102,114,119`, `projects/medra/ui/src/lib/split-button/split-button.component.ts:46,63`, `projects/medra/ui/src/lib/date-picker/date-picker.component.ts:171,180`, `projects/medra/ui/src/lib/rating/rating.styles.ts:35-39` · `ICO-001` / Proposal `Why` & `What Changes` / T002
**Problem:**
1. `IconComponent.fontIconClasses` (`icon.component.ts:164`) includes `text-[length:var(--icon-size,1em)]` together with `size-[var(--icon-size,1.5rem)]`, while `tailwind-theme-medraui.css:208` defines `:root { --icon-size: 1.5rem; }`. When callers pass `size-*` without a `text-*` font-size utility, `mergeClasses` replaces `size-[var(--icon-size,1.5rem)]` with `size-*` while retaining `text-[length:var(--icon-size,1em)]`, which resolves `:root`'s `--icon-size` to `1.5rem` (`24px`).
2. Font Awesome 7.3.1 CSS sets unlayered `width: var(--fa-width, 1.25em)` on `.fa-solid`/`.fa-regular`, overriding Tailwind v4 `@layer utilities` `size-*` widths (`width`) because `IconComponent` sets `[--fa-display:inline-flex]` without resetting `--fa-width`.

Inspecting `projects/site/dist/analog/public` in Chromium shows every `size-*`-sized icon without a `text-*` override renders at `fontSize: "24px"` and `width: 30px`:
- `app-button-sizes-demo` (`size-3.5`, `size-4`, `size-5`): all three icons compute `fontSize: "24px"`, `w: 30` (`h: 14`, `16`, `20`).
- `app-split-button-basic-demo` / `app-split-button-sizes-demo` (`size-4`) and `app-date-picker-basic-demo` (`size-4`): `fontSize: "24px"`, `w: 30`, `h: 16`.
- `app-input-number-buttons-demo` (`size-3` stacked / `size-3.5` horizontal/vertical): `fontSize: "24px"`, `w: 30`, `h: 12` / `14`, overflowing the `24px`-wide stacked strip.
- `app-data-table-selection-multiple-demo` (`data-table.component.ts:546,696,698`, `size-3` inside a `16px × 16px` `size-4` box): `fontSize: "24px"`, `w: 30`, `h: 12`.
- `app-rating-allow-half-demo` (`size-6`): `fontSize: "24px"`, `w: 30`, `h: 24` (`sm` `size-4` / `lg` `size-8` in `rating.styles.ts:36,38` likewise stay stuck at `24px` glyph size).
**Fix:** In `projects/medra/ui/src/lib/icon/icon.component.ts:161-168`, set `[--fa-width:auto]` (or override `--fa-width` so `size-*` controls width) and avoid applying `text-[length:var(--icon-size,1em)]` when `this.class()` overrides `size-*` without `text-*` (or pair matching `text-*`/`--icon-size` tokens on `DataTable` selection checkboxes, `InputNumber`, `SplitButton`, `DatePicker`, `Rating`, and `Button` icons so glyphs scale proportionally inside `12px`–`32px` boxes).

### F-02 [critical] Constitution Article V violation: CSS/layout-dependent `ICO-001` and `Checkbox`/`FloatLabel` layout lack real-browser Playwright assertions

**Where:** `e2e/site/button-docs.spec.ts`, `e2e/site/split-button-docs.spec.ts`, `e2e/site/checkbox-docs.spec.ts`, `e2e/site/float-label-docs.spec.ts`, `e2e/site/rating-docs.spec.ts` · `ICO-001` / Constitution Article V / `proposal.md` / T003
**Problem:** Constitution Article V requires real-browser verification for every layout- or CSS-dependent scenario (with no `Complexity Tracking` exemption), and `proposal.md:13,22` promises real-browser Playwright verification across key component docs pages. `ICO-001` (`specs/icon/spec.md:11,17`) relies on `[--fa-display:inline-flex]` and `inline-flex items-center justify-center` to override Font Awesome CDN CSS, and `T002` alters `Checkbox` icon scaling and `FloatLabel` `over`/`in` spacing. However, `T003` only added a real-browser layout/opacity regression test in `e2e/site/data-table-frozen.spec.ts:127-146`; the other five Playwright specs run in `T003` (`button-docs.spec.ts`, `split-button-docs.spec.ts`, `checkbox-docs.spec.ts`, `float-label-docs.spec.ts`, `rating-docs.spec.ts`) contain zero assertions on `<med-icon>` computed `display`, alignment, `fontSize`, or bounding box size, `Checkbox` `sm`/`default`/`lg` icon scaling, or `FloatLabel` `over`/`in` positions, which allowed `F-01` to pass `T003`.
**Fix:** Add Playwright real-browser layout assertions verifying computed `display`, alignment, `fontSize`, and bounding box dimensions on `<med-icon>` in `button-docs.spec.ts`, `split-button-docs.spec.ts`, and `checkbox-docs.spec.ts` (`app-checkbox-sizes-demo`), plus `FloatLabel` `variant="over"` and `variant="in"` label-to-input clearances in `float-label-docs.spec.ts`, rebuild `projects/site`, and re-run Playwright.

### F-03 [major] `checkbox.component.spec.ts` omits unit tests for `ICON_SIZE_CLASS` (`sm`, `default`, `lg`)

**Where:** `projects/medra/ui/src/lib/checkbox/checkbox.component.spec.ts:145-156` · Proposal `What Changes` / T002
**Problem:** `proposal.md:10,13` specifies updating `CheckboxComponent` `ICON_SIZE_CLASS` (`sm: 'size-2.5 text-[10px]'`, `default: 'size-3 text-xs'`, `lg: 'size-3.5 text-sm'`) and updating `checkbox.component.spec.ts`. `checkbox.component.spec.ts:145-156` only asserts the outer box classes (`size-4`, `size-5`, `size-6`) on `span[aria-hidden="true"]`, and no test in the file asserts `size-2.5`/`text-[10px]`, `size-3`/`text-xs`, or `size-3.5`/`text-sm` on the checked or indeterminate `<med-icon>`/`<i>` element.
**Fix:** Add unit tests in `projects/medra/ui/src/lib/checkbox/checkbox.component.spec.ts` asserting that checked (`fa-solid fa-check`) and indeterminate (`fa-solid fa-minus`) icons receive `size-2.5 text-[10px]`, `size-3 text-xs`, and `size-3.5 text-sm` for `size="sm"`, `"default"`, and `"lg"`.

### F-04 [minor] `leading-none` in `IconComponent.fontIconClasses` is silently stripped by `tailwind-merge`

**Where:** `projects/medra/ui/src/lib/icon/icon.component.ts:164` · `ICO-001`
**Problem:** `fontIconClasses` passes `'inline-flex items-center justify-center shrink-0 leading-none [--fa-display:inline-flex] text-[length:var(--icon-size,1em)] size-[var(--icon-size,1.5rem)]'` into `mergeClasses()`. Because `leading-none` precedes `text-[length:var(--icon-size,1em)]` (a `font-size` class), `tailwind-merge` removes `leading-none` from the resolved class string (confirmed via `tailwind-merge` and in Chromium where `leading-none` is absent from `i.className`).
**Fix:** Place `leading-none` after the `text-*` class (or use `text-[length:var(--icon-size,1em)]/none`) in `projects/medra/ui/src/lib/icon/icon.component.ts:164` so `leading-none` is retained on `<i>`.

### F-05 [minor] `RatingComponent` half-star alignment edit is undocumented in `proposal.md`/`tasks.md` and lacks a unit test

**Where:** `projects/medra/ui/src/lib/rating/rating.component.ts:95,167`, `projects/medra/ui/src/lib/rating/rating.component.spec.ts`, `docs/changes/polish-icon-alignment-and-float-label/proposal.md`, `docs/changes/polish-icon-alignment-and-float-label/tasks.md:9` · T002
**Problem:** `RatingComponent` (`rating.component.ts:95,167`) adds `inline-flex items-center` to the half-star clipping `<span>` in both `readonly` and interactive branches, and `T002`/`T003` `evidence green` lines run `rating.component.spec.ts` and `rating-docs.spec.ts`, yet `RatingComponent` is omitted from `proposal.md` (`What Changes`, `In scope`, `Impact`) and `tasks.md` `T002`'s task text. Moreover, `rating.component.spec.ts` has no test asserting `inline-flex` and `items-center` on the half-star overlay wrapper.
**Fix:** Document `RatingComponent` (`rating.component.ts` and `rating.component.spec.ts`) in `proposal.md` and `tasks.md` `T002` and add a unit assertion in `projects/medra/ui/src/lib/rating/rating.component.spec.ts` verifying `inline-flex` and `items-center` on the half-star overlay `<span>` (or revert the out-of-scope edit).

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `ICO-001` | `projects/medra/ui/src/lib/icon/icon.component.spec.ts:267,298,312` (`ICO-001.S1`–`S3`), `tasks.md` `T001` red (`d510f189...`) / `T002` green (`suite: green`), `projects/medra/ui/src/lib/icon/icon.component.ts:90,161-168`; unit tests and DOM classes pass, but real-browser `size-*` icon width/font-size fails in Chromium (`F-01`), real-browser E2E layout assertions are missing per Article V (`F-02`), and `leading-none` is stripped (`F-04`) | partial |
