# Plan: enhance-avatar-parity

## Summary

We extend `AvatarComponent` in `projects/medra/ui/src/lib/avatar/avatar.component.ts` with an `icon` signal input (default `'user'`) and a `#content` `TemplateRef` content child so consumers can customize the fallback icon or supply arbitrary template content while preserving the existing image → initials → icon fallback chain and accessibility contract (`FBK-009`). On the documentation site (`projects/site/src/app/pages/docs/components/avatar.page.ts`), we add the `EXAMPLES` "On this page" index, prose files, and nine interactive demo components (Basic, Icon, Image, Badge, Shape, Sizes, AvatarGroup, Template, Accessibility) backed by regenerated API JSON (`FBK-021`). Jest unit tests verify `FBK-009.S1–S4`, and a Playwright E2E spec (`e2e/site/avatar-docs.spec.ts`) verifies `FBK-021.S1` in a real browser.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | `AvatarComponent` and all new demo components use `standalone: true`, `input()`/`contentChild()`/`computed()` signal APIs, and `OnPush` |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | `AvatarComponent` uses `AVATAR_*` style maps, `SOLID_SEVERITY_BG`, and `mergeClasses()`; demos use design tokens with `dark:` variants |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | `AvatarComponent` and all demos use `<med-icon>` (`IconComponent`) and `<med-overlay-badge>` |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | `AvatarComponent` is a display primitive, not a form input |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | `FBK-009.S1–S4` map to Jest `[TEST]` tasks before `AvatarComponent` edits; `FBK-021.S1` maps to Playwright E2E `e2e/site/avatar-docs.spec.ts` |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | `AvatarComponent` is non-interactive; `aria-hidden`/`aria-label`/`alt` are preserved and tested in Jest and E2E |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | All code, prose, demos, and tests are original and written in English |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | No hardcoded internal UI strings are added; `label` and `alt` are consumer inputs |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | Adds a `minor` changeset for `@medra.dev/ui` without changing Angular baseline or peer ranges |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | `FBK-009.S1–S4` and `FBK-021.S1` tests assert every Given/Then clause with defaults left unset |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | pass | Release workflows are untouched |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/avatar/avatar.component.spec.ts` and `npx playwright test e2e/site/avatar-docs.spec.ts`
- **Framework:** Jest (unit) and Playwright (real-browser E2E)

| Scenario | Level | Test location |
|---|---|---|
| `FBK-009.S1` | unit | `projects/medra/ui/src/lib/avatar/avatar.component.spec.ts` |
| `FBK-009.S2` | unit | `projects/medra/ui/src/lib/avatar/avatar.component.spec.ts` |
| `FBK-009.S3` | unit | `projects/medra/ui/src/lib/avatar/avatar.component.spec.ts` |
| `FBK-009.S4` | unit | `projects/medra/ui/src/lib/avatar/avatar.component.spec.ts` |
| `FBK-021.S1` | e2e | `e2e/site/avatar-docs.spec.ts` |

## Architecture & Interfaces

- **`AvatarComponent` (`projects/medra/ui/src/lib/avatar/avatar.component.ts`):**
  - Add `readonly icon = input<string>('user');`.
  - Add `readonly contentTemplate = contentChild('content', { read: TemplateRef });` using Angular signal `contentChild`.
  - Template precedence: `@if (contentTemplate(); as tpl)` via `NgTemplateOutlet` → `@else if (image() && !imageFailed())` → `@else if (initials())` → `@else` `<med-icon [name]="resolvedIcon()" [attr.name]="resolvedIcon()" variant="solid" [class]="iconSizeClass()" />`.
  - `showsFallbackBackground` remains `!this.image() || this.imageFailed()`, so `severity` background applies to `#content` templates when no `image` is set, and `isDecorative` / `fallbackAriaLabel` remain unchanged for `#content` unless `label`/`alt` are provided.
- **Docs page (`projects/site/src/app/pages/docs/components/avatar.page.ts`):**
  - Nine `EXAMPLES` sections: `Basic`, `Icon`, `Image`, `Badge`, `Shape`, `Sizes`, `AvatarGroup`, `Template`, `Accessibility`.
  - Regenerate `projects/site/src/content/api/avatar.json` via `projects/site/tools/generate-api-docs.mts` (or `npm run -w projects/site generate:api` — verify script in `projects/site/package.json` during apply).

## Decisions

### D-01: Custom template via `#content` `contentChild`

**Choice:** Use `contentChild<TemplateRef<unknown>>('content')` rendered with `NgTemplateOutlet` inside the styled avatar `<span>`.
**Alternatives:** Plain `<ng-content>` without a template ref.
**Rationale:** `@if (contentTemplate())` lets `AvatarComponent` cleanly preserve the fallback chain (`image` → `initials` → `icon`) when no `#content` template is supplied, matching `ProgressBarComponent`'s `#content` convention in the same capability.

### D-02: Separate `AvatarGroup` page stays out of scope

**Choice:** Document `AvatarGroup` as one section (`example-avatar-group`) on `/docs/components/avatar`, leaving `/docs/components/avatar-group` for its own parity change.
**Alternatives:** Combine `avatar` and `avatar-group` into one change.
**Rationale:** Keeps the change bounded to `AvatarComponent` and `/docs/components/avatar`, matching `qa/parity/primeng-parity-priorities.md` where `avatar` and `avatar-group` are tracked separately.
