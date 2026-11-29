# Tasks: fix-ssr-browser-globals

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: CNT-015 Carousel autoplay on the server

- [x] T001 [TEST] [CNT-015] Tag the existing CNT-015.S1–S3 tests with their scenario IDs without changing their assertions, and write the server-platform Jest test for CNT-015.S4 in `projects/medra/ui/src/lib/carousel/carousel.component.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/carousel` tests fail (red)
  - evidence red 2026-11-29: `npx jest projects/medra/ui/src/lib/carousel` exit 1 — "1: [Function anonymous], 1000 | 443 |       fixture.detectChanges(); | 444 |"
- [x] T002 [CNT-015] after T001 Return early from the autoplay effect off the browser in `projects/medra/ui/src/lib/carousel/carousel.component.ts` — verify: `npx jest projects/medra/ui/src/lib/carousel` passes (green)
  - evidence green 2026-11-29: `npx jest projects/medra/ui/src/lib/carousel` exit 0

## Phase 2: CNT-016 Galleria autoplay on the server

- [x] T003 [TEST] [CNT-016] Tag the existing CNT-016.S1–S3 tests with their scenario IDs without changing their assertions, and write the server-platform Jest test for CNT-016.S4 in `projects/medra/ui/src/lib/galleria/galleria.component.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/galleria` tests fail (red)
  - evidence red 2026-11-29: `npx jest projects/medra/ui/src/lib/galleria` exit 1 — "1: [Function anonymous], 1000 | 217 |         }); | 218 |"
- [x] T004 [CNT-016] after T003 Return early from the autoplay effect off the browser in `projects/medra/ui/src/lib/galleria/galleria.component.ts` — verify: `npx jest projects/medra/ui/src/lib/galleria` passes (green)
  - evidence green 2026-11-29: `npx jest projects/medra/ui/src/lib/galleria` exit 0

## Phase 3: FBK-002 Message life on the server

- [x] T005 [TEST] [FBK-002] Tag the existing FBK-002.S1–S4 tests with their scenario IDs without changing their assertions, and write the server-platform Jest test for FBK-002.S5 in `projects/medra/ui/src/lib/message/message.component.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/message` tests fail (red)
  - evidence red 2026-11-29: `npx jest projects/medra/ui/src/lib/message` exit 1 — "241 |         if (name) { | > 242 |           console.warn( | |                   ^"
- [x] T006 [FBK-002] after T005 Return early from the `life` effect off the browser in `projects/medra/ui/src/lib/message/message.component.ts` — verify: `npx jest projects/medra/ui/src/lib/message` passes (green)
  - evidence green 2026-11-29: `npx jest projects/medra/ui/src/lib/message` exit 0

## Phase 4: UTL-018 Library DOM access through the injected document

- [x] T007 [TEST] [UTL-018] Write the static architecture test for UTL-018.S1 in `tests/ui-library/no-browser-globals.test.ts` — verify: `npx jest tests/ui-library/no-browser-globals.test.ts` tests fail (red)
  - evidence red 2026-11-29: `npx jest tests/ui-library/no-browser-globals.test.ts` exit 1 — "- Array [] | + Array [ | +   'projects/medra/ui/src/lib/autocomplete/autocomplete-panel.component.ts:167:document',"
- [x] T008 [UTL-018] after T007 Route every `document`, `window` and window-only function access through the injected `DOCUMENT` and its `defaultView` in the library files listed in the proposal, and add `.changeset/ssr-browser-globals.md` (`patch`) — verify: `npx jest tests/ui-library/no-browser-globals.test.ts` passes (green) and `npm test` passes and `npm run build:site` prerenders with no `ReferenceError`
  - evidence green 2026-11-29: `npx jest tests/ui-library/no-browser-globals.test.ts && npm test && npm run build:site` exit 0
