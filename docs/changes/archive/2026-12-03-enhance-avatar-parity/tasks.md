# Tasks: enhance-avatar-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: FBK-009 Avatar content

- [x] T001 [TEST] [FBK-009] Write unit tests for FBK-009.S1, FBK-009.S2, FBK-009.S3, and FBK-009.S4 (default user icon, image failure fallback, custom `icon` input, and `#content` template) in `projects/medra/ui/src/lib/avatar/avatar.component.spec.ts` — verify: tests fail (red)
  - evidence red 2026-12-03: `npx jest projects/medra/ui/src/lib/avatar/avatar.component.spec.ts` exit 1 — "✓ recovers once a new (different) image URL is set after a failure (32 ms) | ✓ derives initials Jane Doe -> JD (17 ms) | ✓ derives initials Cher -> C (16 ms)"
- [x] T002 [FBK-009] after T001 Add `icon` signal input and `#content` `TemplateRef` projection to `AvatarComponent` in `projects/medra/ui/src/lib/avatar/avatar.component.ts` — verify: T001 tests pass (green)
  - evidence green 2026-12-03: `npx jest projects/medra/ui/src/lib/avatar/avatar.component.spec.ts` exit 0
- [x] T003 [FBK-009] after T002 Add minor changeset and regenerate Avatar API docs JSON in `.changeset/avatar-parity.md` — verify: `projects/site/src/content/api/avatar.json` includes `icon`
  - evidence green 2026-12-03: `node -e "const api=require('./projects/site/src/content/api/avatar.json'); if(!api.some(e=>e.name==='icon')) process.exit(1)"` exit 0

## Phase 2: FBK-021 Avatar docs page

- [x] T004 [TEST] [FBK-021] Write Playwright E2E test for FBK-021.S1 verifying all nine sections, TOC anchors, prose, demos, code blocks, and no missing icons in `e2e/site/avatar-docs.spec.ts` — verify: tests fail (red)
  - evidence red 2026-12-03: `npx playwright test e2e/site/avatar-docs.spec.ts --reporter=list` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"
- [x] T005 [FBK-021] after T004 Create prose files and demo components for Basic, Icon, Image, Badge, Shape, Sizes, AvatarGroup, Template, and Accessibility in `projects/site/src/app/pages/docs/components/demos/avatar-basic.demo.ts` — verify: demo components compile cleanly
  - evidence green 2026-12-03: `npx ngc -p projects/site/tsconfig.json --noEmit` exit 0
- [x] T006 [FBK-021] after T005 Wire `EXAMPLES` and all nine demo sections into `DocsAvatar` in `projects/site/src/app/pages/docs/components/avatar.page.ts` — verify: T004 E2E test passes (green)
  - evidence green 2026-12-03: `npx playwright test e2e/site/avatar-docs.spec.ts --reporter=list` exit 0
