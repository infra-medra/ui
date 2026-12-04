# Review: default-fontawesome-icons — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 1 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-12-03

## Summary

All five findings from round 1 (`F-01`–`F-05`) are resolved: `projects/site/src/content/docs/icon-intro.txt` is now in English and updated for Font Awesome 7.3.1, `T009` records a full passing run of all 460 site Playwright tests across 135 files with zero `[med-icon]` warnings, all round-1 vacuous assertions and stale API/doc defaults were corrected, and `npm test` (`suite: green`) passes with 5/5 scenarios covered in `icon.component.spec.ts`. Full round-2 inspection passes all requirements (`ICO-001`, `ICO-002`) and Constitution Articles I–XII, with one major finding for three remaining vacuous negative assertions in unit specs (`tree.component.spec.ts`, `paginator.component.spec.ts`, `toast-parity.spec.ts`) and one minor finding for residual Heroicons names in TSDoc comments and non-default test titles/fixtures.

## Findings

### F-01 [major] Remaining vacuous negative assertions still query legacy Heroicons names

**Where:** `projects/medra/ui/src/lib/tree/tree.component.spec.ts:615`, `projects/medra/ui/src/lib/paginator/paginator.component.spec.ts:707`, `projects/medra/ui/src/lib/toast/toast-parity.spec.ts:154` · ICO-001 / T006
**Problem:** Three negative unit assertions still check removed Heroicons default names that the components no longer emit, so each assertion passes even if the component unexpectedly renders its Font Awesome default:
1. `tree.component.spec.ts:615` asserts `expect(fixture.nativeElement.querySelector('med-icon[name="chevron-down"]')).toBeNull()`, whereas `tree.component.ts:178` and `tree-node.component.ts:71` render the default toggler as `<med-icon name="fa-solid fa-chevron-down" ... />`.
2. `paginator.component.spec.ts:707` (`NAV-033.S2`) asserts `expect(icons).not.toContain('chevron-down')`, whereas `paginator.component.ts:333` sets `dropdownIcon = input('fa-solid fa-chevron-down')`.
3. `toast-parity.spec.ts:154` (`OVL-033.S1`) asserts `expect(warnedIcons()).not.toContain('information-circle')`, referencing the removed `MESSAGE_SEVERITY_ICON.info` Heroicons name (`message.styles.ts:24` now sets `'fa-solid fa-circle-info'`, which as a `fa-` CSS font class also never emits a `[med-icon]` console warning).
**Fix:** Update `tree.component.spec.ts:615` to query `'med-icon[name="fa-solid fa-chevron-down"]'`, update `paginator.component.spec.ts:707` to `expect(icons).not.toContain('fa-solid fa-chevron-down')`, and in `toast-parity.spec.ts:151-154` assert `expect(icon.querySelector('i.fa-circle-info')).toBeNull()` alongside `expect(warnedIcons()).toEqual(['star'])` (or pass `'fa-solid fa-star'` and assert `i.fa-star` is present while `i.fa-circle-info` is absent).

### F-02 [minor] Residual Heroicons names in TSDoc comments and Accordion/Breadcrumb specs

**Where:** `projects/medra/ui/src/lib/breadcrumb/breadcrumb.component.ts:56,70`, `projects/medra/ui/src/lib/overlay-badge/overlay-badge.component.ts:18`, `projects/medra/ui/src/lib/breadcrumb/breadcrumb.component.spec.ts:136,150`, `projects/medra/ui/src/lib/accordion/accordion.component.spec.ts:31-32,234-242` · ICO-001 / T005 / T006
**Problem:** Two TSDoc comments and two spec files still reference legacy Heroicons names:
1. `breadcrumb.component.ts:56,70` documents the `home` default as `'home'` and the default separator as `chevron-right`, whereas lines 135 and 150 render `'fa-solid fa-chevron-right'` and `'fa-solid fa-house'` (`breadcrumb.component.spec.ts:136,150` titles also say `"home"` while line 146 asserts `'fa-solid fa-house'`).
2. `overlay-badge.component.ts:18` TSDoc example still shows `<med-icon name="bell" />`.
3. `accordion.component.spec.ts:31-32,234-242` binds `expandIcon = 'chevron-down'` and `collapseIcon = 'chevron-down'` in `HostComponent` with test title `'defaults both to chevron-down and rotates the collapsed icon'` and queries `.querySelector('svg')!`, exercising an unregistered placeholder `<svg>` rather than `AccordionComponent`'s actual `'fa-solid fa-chevron-down'` `<i>` defaults (`accordion.component.ts:55-56`).
**Fix:** Update the TSDoc comments in `breadcrumb.component.ts:56,70` (`'fa-solid fa-house'`, `'fa-solid fa-chevron-right'`) and `overlay-badge.component.ts:18` (`'fa-regular fa-bell'`), update `breadcrumb.component.spec.ts:136,150` titles to `'fa-solid fa-house'`, and update `accordion.component.spec.ts` to test `'fa-solid fa-chevron-down'` defaults rendering `<i>` elements instead of `'chevron-down'` placeholder `<svg>`s.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `ICO-001` | `projects/medra/ui/src/lib/icon/icon.component.spec.ts:267,293,307` (`ICO-001.S1..S3`), `projects/medra/ui/src/lib/icon/icon.component.ts`, migrated component templates/inputs across `projects/medra/ui/src/lib/`, `projects/site/` & `projects/showcase/`, `tasks.md` `T001`–`T009` (including `npx playwright test --project=site --workers=2 --reporter=list` exit 0: 460 passed across 135 files, 0 `[med-icon]` warnings), `npm test` (`suite: green`), and round-1 `F-01`–`F-05` verified resolved | met |
| `ICO-002` | `projects/medra/ui/src/lib/icon/icon.component.spec.ts:327,350` (`ICO-002.S1..S2`), `projects/medra/ui/src/lib/icon/icon-registry.ts`, `projects/medra/ui/src/lib/icon/icon.component.ts`, `projects/medra/ui/src/public-api.ts` & `package.json` (`heroicons` and `hero*Icons` removed), `tasks.md` `T002`/`T004`, `npm test` (`suite: green`) | met |
