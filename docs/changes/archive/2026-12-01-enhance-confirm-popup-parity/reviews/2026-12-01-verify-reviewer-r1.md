# Review: enhance-confirm-popup-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 1 · minor 3
**Reviewer:** reviewer agent
**Date:** 2026-12-01

## Summary

Both requirements are implemented and every scenario (OVL-012.S1–S8, OVL-030.S1) is covered by a test that asserts its Given/Then clauses. TDD evidence is complete, no test was weakened (the authorized T001 edit to `confirm-popup-focus.spec.ts` keeps every assertion), and the suite is green. The most important finding is F-01. Clicking the trigger while its popup is open opens a second popup on the same origin. The two restore functions can then run out of order and leave the trigger with `aria-expanded="true"` and an `aria-controls` that points at a removed element.

## Findings

### F-01 [major] Overlapping popups on one trigger leave stale `aria-expanded`/`aria-controls`

**Where:** `projects/medra/ui/src/lib/confirm-popup/confirm-popup.service.ts:98` and `:107` (`markTriggerExpanded`) · OVL-012 (trigger-state clause), T004
**Problem:** Each `confirm()` call saves the origin's attributes at open time and restores them when its own `closed$` completes. `OverlayService` excludes the origin from outside-click dismissal (`overlay.service.ts`, `outsidePointerEvents` filter), so a mouse click on the trigger of an open popup leaves popup A open and `confirm()` opens popup B on the same origin. B saves `{aria-expanded: "true", aria-controls: A's id}`. A click on any button inside B is a pointerdown outside A, so A closes first and removes both attributes. B then closes and writes back `"true"` and A's id. When no popup is left open, the trigger still reports expanded and controls an element that no longer exists. The restore is only correct when popups close in LIFO order, as with Escape. No test covers two popups on one origin. The "distinct ids" test opens its second popup from `host.second`.
**Fix:** Allow one popup per origin. In `confirm()`, keep a `WeakMap<HTMLElement, OverlayHandle>`, and close the existing handle for `origin` (or return it unchanged) before opening a new one. The alternative is to save the attributes only when the first popup opens on an origin and restore them only when the last one closes. Add an untagged test that opens two popups from the same trigger, closes them in FIFO order, and asserts that the trigger has no `aria-expanded` or `aria-controls`.

### F-02 [minor] T005 evidence omits the `npm run build:ui` half of its verify line

**Where:** `docs/changes/enhance-confirm-popup-parity/tasks.md` T005 evidence line · T005
**Problem:** The T005 verify line asks for `npx jest projects/medra/ui/src/lib/confirm-popup` passing **and** `npm run build:ui` succeeding. The recorded evidence is only `npx jest projects/medra/ui/src/lib/confirm-popup exit 0`. The changeset that T005 also requires was added after the checkpoint. The reviewer ran `npm run build:ui` on the current working tree and it exited 0 (`dist/medra/ui` built). `.changeset/confirm-popup-parity.md` exists, is `minor`, and targets `@medra.dev/ui`. The gap is in the audit trail only, not in the work.
**Fix:** No code change is needed. Record the build result as evidence for T005 through the CLI if it supports a re-checkpoint or an evidence note (never by hand-editing `tasks.md`). Otherwise, mention it in the PR description. In future checkpoints, run the full verify line as one command (`npx jest … && npm run build:ui`) so the evidence matches the task.

### F-03 [minor] Headless docs advise `aria-labelledby` from inside the template, which cannot name the `alertdialog`

**Where:** `projects/site/src/app/pages/docs/components/demos/confirm-popup-headless.demo.html:14`, `projects/site/src/content/docs/confirm-popup-headless.txt` · OVL-030 (Headless section), plan "Accessibility"
**Problem:** The prose says "give your content a visible title and reference it with `aria-labelledby`". The demo puts `aria-labelledby="archive-popup-title"` on an inner `<div>` with no role. The `alertdialog` role and `aria-modal` sit on the `med-confirm-popup-content` host, which a headless template cannot reach. ARIA 1.2 prohibits naming a generic `div`. The headless popup is therefore still an unnamed, undescribed `alertdialog`, and the docs teach a pattern that has no effect. OVL-030.S1 only requires the Headless demo to close from its own button, so this does not fail the scenario.
**Fix:** Correct the guidance and the demo. Drop the ineffective `aria-labelledby` from the inner `div`, and have the prose state that the headless popup carries no accessible name or description from the template. If a name is wanted, record a follow-up to add an `ariaLabelledBy`/`ariaLabel` option bound on the popup host. That option is out of scope for this change.

### F-04 [minor] Index stages deletions of files that exist again in the working tree

**Where:** `projects/site/src/content/docs/confirm-popup-headless.txt` (git status `D ` staged plus `??` untracked) · T006
**Problem:** The old `confirm-popup-headless.txt` is staged as deleted, and the rewritten file with the same path is untracked. The page imports it (`confirm-popup.page.ts`, `headlessContent`). A commit of only the staged changes would delete prose that the page needs and break `build:site`.
**Fix:** Run `git add` on the change's files (at least `projects/site/src/content/docs/confirm-popup-headless.txt` and the other new demos and prose) before committing, and confirm that `git status` shows the file as modified, not as deleted plus untracked.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `OVL-012` | `medra` coverage 8/8: S1–S5, S7, S8 in `projects/medra/ui/src/lib/confirm-popup/confirm-popup-parity.spec.ts:88–177`; S6 in `projects/medra/ui/src/lib/confirm-popup/confirm-popup-focus.spec.ts:68`. Untagged cases cover restoring an earlier `aria-expanded`, plain `#content`/`#headless` elements being ignored, distinct ids, and Escape closing by default. Tasks T001 red, T003/T004/T005 green. The implementer reports that S6 fails without `cdkFocusInitial`. The reviewer re-ran `npm run build:ui` (exit 0). See F-01 for an untested multi-popup edge case. | met |
| `OVL-030` | `e2e/site/confirm-popup-docs.spec.ts:16` (OVL-030.S1) asserts all seven `h2#example-*` anchors and TOC links, 8 prose and 8 code blocks, and each section's behavior, including anchoring, icons, the Escape-disabled popup, `aria-modal`, the accessible description, trigger state, Tab containment and focus return. Tasks T002 red, T006 green (`build:site` plus E2E exit 0). | met |
