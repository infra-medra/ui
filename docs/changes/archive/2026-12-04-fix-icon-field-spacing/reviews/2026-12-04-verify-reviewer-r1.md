# Review: fix-icon-field-spacing — verify

**Stage:** verify
**Verdict:** fail
**Counts:** critical 1 · major 1 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-12-04

## Summary

The implementation in `IconFieldIconDirective` (`[--icon-size:1rem]`) and `icon-field-sizes.demo.html` (`size-3.5` / `size-4` / `size-5`) satisfies the runtime styling and clearance behavior verified in `e2e/site/icon-field-docs.spec.ts`, and both change test files are strictly additive against `abb0287` (the 31 test files flagged by CLI pre-checks belong to prior uncommitted archived changes in the workspace). However, the unit test tagged `[ICO-003.S1]` in `projects/medra/ui/src/lib/icon-field/icon-field.component.spec.ts` violates Constitution Article XI because it tests a plain `<span>` instead of `<med-icon name="fa-solid fa-envelope" medIconFieldIcon />` and omits verification of `<med-icon>`'s `--icon-size` wiring and consumer `--icon-size` overrides.

## Findings

### F-01 [critical] Unit test for ICO-003.S1 tests a `<span>` instead of `<med-icon>` and omits icon size wiring

**Where:** `projects/medra/ui/src/lib/icon-field/icon-field.component.spec.ts:74-79` · ICO-003.S1 / Constitution Article XI / T001
**Problem:** Scenario `ICO-003.S1` specifies **Given** `<med-icon name="fa-solid fa-envelope" medIconFieldIcon />` inside `<med-icon-field>` and **Then** the `[medIconFieldIcon]` element carries `[--icon-size:1rem]` and renders the icon at `16px`. In `icon-field.component.spec.ts:10-13`, `HostComponent` renders `<span medIconFieldIcon id="left-icon" aria-hidden="true">S</span>` without importing `IconComponent`, and the test tagged `// @scenario ICO-003.S1` / `[ICO-003.S1]` asserts only `expect(icon.className).toContain('[--icon-size:1rem]')` on that `<span>`. Under Constitution Article XI ("Every test tagged with a scenario ID MUST assert each Given and Then clause of that scenario"), the tagged test neither exercises `<med-icon>` inside `<med-icon-field>` nor verifies that `<med-icon>` preserves its host classes (`inline-flex items-center justify-center shrink-0`) alongside `IconFieldIconDirective` and renders an `<i>` carrying `fa-solid`, `fa-envelope`, `size-[var(--icon-size,1.5rem)]`, and `text-[length:var(--icon-size,1.5rem)]`. (While `e2e/site/icon-field-docs.spec.ts:47-58` verifies the `16px` computed `fontSize` on `app-icon-field-basic-demo`, it is not tagged `[ICO-003.S1]` and does not assert `[--icon-size:1rem]`.)
**Fix:** Import `IconComponent` in `projects/medra/ui/src/lib/icon-field/icon-field.component.spec.ts`, add `<med-icon-field><med-icon name="fa-solid fa-envelope" medIconFieldIcon /><input type="text" /></med-icon-field>` (leaving `class` unset) to `HostComponent`, and update the `[ICO-003.S1]` test to assert that the `[medIconFieldIcon]` `<med-icon>` host carries `[--icon-size:1rem]` (and preserves `inline-flex`, `items-center`, `justify-center`, `shrink-0`) and renders `<i class="... fa-solid fa-envelope ... size-[var(--icon-size,1.5rem)] text-[length:var(--icon-size,1.5rem)]">`. Also tag or pair the real-browser `16px` assertion in `e2e/site/icon-field-docs.spec.ts:47-58` with `ICO-003.S1`.

### F-02 [major] Consumer `--icon-size` and `size-*` overrides on `[medIconFieldIcon]` lack unit coverage

**Where:** `projects/medra/ui/src/lib/icon-field/icon-field.component.spec.ts:74-80` · REQ ICO-003
**Problem:** `REQ ICO-003` specifies that `IconFieldIconDirective` sets `[--icon-size:1rem]` by default "unless overridden by consumer `size-*` or `--icon-size` classes". While `e2e/site/icon-field-docs.spec.ts:60-77` covers consumer `size-*` classes (`size-3.5`, `size-4`, `size-5`) via `icon-field-sizes.demo.html`, neither `icon-field.component.spec.ts` nor `e2e/site/icon-field-docs.spec.ts` tests that passing `class="[--icon-size:1.25rem]"` on `[medIconFieldIcon]` replaces `[--icon-size:1rem]` via `mergeClasses`, and `icon-field.component.spec.ts` has no test for consumer `size-*` overrides on `<med-icon medIconFieldIcon>`.
**Fix:** Add unit tests in `projects/medra/ui/src/lib/icon-field/icon-field.component.spec.ts` covering `<med-icon name="fa-solid fa-envelope" medIconFieldIcon class="[--icon-size:1.25rem]" />` (asserting `[--icon-size:1.25rem]` is present and `[--icon-size:1rem]` is removed) and `<med-icon name="fa-solid fa-envelope" medIconFieldIcon class="size-3.5" />` (asserting `<i>` resolves `size-3.5` and `text-[14px]` instead of `size-[var(--icon-size,1.5rem)]`).

### F-03 [minor] E2E verification skips trailing `position="right"` (`pr-9`) clearance and rendered icon box dimensions

**Where:** `e2e/site/icon-field-docs.spec.ts:47-58` · REQ ICO-003 / proposal.md
**Problem:** `proposal.md` cites both `pl-9` and `pr-9` clearance for `<med-icon medIconFieldIcon />`, and `icon-field-basic.demo.html:7-10` renders a second `<med-icon-field>` with `position="right"` and `pr-9`. However, `e2e/site/icon-field-docs.spec.ts:47-58` only evaluates `.first()` (`pl-9`) and only checks `fontSize === 16` without checking the trailing `pr-9` field or the icon's `16px` bounding box width/height.
**Fix:** In `e2e/site/icon-field-docs.spec.ts`, also assert `rect.width === 16` and `rect.height === 16` for the basic `med-icon i`, and measure `.nth(1)` (`position="right"` with `pr-9`) clearance (`(inputRect.right - paddingRight) - iconRect.left >= 6`).

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `ICO-003` | `projects/medra/ui/src/lib/icon-field/icon-field-icon.directive.ts:35` (`[--icon-size:1rem]`); `projects/site/src/app/pages/docs/components/demos/icon-field-sizes.demo.html:3,7,11` (`size-3.5`/`size-4`/`size-5`); `e2e/site/icon-field-docs.spec.ts:47-77` (browser `16px` / `14px` / `16px` / `20px` and clearance >= `5px`/`6px`); `tasks.md` T001 red (`exit 1`), T002 green (`exit 0`), T003 green (`exit 0`), `suite` (`npm test` exit 0); unit test `[ICO-003.S1]` in `projects/medra/ui/src/lib/icon-field/icon-field.component.spec.ts:74-79` tests a `<span>` instead of `<med-icon>` (F-01) and `--icon-size` override lacks test coverage (F-02) | partial |
