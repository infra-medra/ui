# Review: document-rating-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 4 · minor 2
**Reviewer:** reviewer agent
**Date:** 2026-11-27

## Summary

All 13 PrimeNG parity sections, "On this page" `EXAMPLES` navigation, `.txt` prose fragments, demo components, and the Playwright spec `e2e/site/rating-docs.spec.ts` are implemented with zero library changes (`projects/medra/ui/` untouched) and a green unit suite (`npm test`). The verdict is `pass-with-findings` rather than `pass` because four major and two minor documentation/test defects should be addressed before archive, led by a duplicate `<h2>Half-star selection</h2>` heading rendered beneath `h2#example-half-star`, two mismatches between prose and code in the `Signal Forms` and `Template Driven` sections, and missing real-browser E2E assertions for `Vertical` (`class="flex-col"`) layout and six other demos.

## Findings

### F-01 [major] Duplicate `<h2>` heading rendered inside the Half Star section

**Where:** `projects/site/src/app/pages/docs/components/rating.page.ts:122-123` · `projects/site/src/content/docs/rating-allow-half.txt:1` · `T002`
**Problem:** `rating.page.ts` renders `<h2 id="example-half-star" ...>Half Star</h2>` immediately above `<app-prose class="mb-3 block" [content]="allowHalfContent" />`, while `rating-allow-half.txt` still begins with `## Half-star selection`. As verified in the prerendered HTML (`projects/site/dist/analog/public/docs/components/rating/index.html`) and Chromium `article h2` output (`["Examples","Import","Basic","Controlled","Number of Stars","Half Star","Half-star selection","Vertical",...]`), the page renders two consecutive `<h2>` headings for one section, unlike every other parity section.
**Fix:** Remove `## Half-star selection` and its trailing blank line from `projects/site/src/content/docs/rating-allow-half.txt` so `h2#example-half-star` is the section's sole heading.

### F-02 [major] `rating-signal-forms.txt` claims Rating exposes validation state, which `RatingComponent` does not implement

**Where:** `projects/site/src/content/docs/rating-signal-forms.txt:1` · `projects/site/src/app/pages/docs/components/demos/rating-signal-forms.demo.html:1-5` · `T002`
**Problem:** `rating-signal-forms.txt` states that `Rating` `"exposes disabled and validation state"`, whereas `RatingComponent` (`projects/medra/ui/src/lib/rating/rating.component.ts:190-200`) defines no `invalid` input, no `aria-invalid` attribute, and no invalid styling (`rating.styles.ts`). Browser inspection after submitting `app-rating-signal-forms-demo` confirmed `<med-rating>` keeps `class="inline-block"` and `aria-invalid: null`, while the error message comes solely from the host template's `@if (ratingForm.rating().invalid())`.
**Fix:** Update `projects/site/src/content/docs/rating-signal-forms.txt` to document accurately that `Rating` integrates with Angular Signal Forms via `[formField]` (including CVA disabled state) while reading validation state from the field signal in the host template.

### F-03 [major] `rating-template-driven.txt` claims `required` validation, which `rating-template-driven.demo.html` omits

**Where:** `projects/site/src/content/docs/rating-template-driven.txt:1` · `projects/site/src/app/pages/docs/components/demos/rating-template-driven.demo.html:2-5` · `T002`
**Problem:** `rating-template-driven.txt` states `"Rating implements ControlValueAccessor for Angular template-driven forms via [(ngModel)] and required validation."` However, `<med-rating name="rating" [(ngModel)]="rating" ariaLabel="Product rating" />` in `rating-template-driven.demo.html` omits `required` and `#ratingModel="ngModel"`, gating its error text on `submitted() && rating() === null` instead of Angular's `required` validator.
**Fix:** Add `required` and `#ratingModel="ngModel"` to `<med-rating>` in `projects/site/src/app/pages/docs/components/demos/rating-template-driven.demo.html` and check `@if (submitted() && ratingModel.invalid)` so the live example matches the prose.

### F-04 [major] `e2e/site/rating-docs.spec.ts` omits real-browser assertions for `Vertical` layout and six other parity demos

**Where:** `e2e/site/rating-docs.spec.ts:75-123` · `T001` · Constitution Article V
**Problem:** Constitution Article V requires real-browser verification for CSS/computed-layout behavior (`Vertical` via `class="flex-col"`, untested in `rating.component.spec.ts` as well) and pointer-geometry features (`Half Star` via `allowHalf`). `e2e/site/rating-docs.spec.ts` only exercises 6 of 13 demos (`Basic`, `Controlled`, `Number of Stars`, `ReadOnly`, `Disabled`, `Accessibility`), leaving `app-rating-vertical-demo`, `app-rating-allow-half-demo`, `app-rating-template-demo`, `app-rating-emoji-demo`, `app-rating-template-driven-demo`, `app-rating-reactive-forms-demo`, and `app-rating-signal-forms-demo` without demo-level assertions (manual Chromium checks during this review verified `Vertical` stacks in `flexDirection: "column"` and those demos function interactively).
**Fix:** Add Playwright assertions in `e2e/site/rating-docs.spec.ts` checking `app-rating-vertical-demo` computed `flexDirection === 'column'` and increasing button `top` coordinates, left-half click selection in `app-rating-allow-half-demo`, custom icon/glyph rendering in `app-rating-template-demo` and `app-rating-emoji-demo`, and submit/select validation updates across `app-rating-template-driven-demo`, `app-rating-reactive-forms-demo`, and `app-rating-signal-forms-demo`.

### F-05 [minor] Form validation error text uses `text-danger-500` (~3.70:1 contrast on white) without a `dark:` variant

**Where:** `projects/site/src/app/pages/docs/components/demos/rating-template-driven.demo.html:4` · `projects/site/src/app/pages/docs/components/demos/rating-reactive-forms.demo.html:4` · `projects/site/src/app/pages/docs/components/demos/rating-signal-forms.demo.html:4` · Constitution Article II & Article VI
**Problem:** The `text-xs` error labels use `text-danger-500` (`lab(55.4814 75.0732 48.8528)`, relative luminance `Y ≈ 0.234`, contrast `3.70:1` against `bg-surface-0` `#ffffff`), which falls short of WCAG 2.1 AA 4.5:1 for small text and omits a `dark:text-danger-400` override (unlike `projects/site/src/app/pages/docs/components/demos/file-upload-basic.demo.html:4`).
**Fix:** Change `text-danger-500` to `text-danger-600 dark:text-danger-400` in all three form demo templates.

### F-06 [minor] `rating-emoji.demo.html` `#cancelicon` omits a `dark:` class and `#onicon` lacks color styling

**Where:** `projects/site/src/app/pages/docs/components/demos/rating-emoji.demo.html:2-10` · Constitution Article II
**Problem:** `#officon` sets `text-surface-300 dark:text-surface-600`, while `#cancelicon` uses `text-surface-400` without `dark:text-surface-500` (diverging from `RatingComponent`'s default clear icon in `rating.component.ts:219`). In addition, `#onicon` uses monochrome `★` without a color token rather than emoji or warn-token styling.
**Fix:** Add `dark:text-surface-500` to the `#cancelicon` span (and optionally use emoji characters or `text-warn-500 dark:text-warn-400` on `#onicon`).

## Coverage

No delta specifications exist under `docs/changes/document-rating-parity/specs/` (`track: fast`, `Capabilities: None`; CLI pre-check `0/0 scenarios cited by a test`). Scope items from `docs/changes/document-rating-parity/proposal.md` are traced below:

| Requirement | Evidence | Status |
|---|---|---|
| `proposal.md` §Scope (13 parity sections, `.txt` prose, demos, `e2e/site/rating-docs.spec.ts`, zero library edits) | `T001` (`red` 2026-11-27), `T002` (`green` 2026-11-27), `medra suite` (`npm test` exit 0), Chromium verification of `/docs/components/rating` (`projects/site/dist/analog/public`) | met |
