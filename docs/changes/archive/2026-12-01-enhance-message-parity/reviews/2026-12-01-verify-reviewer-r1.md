# Review: enhance-message-parity — verify

**Stage:** verify
**Verdict:** fail
**Counts:** critical 1 · major 1 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-12-01

## Summary

The library changes (FBK-001, FBK-002, FBK-003) are implemented, and their tests assert every Given and Then clause. The tagged tests in `message-parity.spec.ts` and `inline-message-parity.spec.ts` cover them, and the existing `message.component.spec.ts` keeps its assertions. The docs page fails FBK-016.S1 in the real site. The site never registers the three new icons it uses (`chatBubbleLeftEllipsis`, `megaphone`, `receiptPercent`), so the Severity demo's `secondary` and `contrast` messages, the outlined contrast and simple secondary messages, and the Icon demo's custom icon all render the dashed "missing icon" placeholder. The E2E test passes anyway, because it checks neither the icons nor console warnings.

## Findings

### F-01 [critical] The docs page renders placeholders instead of the new severity icons and the custom icon

**Where:** `projects/site/src/app/app.config.ts:66` (the `solid` set of `provideIcons`); `projects/site/src/app/pages/docs/components/demos/message-icon.demo.html:2`; `projects/medra/ui/src/lib/message/message.styles.ts:28-29` · FBK-016.S1, FBK-001
**Problem:** `med-message` renders its icon with `variant="solid"`. The site's `solid` set registers `informationCircle`, `checkCircle`, `exclamationTriangle` and `xCircle`, but not `chatBubbleLeftEllipsis` (`secondary`), `megaphone` (`contrast`) or `receiptPercent` (the Icon demo's custom icon). No other `provideIcons` call in `projects/site/src` registers them either. In the prerendered `projects/site/dist/analog/public/docs/components/message/index.html`, those messages get the `missing` branch of `IconComponent.resolved` (`fill="none" stroke="currentColor" stroke-width="1.5"`, with an empty body). The registered `info` icon gets `fill="currentColor"`. In the browser this branch draws the dashed `<rect … stroke-dasharray="3 2">` placeholder and logs `console.warn('[med-icon] Icon "…" was not registered')`. This affects five messages on the page: Severity `secondary` and `contrast`, Variant outlined `contrast` and simple `secondary`, and Icon `receipt-percent`. As a result, the Then clause "Icon shows a custom icon" fails, and Severity does not show each severity "with its own default icon" (FBK-001).
**Fix:** Add `chatBubbleLeftEllipsis: heroSolidIcons.chatBubbleLeftEllipsis`, `megaphone: heroSolidIcons.megaphone` and `receiptPercent: heroSolidIcons.receiptPercent` to the `solid` set in `projects/site/src/app/app.config.ts`, and update the comment above it. Rebuild the site and confirm that no `[med-icon] … was not registered` warning appears on `/docs/components/message`.

### F-02 [major] The E2E test does not assert that the icons render, and it ignores warnings

**Where:** `e2e/site/message-docs.spec.ts:27`, `e2e/site/message-docs.spec.ts:69-72` · FBK-016.S1, Article XI
**Problem:** The Icon assertions only count two `med-message` elements and check that the template's `data-testid` is visible, so a placeholder passes as "a custom icon". The Severity assertion only counts six messages. The console listener collects only `error` messages and NG050x/hydration text, so the `console.warn` that `IconComponent` logs for an unregistered icon is never caught. This is why F-01 went through a green T005.
**Fix:** In the console listener, also collect `warning` messages that match `/\[med-icon\]/`, so that `expect(errors).toEqual([])` fails on an unregistered icon. Alternatively, assert that no `med-message svg rect[stroke-dasharray]` exists inside the Severity, Variant and Icon demos.

### F-03 [minor] Neither the changeset nor the Severity prose says which icons consumers must register for the new severities

**Where:** `.changeset/message-parity.md:5`; `projects/site/src/content/docs/message-severity.txt:1` · FBK-001
**Problem:** Icons are registered by the consumer through `provideIcons()`. An app that registered the four existing solid severity icons will show placeholders for `secondary` and `contrast` after upgrading. This also applies to Toast, ConfirmDialog and ConfirmPopup, which the changeset says accept the new severities. F-01 shows the docs site itself hit this.
**Fix:** In the changeset and in `message-severity.txt`, state that `secondary` and `contrast` use the solid `chat-bubble-left-ellipsis` and `megaphone` icons, which must be registered with `provideIcons()`.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `FBK-001` | `message-parity.spec.ts` FBK-001.S1–S7 (lines 77–144), T003/T004 green. The component maps every severity to its own icon name. Site rendering of the new icons is tracked in F-01. | met |
| `FBK-002` | `message.component.spec.ts` FBK-002.S1–S5 (lines 64–168, unchanged); `message-parity.spec.ts` FBK-002.S6 (line 159); T004 green | met |
| `FBK-003` | `inline-message-parity.spec.ts` FBK-003.S1–S3 (lines 34–56); T003 green | met |
| `FBK-016` | `e2e/site/message-docs.spec.ts` FBK-016.S1; T005 green. The sections, prose, demos, code blocks and API table are present, but the Severity and Icon demos render placeholder icons (F-01), and the test does not detect this (F-02). | partial |
