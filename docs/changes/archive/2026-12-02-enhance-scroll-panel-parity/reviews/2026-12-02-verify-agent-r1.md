# Review: enhance-scroll-panel-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 2 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-12-02

## Summary

Both requirements are met. Every tagged test asserts its scenario's Given and Then clauses, and the tests for DAT-023.S2 and S4 leave the defaults unset. The suite is green, TDD evidence has red before green, the existing `scroll-panel.component.spec.ts` is untouched, and the Custom demo's brand thumb clears 3:1 in light (teal-600 on white, 3.66:1) and dark (teal-400 on zinc-950, 10.66:1). The most important finding is F-01. The TSDoc, the changeset and the proposal say one class such as `[--med-scrollbar-thumb:var(--color-brand-500)]` restyles the thumb. Through `mergeClasses` that class only wins in light mode, because the host's `dark:` default survives the merge and wins in dark mode. The focus ring was added beyond the approved gap list, but it was disclosed and approved, so it is not treated as scope creep.

## Findings

### F-01 [major] A thumb class override documented as sufficient loses to the dark default

**Where:** `projects/medra/ui/src/lib/scroll-panel/scroll-panel.component.ts:28-29`, `:66`, `:105` · `.changeset/scroll-panel-parity.md:5` · DAT-023 (proposal "What Changes", plan "Scrollbar properties")
**Problem:** The TSDoc tells consumers to "override them with a class such as `[--med-scrollbar-thumb:var(--color-brand-500)]`". The changeset says "a class or `style` can override" the properties. The proposal promises the same "in light and dark". Running the repo's tailwind-merge 3.6.0 on the host classes plus that consumer class gives this result: twMerge removes `[--med-scrollbar-thumb:var(--color-surface-300)]` but keeps `dark:[--med-scrollbar-thumb:var(--color-surface-600)]`, because a different variant is a different conflict key. The `dark` variant is `&:where(.dark, .dark *)` (`tailwind-theme-medraui.css:11`), so it adds no specificity, and Tailwind emits variant rules after plain utilities. Under `.dark`, the internal surface-600 default therefore wins over the consumer's color. The Custom demo works only because it also passes `dark:[--med-scrollbar-thumb:var(--color-brand-400)]`, and the E2E only measures light mode. `--med-scrollbar-size` has no dark default and is not affected; an inline `style` wins in both modes.
**Fix:** Correct the TSDoc (lines 28-29 and the `class` input doc at line 66), the changeset and the Custom prose. They should say that a class override of the thumb needs a matching `dark:[--med-scrollbar-thumb:…]` (as in the Custom demo), or that `style` sets the color for both modes. Add a unit case asserting that `mergeClasses` with consumer `[--med-scrollbar-thumb:X] dark:[--med-scrollbar-thumb:Y]` leaves neither surface default on the host.

### F-02 [major] The focus ring and the editable-target guard have no test or check

**Where:** `projects/medra/ui/src/lib/scroll-panel/scroll-panel.component.ts:88`, `:104` · plan "Accessibility" (Focus visibility, Keyboard) · constitution Article VI
**Problem:** Article VI's gate requires a test or check for focus visibility and for each keyboard interaction. The plan specifies a `focus-visible` ring and says keys from `input`/`textarea`/`select`/`contenteditable` are ignored, but neither has a test. `scroll-panel-parity.spec.ts` covers only S1-S5. `scroll-panel-docs.spec.ts` focuses panels but never measures the ring. `roadmap/roadmap-execucao.md:88-96` records that `mergeClasses` has silently dropped this exact ring before, and that only an E2E measuring the computed `box-shadow` catches it. A manual tailwind-merge probe shows the ring classes survive today, but nothing protects them.
**Fix:** In `e2e/site/scroll-panel-docs.spec.ts`, focus a panel by keyboard (Tab) and assert that its computed `box-shadow` is not `none`. In a unit spec, put an `<input>` inside a panel with `step` set, dispatch ArrowDown from it, and assert the event is not default-prevented and `scrollTop` is unchanged. This needs a new test file or the user's `--allow-test-edit` authorization, because T001 and T002 locked their files.

### F-03 [minor] The step handler intercepts handled, modified and nested key events

**Where:** `projects/medra/ui/src/lib/scroll-panel/scroll-panel.component.ts:85-99` · DAT-023
**Problem:** The only guards are `step === null`, an unknown key and an editable target. This causes three problems:
- **Nested panels:** with two step panels nested, ArrowDown in the inner one scrolls it, then bubbles to the outer one, which scrolls too.
- **Arrow-key widgets:** an ARIA widget inside the panel that already called `preventDefault` (listbox, tree, menu) still makes the panel scroll.
- **Modifiers and odd values:** Alt, Ctrl or Meta plus an arrow key is swallowed, which can block platform shortcuts such as Alt+Left for back. `step` of `0`, a negative number or `NaN` prevents the native scroll and moves nothing, although the TSDoc says only `null` keeps native behavior.
**Fix:** At the start of `onKeydown`, return when `event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey`. Treat a non-finite or non-positive `step` like `null`, or document that it must be positive.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `DAT-023` | `scroll-panel-parity.spec.ts` DAT-023.S1-S5 (clamp to 1800; `aria-label`, then `aria-labelledby` with no `aria-label`, starting with `ariaLabelledBy` unset; four events default-prevented and offsets 40/40; ArrowDown not prevented and offset 0 with `step` unbound; custom-property classes and readers asserted); T001 red, T003 green; suite green; existing `scroll-panel.component.spec.ts` unchanged | met |
| `DAT-094` | `e2e/site/scroll-panel-docs.spec.ts` DAT-094.S1 (six TOC links and `h2` anchors; prose, demo and code block per section; Basic `maxTop > 0`; Horizontal ArrowRight `scrollLeft > 0`; Custom `scrollbarColor` differs from Basic; Scroll to reaches bottom then 0; Keyboard step `scrollTop` 80; Accessibility region named "Meeting notes" by a visible heading, `tabindex="0"`, focusable; no hydration errors); T002 red, T004 green | met |
