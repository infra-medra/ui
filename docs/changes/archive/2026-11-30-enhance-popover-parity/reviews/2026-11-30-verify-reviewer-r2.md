# Review: enhance-popover-parity — verify

**Stage:** verify
**Verdict:** pass
**Counts:** critical 0 · major 0 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-11-30

## Summary

Round 2 resolves all four r1 findings, and the changed files introduce no new problem. The OVL-015.S4 test now runs on its own host with no `focusOnShow` binding, so Article XI holds. The `#content` query reads `TemplateRef`, and the docs E2E now shows in the browser that an outside click closes a dismissable popover. The suite is green, coverage is 7/7 and T006 has green evidence.

Status of the r1 findings:
- **F-01 (critical), resolved.** `popover.component.spec.ts:363-382`: `TextOnlyHostComponent` declares `<med-popover #pop>` with no `focusOnShow` binding, so S4 now relies on the library default.
- **F-02 (minor), resolved.** `popover.component.ts:107` uses `contentChild<string, TemplateRef<PopoverContentContext>>('content', { read: TemplateRef })`. The untagged test "still projects an element named #content as plain content" (`spec.ts:384-401`) covers the fallback.
- **F-03 (minor), resolved.**
  - S1 (`spec.ts:56-57`) asserts the pane is absent and `isOpen` is false before the first toggle.
  - S3 (`spec.ts:81-84`) asserts the `<p>` comes before the "Do a thing" button through `compareDocumentPosition`.
- **F-04 (minor), resolved.** `e2e/site/popover-docs.spec.ts:64-68` reopens Basic, clicks `h2#example-basic` and expects zero dialogs.
  - The check is not vacuous. Playwright's hit-target check stops the click from landing on the panel. Connected overlays use the `reposition` scroll strategy (`overlay.service.ts:322-323`), so a scroll cannot close the panel either. The close can only come from the outside click.
  - The fixed `waitForTimeout(300)` in the Dismissable step (`:117`) stays. It is accepted, because that step proves something does not happen and has no state to wait on, and the new Basic step is the control for it.

## Findings

None.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `OVL-015` | `popover.component.ts:118,190-191`; S1 `spec.ts:53`, S2 `:349`, S3 `:75`, S4 `:363` (default left unset), S5 `:403`; T003 and T006 green | met |
| `OVL-027` | `popover.component.ts:107` (`read: TemplateRef`), the template outlet and context; OVL-027.S1 `spec.ts:428`, the `$implicit` case and the named-element fallback test; T004 and T006 green | met |
| `OVL-028` | `popover.page.ts` sections carried from r1; `e2e/site/popover-docs.spec.ts:21`, now with the in-browser outside-click control (`:64-68`); T005 and T006 green | met |
