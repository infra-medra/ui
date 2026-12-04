# Review: enhance-breadcrumb-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 1 · minor 6
**Reviewer:** reviewer agent
**Date:** 2026-12-01

## Summary

All three requirements (NAV-013, NAV-014, NAV-034) are implemented and covered: 8/8 scenarios are cited by tests, TDD evidence is red-then-green for T001–T004, and no locked test was weakened. The `isActive: () => false` wrapper gives a stronger guarantee than the plan's `routerLinkActiveOptions: { exact: true }`, which would still mark a link current on its own route. The plan text (Summary and D-02) still describes the abandoned approach and must be updated before archive. That is the only major finding. The minor findings cover a provider scope that reaches consumer templates, an undocumented ordering between the directive's click and `itemSelect`, a unit focus-ring assertion too weak to catch the regression it was meant to catch, docs precision about item `class`, focus loss in the Collapsed demo, and a likely library-wide ring-width drop that needs a backlog entry.

## Findings

### F-01 [major] Plan Summary and D-02 still describe `exact: true` instead of the shipped strategy wrapper

**Where:** `docs/changes/enhance-breadcrumb-parity/plan.md` (Summary, first two `routerLink` bullets; D-02 Choice) · NAV-013, T003
**Problem:** The plan says the directive gets a `MenuItem` "with `routerLinkActiveOptions: { exact: true }`" and that "its route only ever matches as a prefix, never exactly". It also records D-02 as "forcing an exact active match". The code instead provides a component-level `MED_MENU_LINK_STRATEGY` wrapper whose `isActive` always returns `false` (`breadcrumb.component.ts:174-183`), and builds `menuItem` without `routerLinkActiveOptions` (`breadcrumb.component.ts:463-471`). The deviation meets the spec's guarantee ("such a link SHALL never carry `aria-current`") and goes further. The plan's premise is false: a non-last item can link to the current URL. The untagged test "never marks a routerLink item current, even on its own route" (`breadcrumb-parity.spec.ts:830-840`) is exactly that case, and `exact: true` would make `MenuRouterLinkDirective.active()` true and add `aria-current="page"` and `text-brand-600` there. So the behavior is correct, but the recorded decision is wrong, and archive harvests decisions from the plan.
**Fix:** Update the plan's Summary bullets and D-02 Choice/Rationale: the breadcrumb provides `MED_MENU_LINK_STRATEGY` through a factory that wraps the parent strategy (`skipSelf`) with `isActive: () => false`, and resolves to `null` without a parent so the directive throws its configuration error. Record why `exact: true` was rejected (a link to the current route would still be marked current).

### F-02 [minor] Strategy override is in `providers`, so it reaches consumer `#item` / `#separator` templates

**Where:** `projects/medra/ui/src/lib/breadcrumb/breadcrumb.component.ts:255` · NAV-013
**Problem:** `providers` on a component are visible to its content children as well as its view. The `#item` and `#separator` templates are declared by the consumer as content of `<med-breadcrumb>`, and Angular resolves an embedded view's DI from its declaration point. So any `MED_MENU_LINK_STRATEGY` consumer inside those templates, such as an inline menu or tab menu with `routerLink` items (a plausible "collapsed levels" dropdown), gets the breadcrumb's wrapper and loses its active state and `aria-current`. Only the breadcrumb's own `<a medMenuRouterLink>`, which is in the component's view, needs the override.
**Fix:** Move the provider to `viewProviders: [{ provide: MED_MENU_LINK_STRATEGY, useFactory: breadcrumbLinkStrategy }]`. `skipSelf` still reaches the parent strategy. Optionally add an untagged test with an `#item` template that hosts a `medMenuRouterLink` on an active route and expects `aria-current="page"` on it.

### F-03 [minor] On `routerLink` items, `itemSelect` fires after navigation and cannot cancel it; this is undocumented

**Where:** `projects/medra/ui/src/lib/breadcrumb/breadcrumb.component.ts:299-305`, `projects/medra/ui/src/lib/menu/menu-router-link.directive.ts:74-88` · NAV-013
**Problem:** Angular registers directive host listeners in `createDirectivesInstances` during `ɵɵelementStart`, before the template's own `ɵɵlistener` (confirmed in `@angular/core` 21.2.25, `_debug_node-chunk.mjs:14187-14211`, `5111-5115`). So `MenuRouterLinkDirective.onClick` calls `preventDefault()` and `strategy.navigate()` first, and then the template `(click)` emits `itemSelect` with an event already `defaultPrevented`. On `url` items, a consumer can still cancel navigation with `preventDefault()` in `itemSelect`, as the Collapsed demo does. On `routerLink` items they cannot, and the directive's `event.defaultPrevented` guard never sees the consumer's call. The spec only requires emission, so NAV-013 is met, but the asymmetry is not stated in the TSDoc, the type doc or `breadcrumb-router.txt`.
**Fix:** Document in the class TSDoc (the **Links** paragraph) and in `breadcrumb-router.txt` that for `routerLink` items `itemSelect` is a notification emitted after the Router navigation starts, and that items whose click must be intercepted should use `url` (or no link). Alternatively, if vetoing is wanted, emit `itemSelect` before the directive runs, but that is a behavior change needing a spec update.

### F-04 [minor] NAV-013.S4 unit test passes on the exact regression it should catch

**Where:** `projects/medra/ui/src/lib/breadcrumb/breadcrumb-parity.spec.ts:760-765` · NAV-013.S4, T001
**Problem:** The test accepts any class starting with `focus-visible:ring`. With the original `focus-visible:ring-(--focus-ring-width)`, tailwind-merge drops the width as a conflict with `focus-visible:ring-brand-500`. I reproduced this with the repo's `extendTailwindMerge` config: the old string merges to `... focus-visible:ring-offset-(--focus-ring-offset) focus-visible:ring-brand-500 ...` with no width class. Yet `ring-offset-*` and `ring-brand-500` still satisfy the filter, and no box-shadow renders. The real-browser guard is the E2E (`e2e/site/breadcrumb-docs.spec.ts:626-627`, computed `box-shadow` not `none`), so Article V holds and the scenario is covered. But the unit test cannot fail for a missing ring width.
**Fix:** In a new untagged case (the tagged file is locked; or with `--allow-test-edit` and a reason), assert that the link's classes contain the width utility `focus-visible:ring-(length:--focus-ring-width)` as well as a ring color. Asserting `mergeClasses` output directly for the link base would also work.

### F-05 [minor] Item `class` replaces only the unprefixed color; `hover:` and `dark:` defaults still win

**Where:** `projects/medra/ui/src/lib/breadcrumb/breadcrumb.component.ts:229-230` (TSDoc), `breadcrumb.types.ts:498`, `projects/site/src/content/docs/breadcrumb-template.txt:4-5` · NAV-013
**Problem:** The TSDoc says the item `class` "can replace a default color or weight". With the repo's merge config, `mergeClasses(LINK_CLASS, 'text-brand-600')` keeps `hover:text-surface-700`, `dark:text-surface-400` and `dark:hover:text-surface-200`. So the custom color is lost on hover and in dark mode. On the current item, `'text-brand-600'` keeps `dark:text-surface-50`. This is correct tailwind-merge semantics and Article II leaves the dark-mode pair to the consumer, but the docs overstate the override. The home-class test (`breadcrumb-parity.spec.ts:790-793`) only checks presence, so it does not show this.
**Fix:** In the TSDoc and type comment, state that a color override must also pass its `hover:` and `dark:` variants (for example `text-brand-600 hover:text-brand-700 dark:text-brand-400`). Optionally show this in a demo.

### F-06 [minor] Collapsed demo drops keyboard focus to `<body>` when the ellipsis is activated

**Where:** `projects/site/src/app/pages/docs/components/demos/breadcrumb-collapsed.demo.ts:125-142` · NAV-034
**Problem:** Activating "Show hidden levels" with Enter sets `expanded`. `items()` then no longer contains the ellipsis object, and `track row.item` destroys that `<li>`, including the focused `<a>`. Focus falls back to `<body>`, so a keyboard user must Tab again from the start of the page. Plan "Accessibility" says each interactive element's keyboard interaction is specified, and the docs page is meant to model the pattern. The E2E uses a mouse click, so it cannot see this.
**Fix:** After `expanded.set(true)`, move focus to the first revealed link ("Engineering"), for example through `afterNextRender` and a query in the demo host. Then mention in `breadcrumb-collapsed.txt` that focus moves to the first revealed level.

### F-07 [minor] Likely library-wide: `focus-visible:ring-(--focus-ring-width)` is dropped wherever it passes through `mergeClasses` with a ring color (follow-up, outside this change)

**Where:** for example `projects/medra/ui/src/lib/button/button.styles.ts:162` (merged in `button.directive.ts:107,134`), and 28 other uses of `ring-(--focus-ring-width)` under `projects/medra/ui/src/lib` · Article II, Article VI
**Problem:** The root cause fixed here, where tailwind-merge classifies an untyped `ring-(--var)` as a ring color, is generic. The reproduction above shows the width class removed whenever a `ring-<color>` follows it in the same merge. Components that build their focus ring this way and pass it through `mergeClasses` probably render no focus ring. This change correctly does not fix them (it would be scope creep), but nothing records the finding.
**Fix:** Add a backlog item in `roadmap/` to switch every `ring-(--focus-ring-width)` to `ring-(length:--focus-ring-width)`, or to register the token in `extendTailwindMerge`'s `ring-w` group in `utils/merge-classes.ts`. Add a shared test that asserts `mergeClasses` keeps the width.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `NAV-013` | `breadcrumb-parity.spec.ts:78` (S1), `:93` (S2), `:104` (S3), `:115` (S4, weak, see F-04; real-browser ring in `e2e/site/breadcrumb-docs.spec.ts:617-627`), `:158` (S5: href from strategy, navigate, `defaultPrevented`, `itemSelect`, no `aria-current`); untagged cases for missing strategy, own-route link, disabled/home `class`, default chevron `aria-hidden`; T001 red, T003 green | met |
| `NAV-014` | `breadcrumb-parity.spec.ts:123` (S1), `:133` (S2, all three rows' `current`/`home`); disabled-home and home-click behavior unchanged from the base template (`toRow` gives `text` + `aria-disabled` for a disabled home, `aria-label` only on home links); T001 red, T003 green | met |
| `NAV-034` | `e2e/site/breadcrumb-docs.spec.ts:16` (seven `h2#example-*` anchors in "On this page", prose/demo/code counts, each section's behavior including Tab focus ring and Router navigation without reload); T002 red, T004 green | met |
