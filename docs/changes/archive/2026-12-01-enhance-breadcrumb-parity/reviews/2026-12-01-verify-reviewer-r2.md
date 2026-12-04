# Review: enhance-breadcrumb-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-12-01

## Summary

Round 2 resolves r1's F-01 to F-05 in full, and the behavior part of F-06. F-07 is now recorded in `roadmap/roadmap-execucao.md` for a separate change. The link-level `BreadcrumbLinkScopeDirective` closes the provider leak that `viewProviders` could not. It keeps `routerLink` behavior intact: `skipSelf` reaches the app strategy without an `NG0200` cycle, and NAV-013.S5, the own-route case and the missing-provider error still pass. T005 went red before T006 went green, and no locked test was edited. One minor finding is left: the Collapsed docs section does not tell readers to move focus, and its code block shows only the HTML, so the keyboard-focus fix is invisible to anyone copying the pattern.

## Findings

### F-01 [minor] Collapsed docs omit the focus step that the demo now performs

**Where:** `projects/site/src/content/docs/breadcrumb-collapsed.txt:1-3`, `projects/site/src/app/pages/docs/components/breadcrumb.page.ts:21,138` · NAV-034, T006 (r1 F-06)
**Problem:** The demo now moves focus to the first revealed level in `afterNextRender` (`breadcrumb-collapsed.demo.ts`, `onSelect`), and `e2e/site/breadcrumb-collapsed.spec.ts` covers it. But the prose says only that the handler "calls `preventDefault()` and expands the trail". The section's code block is `breadcrumb-collapsed.demo.html?raw`, the template alone, so neither the `onSelect` handler nor the focus move appears on the page. A consumer who copies the pattern from the docs reproduces the focus loss that r1 F-06 reported. r1's fix asked for this mention in `breadcrumb-collapsed.txt`.
**Fix:** In `breadcrumb-collapsed.txt`, add that the handler moves focus to the first revealed level after rendering, because the focused ellipsis link is removed. Optionally show the handler's key lines, or the `.ts` file, in the section's code block.

## r1 findings re-checked

- **r1 F-01 (major), resolved.** `plan.md:12` and D-02 (`plan.md:98-99`) now describe the link-level wrapper whose `isActive` always returns `false`. They also list `exact: true` as a rejected alternative, with the reason that it would still mark a link to the current route.
- **r1 F-02 (minor), resolved.** `BreadcrumbLinkScopeDirective` (`a[medBreadcrumbLinkScope]`, not exported) provides the strategy on each router `<a>`.
  - **Leak:** the consumer's `#item` and `#separator` templates and the internal `#content` template are declared outside the `<a>`. Embedded views resolve DI from their declaration point, so none of them sees this provider.
  - **Test:** `breadcrumb-review.spec.ts:50-58` probes both rows, including the one rendered inside the router `<a>`, and uses an app strategy with `isActive: () => true`. The probes would get a different object if the wrapper leaked. This test was red at T005.
  - **No `NG0200` cycle:** `medMenuRouterLink` injects the token without flags and resolves the same element's provider. The factory's `skipSelf` then starts at the `<a>`'s parent, so it cannot resolve itself.
  - **`routerLink` behavior holds:** NAV-013.S5 (`breadcrumb-parity.spec.ts:158`), the own-route case (`:186`) and the missing-provider error (the factory still returns `null`) pass in the green suite. `build:ui` and `build:site` are green in T006, so the non-exported directive compiles in the library build.
- **r1 F-03 (minor), resolved.** The class TSDoc (**Links** paragraph) and `breadcrumb-router.txt:5-7` now state that `preventDefault()` in `itemSelect` does not cancel a `routerLink` navigation, and point to a `url` item when the handler needs to decide.
- **r1 F-04 (minor), resolved.** `breadcrumb-review.spec.ts:61-66` requires `focus-visible:ring-(length:--focus-ring-width)` together with `focus-visible:ring-brand-500`. It would fail on the untyped `ring-(--focus-ring-width)` that tailwind-merge drops.
- **r1 F-05 (minor), resolved.** The TSDoc and `breadcrumb-template.txt:4-6` now say a plain class replaces the matching default, and the `hover:` and `dark:` variants stay unless set.
- **r1 F-06 (minor), behavior resolved, docs open (see F-01 above).** `afterNextRender` focuses `querySelectorAll('a')[1]`, which is "Engineering" once expanded. It is scoped to the demo host and covered by the keyboard E2E (`breadcrumb-collapsed.spec.ts:6-13`).
- **r1 F-07 (minor), recorded out of scope.** `roadmap/roadmap-execucao.md` now has a pending item, in Portuguese as `roadmap/` allows. It asks for an audit of the other `ring-(--focus-ring-width)` uses and a computed `box-shadow` E2E.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `NAV-013` | Carried from r1 (`breadcrumb-parity.spec.ts:78`, `:93`, `:104`, `:115`, `:158`, plus untagged cases). Re-checked after the T006 refactor: S5 and the own-route case pass with the link-level strategy. Ring width is now asserted at `breadcrumb-review.spec.ts:61`, and the no-leak check is at `breadcrumb-review.spec.ts:50`. T005 red, T006 green | met |
| `NAV-014` | Carried from r1 (`breadcrumb-parity.spec.ts:123`, `:133`). The template context is unchanged in r2 | met |
| `NAV-034` | `e2e/site/breadcrumb-docs.spec.ts:16`, carried from r1 and re-run green in T006; keyboard focus in Collapsed at `e2e/site/breadcrumb-collapsed.spec.ts:6`. Prose gap in F-01 | met |
