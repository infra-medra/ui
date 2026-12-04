# Review: redesign-home-landing — verify

**Stage:** verify
**Verdict:** fail
**Counts:** critical 1 · major 2 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-12-04

## Summary

The redesigned landing page renders its eight sections, live `@medra.dev/ui` Workspace controls, copy bar, and zero-overflow responsive layout cleanly with `4 passed` Playwright specs, `npm run build:site` passing, and a green `medra suite` (`npm test` exit 0). However, verification fails because all six primary `Get started` and `Browse components` CTA links on `/` target nonexistent AnalogJS routes (`/docs/getting-started` and `/docs/components`) that render an empty content outlet when clicked, and `e2e/site/home.spec.ts` asserts those broken `href` strings without clicking them. In addition, the landing page's `Dark mode` `ToggleSwitch` is unsynchronized with `SiteHeader` and has no accessible name, both radiogroups lack `aria-label`, and multiple `brand-600`/`success-600` light-mode pairings fall below WCAG 2.1 AA contrast (`4.5:1`). (The 33 pre-existing modified test files flagged vs `diff_base: abb0287` come from uncommitted archived changes `113`–`124` in the working tree; `e2e/site/home.spec.ts` itself matches its T001 red snapshot hash with no weakening.)

## Findings

### F-01 [critical] Primary CTA links target nonexistent routes (`/docs/getting-started` and `/docs/components`)

**Where:** `projects/site/src/app/pages/index.page.ts:110,114,795,828,877,886` · `e2e/site/home.spec.ts:20-21` · REQ `HOM-001` (`HOM-001.S1`)
**Problem:** Six primary navigation links on `/` point to `/docs/getting-started` (`Get started` at line 110, `Start exploring` at line 828, `Read the getting started guide` at line 877) and `/docs/components` (`Browse components` at lines 114 and 886, `Browse all {{ totalComponents }} components` at line 795). Neither route exists in the AnalogJS file router (`projects/site/src/app/pages/` defines `/docs`, `/docs/getting-started/{introduction,installation,quick-start,icons}`, `/docs/foundations/[slug]`, and `/docs/components/<slug>`, confirmed in the built router manifest in `projects/site/dist/client/assets/index-*.js` and `projects/site/dist/analog/public/docs/`). Clicking either hero CTA in Chromium against the built site lands inside `DocsLayout` with only the sidebar and zero content (`h1` count `0`), while `e2e/site/home.spec.ts:20-21` asserts the broken `href` values without navigating to them (violating `HOM-001.S1` and Constitution Article XI).
**Fix:** Point the Getting Started links (`lines 110, 828, 877`) to `/docs` (matching `SiteHeader` in `projects/site/src/app/shell/site-header.ts:105-108`) and the Components links (`lines 114, 795, 886`) to `/docs/components/button` (or add `docs/getting-started/index.page.ts` and `docs/components/index.page.ts` landing routes), then update `e2e/site/home.spec.ts:20-21` via `--allow-test-edit` to assert valid routes and verify click-through navigation renders non-empty docs pages.

### F-02 [major] Dark mode `ToggleSwitch` is out of sync with `SiteHeader` and has no accessible name

**Where:** `projects/site/src/app/pages/index.page.ts:315-319,931-938,962-973` · `proposal.md`, `tasks.md` T002, Constitution Article VI
**Problem:** `Home` tracks its own local `isDark` signal (`line 931`) instead of sharing state with `SiteHeader` (`projects/site/src/app/shell/site-header.ts:102,131-139`). In Chromium against the built site, toggling the hero `Dark mode` switch sets `.dark` on `<html>` while the header button continues reading `"Dark mode"`, and clicking the header's `"Dark mode"` button leaves the landing-page switch unchecked (`false`). Moreover, `ariaLabel="Toggle dark mode"` at `line 318` (and `line 250`) is ignored because `ToggleSwitchComponent` (`projects/medra/ui/src/lib/toggle-switch/toggle-switch.component.ts:63-73`) accepts `inputId`, not `ariaLabel`; because the dark-mode switch at `line 315` is not wrapped in a `<label>`, its `<input type="checkbox" role="switch">` has `aria-label: null` and `id: null` (failing Constitution Article VI).
**Fix:** Introduce a shared root `ColorSchemeService` (initialized hydration-safely in `afterNextRender`) consumed by both `SiteHeader` and `Home` so both toggles stay in sync, remove the unused `ariaLabel` attributes on `med-toggle-switch`, pair the Dark mode switch with a `<label for="home-dark-mode">` via `[inputId]="'home-dark-mode'"` (or wrap it in a `<label>`), and cover bidirectional dark-mode sync and accessible naming in `e2e/site/home.spec.ts`.

### F-03 [major] Unlabeled radiogroups and WCAG 2.1 AA contrast failures (< 4.5:1)

**Where:** `projects/site/src/app/pages/index.page.ts:91,167,212-217,356,648,679,733,746,790,820,829` · Constitution Article VI
**Problem:**
1. Both `<med-rating>` (`line 167`, `RatingComponent` in `projects/medra/ui/src/lib/rating/rating.component.ts:221-226`) and `<med-select-button>` (`lines 212-217`, `SelectButtonComponent` in `projects/medra/ui/src/lib/select-button/select-button.component.ts:57,96`) omit `ariaLabel`, leaving both `role="radiogroup"` elements with `aria-label: null` next to unlinked `<span>` headings (`lines 168, 211`).
2. Measured against the compiled Tailwind v4 palette tokens (`teal-500` `#00baa7`, `teal-600` `#009588`, `sky-600` `#0084cc`, `green-600` `#00a544`), multiple elements fail WCAG 2.1 AA `4.5:1` contrast: `bg-brand-600 text-white` on the interactive `Start exploring` card (`line 829`) and `New` badge (`line 91`) yields **3.71:1**; `bg-gradient-to-r from-brand-600 to-info-600 hover:from-brand-500 hover:to-info-500` with `text-white` on `Gradient CTA` (`line 733`) yields **3.71:1–4.06:1** and drops to **2.45:1** at `brand-500` on hover; `text-brand-600` on light `bg-surface-0` for the interactive `Explore` links (`line 820`) and `text-xs` section eyebrows (`lines 356, 679, 746, 790`) yields **3.71:1**; and `text-success-600` on `bg-surface-0` in the Light `AA ✓` contrast swatch (`line 648`) yields **3.25:1**.
**Fix:** Pass `ariaLabel="Rating"` to `<med-rating>` (`line 167`) and `ariaLabel="Plan"` to `<med-select-button>` (`line 212`), and replace `brand-600`/`info-600`/`success-600` on white-text fills and small light-surface text with `brand-700` (**5.43:1**), `info-700` (**5.90:1**), and `success-700` (**5.00:1**), keeping the `Gradient CTA` hover stops at `700`/`800`.

### F-04 [minor] Incomplete scenario assertions in `e2e/site/home.spec.ts` and minor Section 5 / helper drift

**Where:** `e2e/site/home.spec.ts:19-63`, `projects/site/src/app/pages/index.page.ts:702,725,911,945` · `proposal.md`, `HOM-001.S1`, Constitution Article XI
**Problem:**
1. `e2e/site/home.spec.ts` checks only headings for the accessibility showcase and category grid without asserting that category links (`a[href^="/docs/components/"]`) or the accessibility `med-select` render, and `HOM-001.S2` does not verify downstream state updates (e.g., the bound plan `<med-tag>` or `Save changes` message).
2. In Section 5 (`Theming`), `proposal.md` describes live `Button`, `Badge`, and `Tag` previews while the preview renders only `Button` and `Tag` (`Badge` is shown in Section 4), and the code snippet (`line 702`: `<med-tag value="Custom" class="rounded-full px-3" />`) omits `severity="info"` present on the live preview (`line 725`).
3. `CategoryCard.icon` (`line 911`) is populated on every category item but never rendered, and `copyInstall()` (`line 945`) creates an untracked `setTimeout` without clearing an earlier timer on rapid clicks.
**Fix:** Assert category card links and downstream reactive state in `e2e/site/home.spec.ts`, add `severity="info"` to the Section 5 code snippet (`line 702`) or drop it from `line 725`, remove unused `CategoryCard.icon` (or render it), and clear any pending timeout in `copyInstall()`.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `HOM-001` | `e2e/site/home.spec.ts:4-63` (`HOM-001.S1`, `HOM-001.S2` — `4 passed` with `ssr.spec.ts`), `tasks.md` T001 red / T002 green (`npm run build:site` exit 0), `medra suite` (`npm test` exit 0); blocked by F-01 (6 broken CTA routes `/docs/getting-started` and `/docs/components` asserted without navigation), F-02 (unsynced/unlabeled Dark mode switch), and F-03 (WCAG AA contrast & unlabeled radiogroups) | partial |
