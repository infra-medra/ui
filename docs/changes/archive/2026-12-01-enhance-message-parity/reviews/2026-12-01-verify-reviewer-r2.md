# Review: enhance-message-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-12-01

## Summary

Round 2 resolves all three findings from r1. T008 registers the solid `chatBubbleLeftEllipsis`, `megaphone` and `receiptPercent` icons in `projects/site/src/app/app.config.ts:79-81`. The rebuilt `projects/site/dist/analog/public/docs/components/message/index.html` (10:42) now contains the solid `megaphone` path, and its only stroke-style SVG is the close button's registered outline `x-mark`. The new `e2e/site/message-docs-icons.spec.ts` was red before the fix (T007) and green after it (T008). It catches both the placeholder `rect[stroke-dasharray]` and any `[med-icon]` console message. All requirements are met. The one remaining minor finding: the icon inventory comment above `provideIcons` was not updated.

## Findings

### F-01 [minor] The icon inventory comment in `app.config.ts` does not list the new Message demo icons

**Where:** `projects/site/src/app/app.config.ts:29-46` · FBK-016, D-04
**Problem:** The comment above `provideIcons` lists which demo uses each registered icon, for example "solid `star` — MegaMenu/Accordion/ConfirmDialog headless". The three icons added at lines 79–81 (`chatBubbleLeftEllipsis`, `megaphone`, `receiptPercent`) are not in it. The r1 F-01 fix asked for this update. Someone pruning unused icons later could remove them, because nothing in the comment ties them to the Message page. The new E2E would catch such a removal, but only after the fact.
**Fix:** Extend the comment with an entry such as "Message parity (solid `chatBubbleLeftEllipsis`/`megaphone` — `secondary`/`contrast` severity icons; solid `receiptPercent` — Icon demo)".

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `FBK-001` | Carried from r1: `message-parity.spec.ts` FBK-001.S1–S7, T003/T004 green. r1 F-03 is resolved: `.changeset/message-parity.md` and `message-severity.txt` now name the icons to register. | met |
| `FBK-002` | Carried from r1: `message.component.spec.ts` FBK-002.S1–S5; `message-parity.spec.ts` FBK-002.S6; T004 green | met |
| `FBK-003` | Carried from r1: `inline-message-parity.spec.ts` FBK-003.S1–S3; T003 green | met |
| `FBK-016` | `e2e/site/message-docs.spec.ts` FBK-016.S1 (T005 green); `e2e/site/message-docs-icons.spec.ts` FBK-016.S1 (T007 red, T008 green). The site registers the icons at `app.config.ts:79-81`. The rebuilt page renders the solid `megaphone` path and no unregistered-icon SVG. r1 F-01 and F-02 are resolved. | met |
