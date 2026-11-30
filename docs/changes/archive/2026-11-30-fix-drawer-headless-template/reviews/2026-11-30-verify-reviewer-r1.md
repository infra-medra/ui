# Review: fix-drawer-headless-template — verify

**Stage:** verify
**Verdict:** pass
**Counts:** critical 0 · major 0 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-11-30

## Summary

The fix restores `{ read: TemplateRef }` on the drawer's `#headless` query (`projects/medra/ui/src/lib/drawer/drawer.component.ts:190`), matching the existing `#header`, `#footer` and `#closeIcon` queries and the pattern already used for Popover's `#content` (`projects/medra/ui/src/lib/popover/popover.component.ts:107`). The regression test (`projects/medra/ui/src/lib/drawer/drawer.component.spec.ts:675-707`) was recorded red at T001, failing at overlay attach as the proposal predicts. It now passes and checks the case that matters: the named element is projected, and the `h2` header and Close button confirm that the default branch rendered instead of the headless outlet. The suite is green, the changeset is a `patch` for `@medra.dev/ui`, and nothing outside the approved scope changed, so there are no findings.

## Findings

None.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| None (fast track, `Capabilities: None`; no ADDED or MODIFIED requirements) | Restores behavior already required by OVL-014 (`#headless` template replaces header, body and footer). The existing `#headless` template tests (`drawer.component.spec.ts:348-431`, `:487`) still pass, and the new untagged regression test is at `drawer.component.spec.ts:698`. T001 has `red` evidence and T002 has `green` evidence; `npm test` exited 0 | met |

### Evidence audit

- **TDD:** T001 `[TEST]` red (`npx jest projects/medra/ui/src/lib/drawer` exit 1, throws at `overlayRef.attach`), and T002 green (`jest` + `npm run build:ui` exit 0).
- **Test files vs `0a8c8e3`:** one file changed, and the change only adds content. No assertions were removed, no tests were skipped, no matchers were loosened, and no behavior under test was mocked.
- **Constitution:** Article I holds: the change uses the signal `contentChild` API and keeps the component standalone. Article V holds: the test was written and seen red before the fix. Article VII holds: all added text is in English. Article X holds: the changeset is `patch`. Articles II, III, IV, VI, VIII, XI and XII are not affected by this change.
- **Scope:** the diff touches only the three files the proposal lists, and nothing outside that scope changed.
