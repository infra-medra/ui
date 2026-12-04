# Review: enhance-avatar-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 3
**Reviewer:** reviewer agent
**Date:** 2026-12-03

## Summary

The implementation satisfies both touched requirements (`FBK-009` and `FBK-021`) and passes all constitution gates: `AvatarComponent` adds the `icon` signal input (default `'user'`) and `#content` template projection in the specified precedence order without breaking existing accessibility or fallback behavior, and `/docs/components/avatar` now ships all nine documented sections with registered icons and regenerated API docs. Pre-checks confirm 5/5 scenario coverage, red-before-green TDD evidence on T001 and T004, non-weakened additive tests, and a green `npm test` suite. Three minor findings remain: `contentChild('content')` omits `{ read: TemplateRef }`, the image demo E2E assertion checks `<img>` removal synchronously without checking rendered fallback output, and `plan.md` has minor architecture-snippet drift (`IconName`, `protected`).

## Findings

### F-01 [minor] `contentChild('content')` omits `{ read: TemplateRef }`

**Where:** `projects/medra/ui/src/lib/avatar/avatar.component.ts:58` · FBK-009, T002
**Problem:** `contentTemplate` is declared as `contentChild<TemplateRef<void>>('content')` without `{ read: TemplateRef }`. Because TypeScript generic arguments are erased at runtime, if a consumer places `#content` on a plain HTML element (e.g., `<span #content>VIP</span>`) instead of `<ng-template #content>`, Angular resolves the query to `ElementRef` rather than `undefined`, enters the `@if (contentTemplate(); as tpl)` branch, and throws a runtime `TypeError` in `*ngTemplateOutlet="tpl"` (`templateRef.createEmbeddedView is not a function`), unlike `MessageComponent` (`projects/medra/ui/src/lib/message/message.component.ts:102`) and `ProgressBarComponent` (`projects/medra/ui/src/lib/progress-bar/progress-bar.component.ts:110-114`).
**Fix:** Change `projects/medra/ui/src/lib/avatar/avatar.component.ts:58` to `readonly contentTemplate = contentChild<string, TemplateRef<void>>('content', { read: TemplateRef });` (which also keeps `#content` extraction working in `projects/site/tools/generate-api-docs.mts:312`) and add a unit test verifying a plain `#content` element is ignored.

### F-02 [minor] Image demo E2E checks `<img>` removal without polling count or asserting fallback output

**Where:** `e2e/site/avatar-docs.spec.ts:72-83` · FBK-021.S1, T004
**Problem:** After polling `naturalWidth > 0` on `imageDemo.locator('med-avatar img')`, the test evaluates `await loadedImgs.count()` once synchronously (`expect(imageAvatars).toBeGreaterThan(await loadedImgs.count())`). It does not poll for the two broken-image `<img>` elements to detach (leaving a potential race if an `error` event settles after `networkidle`), and it does not assert that the fallback avatars actually rendered the `'CR'` initials and fallback `med-icon` SVG. (The check is non-vacuous because unbroken `<img>` elements keep `loadedImgs.count()` equal to `imageAvatars` and fail the inequality, and `avatar.component.spec.ts:86-97,233-249` verifies fallback rendering in Jest.)
**Fix:** With user authorization for the locked test file (`--allow-test-edit`), poll `expect.poll(() => loadedImgs.count()).toBe(2)` and assert `await expect(imageDemo).toContainText('CR')` and `expect(await imageDemo.locator('med-avatar med-icon svg').count()).toBe(1)`.

### F-03 [minor] `plan.md` architecture snippet drifts from implementation (`IconName`, `protected`, `[attr.name]`)

**Where:** `docs/changes/enhance-avatar-parity/plan.md:43-45`; `projects/medra/ui/src/lib/avatar/avatar.component.ts:43,52,58` · FBK-009
**Problem:** `plan.md:43` specifies `readonly icon = input<IconName>('user');` imported from `../icon/icon.component`, and `plan.md:44` specifies `protected readonly contentTemplate`. `IconName` does not exist in `projects/medra/ui/src/lib/icon/icon.component.ts` (whose `name` input is `input<string>('')`), so `avatar.component.ts:52` uses `input<string>('user')`, exposes `contentTemplate` as public `readonly` (`:58`), and adds `[attr.name]="resolvedIcon()"` on `<med-icon>` (`:43`) to keep DOM attribute selectors (`med-icon[name="user"]` in `avatar.component.spec.ts:72`) working.
**Fix:** Update `docs/changes/enhance-avatar-parity/plan.md:43-45` before archive to record `input<string>('user')`, `readonly contentTemplate`, and `[attr.name]="resolvedIcon()"`.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `FBK-009` | `projects/medra/ui/src/lib/avatar/avatar.component.spec.ts:223-273` (`FBK-009.S1–S4`), `:275-303` (precedence and severity background), `:69-221` (existing image/initials/size/shape/a11y/recovery tests); T001 red (`npx jest projects/medra/ui/src/lib/avatar/avatar.component.spec.ts` exit 1), T002/T003 green (Jest exit 0; `projects/site/src/content/api/avatar.json` contains `icon` and `#content`), `npm test` suite green. Implementation: `projects/medra/ui/src/lib/avatar/avatar.component.ts:35-96` and `.changeset/avatar-parity.md` (`minor`). | met |
| `FBK-021` | `e2e/site/avatar-docs.spec.ts:18-129` (`FBK-021.S1`); T004 red (`npx playwright test e2e/site/avatar-docs.spec.ts --reporter=list` exit 1), T005 `ngc` exit 0, T006 green (`npx playwright test e2e/site/avatar-docs.spec.ts --reporter=list` exit 0), `npm test` suite green. Implementation: `projects/site/src/app/pages/docs/components/avatar.page.ts:41-207`, `projects/site/src/app/pages/docs/components/demos/avatar-*.demo.*`, `projects/site/src/content/docs/avatar-*.txt`, and registered `solid` icons in `projects/site/src/app/app.config.ts:50-154` (`user`, `star`, `check-circle`, `megaphone`, `chat-bubble-left-ellipsis`). | met |
