# Review: fix-ui-visual-polish — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 2
**Reviewer:** reviewer agent
**Date:** 2026-12-03

## Summary

Round 2 resolves all blocking layout and logic findings from Round 1 (`F-01`–`F-04`) across the codebase and rebuilt site (`projects/site/dist/analog/public`, verified in Chromium), with CLI pre-checks reporting `Suite: green`, valid TDD evidence (`T001`–`T003`), and 4 additive-only test files with none weakened. `CarouselComponent` vertical `#viewport` now constrains to `18rem` (`288px`) with `8px` card spacing in `carousel-vertical.demo.html`, `GalleriaComponent`'s horizontal thumbnail strip eliminates its `8px` overflow via `box-content`, `OrderListComponent` expands item templates cleanly via `<div class="min-w-0 flex-1">`, and `StepsComponent` strips only standalone `block` without corrupting hyphenated or prefixed classes. Two minor portions of Round 1 `F-05` remain: `proposal.md` (`Impact` → `Code`) still lists untouched `carousel-templates.demo.html` while omitting several modified files, and targeted regression assertions remain absent for `paginator`, `avatar`, `progress-bar`, `image`/`image-preview`, `steps` token filtering, `galleria` stage `imageClass`, and `tree` `virtualScroll` indeterminate state.

## Findings

### F-01 [minor] `proposal.md` Impact file list still references untouched `carousel-templates.demo.html` and omits modified files

**Where:** `docs/changes/fix-ui-visual-polish/proposal.md:46`, `docs/changes/fix-ui-visual-polish/tasks.md:7-9` · T001–T002
**Problem:** Partially carried over from Round 1 `F-05`. While `tasks.md` `T002` and `proposal.md:9,18,25` now reference `projects/site/src/app/app.config.ts` and `tree-checkbox.demo.html`, `proposal.md:46` (`## Impact` → `Code`) still lists `carousel-templates.demo.html` (untouched) and omits `tree.component.ts`, `tree-node.component.ts`, `progress-bar.component.ts`, `projects/site/src/app/app.config.ts`, and `tree-checkbox.demo.html`. Similarly, `tasks.md:7,9` omits `carousel.component.spec.ts` and `galleria.component.spec.ts` in `T001` and `tree-checkbox.demo.html` in `T002`.
**Fix:** Update `docs/changes/fix-ui-visual-polish/proposal.md:46` to replace `carousel-templates.demo.html` with `projects/site/src/app/app.config.ts` and add `tree.component.ts`, `tree-node.component.ts`, `progress-bar.component.ts`, and `tree-checkbox.demo.html`; align `tasks.md:7,9` with the modified spec and demo files.

### F-02 [minor] Targeted regression assertions remain missing for several polish fixes and `tree` `virtualScroll` indeterminate path

**Where:** `projects/medra/ui/src/lib/paginator/paginator.component.spec.ts`, `projects/medra/ui/src/lib/avatar/avatar.component.spec.ts`, `projects/medra/ui/src/lib/progress-bar/progress-bar.component.spec.ts`, `projects/medra/ui/src/lib/image/image.component.spec.ts`, `projects/medra/ui/src/lib/image/image-preview.spec.ts`, `projects/medra/ui/src/lib/steps/steps.component.spec.ts`, `projects/medra/ui/src/lib/galleria/galleria.component.spec.ts`, `e2e/site/tree-docs.spec.ts` · T001–T003
**Problem:** Partially carried over from Round 1 `F-05`. Round 2 added unit assertions for `carousel` vertical `#viewport` (`carousel.component.spec.ts:289-290`), `galleria` `box-content` (`galleria.component.spec.ts:445-451`), `order-list` `.min-w-0.flex-1` (`order-list.component.spec.ts:1887-1888`), and `tree` recursive indeterminate styling (`tree.component.spec.ts:496-498`). However, no targeted unit or E2E assertions cover `PaginatorComponent` `transition-none` (`paginator.component.ts:166`), `AvatarComponent` `inline-flex align-middle shrink-0` (`avatar.component.ts:33`), `ProgressBarComponent` `duration-500 ease-out motion-reduce:transition-none` (`progress-bar.component.ts:63`), `ImageComponent` `size-full` (`image.component.ts:208`), `ImagePreviewComponent` `h-[90vh] w-[90vw]` (`image-preview.component.ts:38`), `StepsComponent` preserving `inline-block`/`sm:block` (`steps.component.ts:185-188`), `GalleriaComponent` passing `imageClass="h-full w-full object-cover"` (`galleria.component.ts:59`), or `TreeComponent` `virtualScroll` indeterminate `aria-checked="mixed"` (`tree.component.ts:155,186-192,436-455`).
**Fix:** Add unit assertions for the `paginator`, `avatar`, `progress-bar`, `image`, `image-preview`, `steps`, and `galleria` class bindings in their respective `.spec.ts` files, and add an interactive Playwright assertion in `e2e/site/tree-docs.spec.ts` (or unit helper coverage) exercising indeterminate checkbox state in `virtualScroll` mode.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `None` (fast track, empty `Capabilities`; proposal items 1–9 in `docs/changes/fix-ui-visual-polish/proposal.md:5-14`) | Items 2, 3, 6, 8, 9 carried from r1 (`paginator.component.ts:166`, `avatar.component.ts:33`, `image.component.ts:208`, `image-preview.component.ts:38`, `tree.tokens.ts:17`, `tree.component.ts:155,186-192,425-455`, `tree-node.component.ts:47,79-85,149-165`, `progress-bar.component.ts:63`, `app.config.ts:93-94`, `tree-checkbox.demo.html:1-2`, re-confirmed in Chromium); Round 2 resolves r1 `F-01`–`F-04` in source, specs, and rebuilt site (`projects/site/dist/analog/public` in Chromium: `carousel.component.ts:365-370` + `carousel-vertical.demo.html:10-22` + `carousel.component.spec.ts:289-290` give `288px` `#viewport` and `8px` slide gap; `galleria.component.ts:284` + `galleria.component.spec.ts:445-451` give `clientWidth === scrollWidth === 256` on 4-of-4 strip and `760px` full-width stage image; `order-list.component.ts:179-185` + `order-list.component.spec.ts:1887-1888` give `226px` full-width `justify-between` rows; `steps.component.ts:182-190` strips only standalone `block`; `tree.component.spec.ts:496-498` asserts indeterminate dash/classes); CLI pre-checks confirm `Suite: green`, valid TDD evidence (`T001`–`T003`), and 4 additive-only test files with none weakened. | met |
