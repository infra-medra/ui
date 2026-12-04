# Review: enhance-context-menu-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 2 · minor 5
**Reviewer:** reviewer agent
**Date:** 2026-12-01

## Summary

NAV-009 and NAV-035 are implemented, and every scenario is covered by a test that asserts its clauses. TDD evidence is complete, there are no weakened tests, and the suite is green, so there are no critical findings. Two major defects must be fixed before archive. First, the out-of-plan `global` exclusion fix in `handleContextMenu` uses the whole right-clicked element as a lasting outside-click exclusion. That breaks outside-click dismissal when the target is a large container, and it falls back to the old bug for SVG targets. Second, the Command demo loses its highlight, and its commands stop working, when the same row is right-clicked again.

## Findings

### F-01 [major] `global` exclusion is a lasting exclusion of the whole target, and SVG targets fall back to the original bug

**Where:** `projects/medra/ui/src/lib/context-menu/context-menu.directive.ts:177` · NAV-010 (behavior restored by an out-of-plan fix), NAV-035.S1 Global step
**Problem:** With `global`, `exclusionElement` is now `event.target` when it is an `HTMLElement`. `OverlayService` applies that element as a permanent filter on `outsidePointerEvents()` for the panel's whole lifetime (`overlay.service.ts`, the `!origin.contains(event.target)` filter). Two consequences follow:
1. **Too broad.** A right-click on blank page space usually targets a layout container (`main`, a page wrapper, `body` or `html`). That container contains most or all of the page, so later left-clicks anywhere inside it are no longer "outside", and the menu stays open until Escape or an item is chosen. That contradicts the class doc's "an outside click" closes it, and the site's documented overlay dismissal model.
2. **Too narrow.** When the target is not an `HTMLElement`, the code falls back to the host. This happens for any `med-icon` SVG, or a `path` inside one. CDK then dispatches the trailing `auxclick` on the SVG (`_overlay-module-chunk.mjs:482`, listeners for `auxclick` and `contextmenu`), and the panel closes at once. That is the exact bug the fix was meant to remove. The E2E only right-clicks the `h1`, an `HTMLElement`, so it does not see either case.

**Fix:** Make the exclusion cover only the opening gesture, not the panel's lifetime. For example, add an `OverlayService` option that ignores outside events until the first `pointerdown` after opening, or that ignores only the `auxclick`/`contextmenu` of the opening gesture. Alternatively, clear the exclusion on the next `pointerdown`. At minimum, accept any `Element` (`event.target instanceof Element`), not only `HTMLElement`; `exclusionElement` only needs `.contains()`. Add a Jest test for each case (see F-03).

### F-02 [major] Command demo: right-clicking the same row again clears the highlight and makes the commands act on nothing

**Where:** `projects/site/src/app/pages/docs/components/demos/context-menu-command.demo.ts:33-36` · NAV-035.S1 (Command step)
**Problem:** `open()` calls `highlighted.set(user.id)` before `menu.show(event)`. When the menu is already open from row A and the user right-clicks row A again, the panel is not closed by CDK, because the exclusion is `currentTarget`, which is row A (`show()`, directive lines 220-227). So `show()` → `open()` → `this.handle?.close()` closes it synchronously. That emits `hidden`, and the template's `(hidden)="highlighted.set(null)"` wipes the id that was just set. The new menu is open with no highlighted row, and "Make admin", "Make member" and "Remove" read `highlighted() === null` and do nothing. A right-click on a different row works only because CDK's capture-phase `contextmenu` listener closes the old panel before the row handler runs. The E2E right-clicks Ana Souza twice, but with the menu closed in between, so it does not cover this.
**Fix:** Set the highlight after `menu.show(event)`. `hidden` for the replaced panel fires synchronously inside `show()`, so a later `set` wins. Another option is to store a pending id and apply it in `(shown)`, which matches the "highlight on `shown`, clear on `hidden`" pattern in the directive TSDoc. Add an E2E step that right-clicks the same row twice while the menu is open and expects `data-highlighted="true"` and a working command.

### F-03 [minor] The out-of-plan `handleContextMenu` change has no unit test and is not recorded in the plan

**Where:** `projects/medra/ui/src/lib/context-menu/context-menu.directive.ts:173-179`; `docs/changes/enhance-context-menu-parity/plan.md` · NAV-010, T004
**Problem:** The change alters NAV-010 runtime behavior, which is not in this change's delta. It is justified as a fix needed for NAV-035's Global step. Existing NAV-010 already covers the intent: a right-click anywhere opens the menu "once", which implies it stays open, so no new requirement is needed. However, the change is unplanned scope, and the only check is the E2E Global step on an `h1`. No Jest test locks the `auxclick` behavior or the exclusion choice.
**Fix:** Add a short "Deviations" note to `plan.md` that names the bug and the fix. Add untagged Jest cases next to the existing global tests. Each case dispatches `contextmenu` and then `auxclick` on an element outside the host, including an SVG element, and expects the panel to stay open. Each also dispatches a `click` on an unrelated element, and on the target's container, and expects the panel to close. These cases also pin the fix for F-01.

### F-04 [minor] `hasSubmenu` counts hidden children, but the plan says "visible children"

**Where:** `projects/medra/ui/src/lib/tiered-menu/tiered-menu-panel.component.ts:98,102,106`; `projects/medra/ui/src/lib/tiered-menu/tiered-menu.types.ts:14-15`; `docs/changes/enhance-context-menu-parity/plan.md:20` · NAV-009.S4
**Problem:** The context passes `hasChildren(item)`, which is `!!item.items && item.items.length > 0` and so counts `visible: false` children. The plan defines `hasSubmenu` as "whether the item has visible children". The TSDoc says "(it has child items)". For an item whose children are all hidden, the template gets `hasSubmenu: true`, which is consistent with the chevron and the submenu-opening logic, but not with the plan.
**Fix:** Pick one meaning and align the plan with it. The lighter option is to keep `hasChildren` and change `plan.md:20` to "whether the item has child items (the same rule as the chevron)". The other option is to compute `visibleItems(item.items ?? []).length > 0` for `hasSubmenu` and the chevron and submenu-opening logic together.

### F-05 [minor] The Accessibility prose overstates Escape inside a submenu

**Where:** `projects/site/src/content/docs/context-menu-accessibility.txt:5` · NAV-035, Article VI
**Problem:** "Escape closes the menu and returns focus to where it was." CDK's keyboard dispatcher sends Escape only to the topmost overlay, so in a submenu Escape closes only that level. The E2E Submenu step presses Escape twice for this reason. That submenu opens with `restoreFocus: false` (`tiered-menu-panel.component.ts:353`), and its Escape path does not go through `collapseRequested`, so focus is not returned to the parent list. The rest of the description is accurate: arrows, ArrowRight/ArrowLeft into and out of submenus, Home/End, typeahead, Enter/Space, and the ContextMenu key and Shift+F10 on a focusable element.
**Fix:** Reword it to: "Escape closes the open level; on the top-level menu it closes the menu and returns focus to where it was." Separately, consider routing a submenu's Escape through `collapseRequested`, as in the APG. That is outside this change and could go in the backlog.

### F-06 [minor] Several `hidden` paths that the TSDoc promises are not tested

**Where:** `projects/medra/ui/src/lib/context-menu/context-menu.directive.ts:97-100,281-284`; `projects/medra/ui/src/lib/context-menu/context-menu-parity.spec.ts` · NAV-009
**Problem:** The TSDoc promises `hidden` for an item, Escape, an outside click, `close()`, a new right-click and destruction. Tests cover Escape (S3), `close()` and a replacing right-click. They do not cover item selection, an outside click or host destruction. The destruction path works today only because Angular 21 runs `ngOnDestroy` (`executeOnDestroys`) before the `DestroyRef` callbacks that mark the `OutputEmitterRef` destroyed (`processCleanups`, `@angular/core/fesm2022/_debug_node-chunk.mjs:4743-4744`). Otherwise `emit` would log NG0953 and drop the event. Nothing pins that ordering. The `this.handle === handle` guard is correct but cannot be observed today: without `beforeClose`, `close()` runs synchronously, so it only matters if a delayed close is introduced later.
**Fix:** Add untagged cases. Clicking a leaf item should give `hiddenCount === 1` together with `itemSelect`. A pointer event outside the host should close and emit `hidden`. `fixture.destroy()` with a panel open should emit `hidden` exactly once and log no NG0953 warning (spy on `console.warn`).

### F-07 [minor] Command demo rows cannot be opened from the keyboard

**Where:** `projects/site/src/app/pages/docs/components/demos/context-menu-command.demo.html:6-11` · NAV-035, Article VI
**Problem:** The rows only handle `(contextmenu)` and have no `tabindex`. The directive sits on an empty, non-focusable `span`, so the directive's own Shift+F10 and ContextMenu key path can never reach a row. This is the docs' recommended pattern for "one menu for a list", and it teaches a mouse-only interaction, while the Accessibility section promises keyboard opening.
**Fix:** Give each row `tabindex="0"` with a visible focus ring. Add a keydown handler for Shift+F10 and the ContextMenu key that sets the highlight (after `show`, see F-02), calls `menu.show(rowElement)` and prevents the default.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `NAV-009` | `context-menu-parity.spec.ts:93-171` (S1–S6, asserting the Given and Then clauses, including root and submenu template rows with `hasSubmenu`, label vs. labelledby, and class on Delete only), plus untagged cases for a replacing right-click, `close()`, unnamed submenus and TieredMenu item class; T001 red, T003 green | met |
| `NAV-035` | `e2e/site/context-menu-docs.spec.ts:16-125` (seven `example-*` anchors in "On this page", prose and code-block counts, and each demo step); T002 red, T004 green. See F-02 for an uncovered Command path | met |
