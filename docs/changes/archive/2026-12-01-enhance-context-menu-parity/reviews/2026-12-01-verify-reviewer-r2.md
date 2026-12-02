# Review: enhance-context-menu-parity — verify

**Stage:** verify
**Verdict:** pass
**Counts:** critical 0 · major 0 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-12-01

## Summary

All seven r1 findings (F-01 to F-07) are resolved, and the fixes introduce no new defects. In global mode, the directive now keeps the host as the exclusion element. Instead, it ignores only an `auxclick` that arrives before the next `pointerdown`. This removes both the container problem and the SVG fallback, and a real outside click or middle-click still closes the panel. T005 (red) and T006 (green) are checkpointed, the suite is green, coverage is 7/7 and no test was weakened.

## Findings

None.

### Resolution of r1 findings

- **F-01: resolved.**
  - **The new mechanism:** `handleContextMenu` (`context-menu.directive.ts`, global branch) keeps the host as the exclusion element. It passes `ignoreOutsideEvent: (e) => trailingAuxclick && e.type === 'auxclick'`. A one-shot capture `pointerdown` listener on the document disarms the predicate.
  - **Where the overlay checks it:** `overlay.service.ts` applies the predicate after the `origin.contains` filter. Opens that do not set it are unaffected: `undefined?.()` → `!undefined` → pass.
  - **The opening gesture:** the listener is registered inside the `contextmenu` handler, so it is already past that gesture's own `pointerdown`.
  - **A real middle-click:** every browser-generated `auxclick` follows a `pointerdown` for its press, and that `pointerdown` disarms the predicate first. A later middle-click or any later click therefore reaches `close()`.
  - **Listener cleanup:** the listener is removed on `closed$`, or immediately when `open()` returns `null`. When a right-click replaces an open panel, CDK's capture `contextmenu` listener closes the old panel first, and that panel's `closed$` removes its own listener. Removing a listener with `{ capture: true }` matches one registered with `{ capture: true, once: true }`.
  - **Residual edge case (not a finding):** chorded buttons are not covered. If the middle button is pressed while the right button is still held, the browser fires `pointermove`, not `pointerdown`. That middle `auxclick` would then be ignored once. This is negligible.
- **F-02: resolved.** `context-menu-command.demo.ts` calls `menu.show(event)` before `highlighted.set(user.id)`. A synchronous `hidden` from the replaced panel therefore runs before the highlight is set. The new E2E `context-menu-command.spec.ts` right-clicks the same row twice and checks both the highlight and "Make admin".
- **F-03: resolved.** The plan records the decision as D-03 and in the "Global right-click" paragraph. `context-menu-review.spec.ts` covers four global cases:
  - a paragraph with its trailing `auxclick`, after which a later click on the same element closes the panel;
  - `main` as the right-clicked container, after which a click inside it closes the panel;
  - an SVG `circle` target.

  T005's red evidence shows the paragraph case failing before the fix.
- **F-04: resolved.** `plan.md:20` now defines `hasSubmenu` as "whether the item has child items, the same test that shows the submenu chevron", which matches `hasChildren`.
- **F-05: resolved.** `context-menu-accessibility.txt` now says Escape closes the current level, returns focus only from the top level, and that ArrowLeft goes back from a submenu. This matches CDK's top-overlay Escape dispatch and `restoreFocus: false` on submenus.
- **F-06: resolved.** `context-menu-review.spec.ts` covers `hidden` after an item is chosen, after an outside click and on host destruction (`@if` removal). The destruction case pins the Angular hook order: `ngOnDestroy` must run before the `OutputEmitterRef` is marked destroyed, which drops its listeners. If the order changed, `hiddenCount` would stay `0`.
- **F-07: resolved.** Rows have `tabindex="0"` and a focus-visible ring with a `dark:` pair. `openFromKeyboard` handles Shift+F10 and the ContextMenu key with `menu.show(row, () => event.preventDefault())`, and only then sets the highlight. The second E2E test checks Shift+F10 on a focused row.

### `show()` paths

These are unchanged in behavior. The exclusion elements are the same as before: `currentTarget`, then `target`, then the host for a `MouseEvent`; the element itself for an `HTMLElement`. For a point, the exclusion falls back to the host through `outside.exclusionElement ?? host`, which matches the old default parameter. `show()` passes no `ignoreOutsideEvent`. Local (non-global) `handleContextMenu` keeps its old behavior.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `NAV-009` | `context-menu-parity.spec.ts:93-171` (S1–S6, carried from r1) plus untagged cases in `context-menu-review.spec.ts` (global trailing `auxclick` on a paragraph, a container and an SVG; `hidden` after an item, an outside click and destruction); T001/T005 red, T003/T006 green | met |
| `NAV-035` | `e2e/site/context-menu-docs.spec.ts:16-125` (S1, carried from r1) plus `e2e/site/context-menu-command.spec.ts` (same-row repeat right-click, Shift+F10 on a row); T002/T005 red, T004/T006 green | met |
