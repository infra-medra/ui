# Plan: enhance-inline-message-parity

## Summary

`InlineMessageComponent` gains `icon = input<string | null>(null)`, `size = input<MessageSize>('default')` (reusing Message's `MessageSize` type) and `iconTemplate = contentChild<string, TemplateRef<void>>('icon', { read: TemplateRef })`. The template renders the icon template through `NgTemplateOutlet` inside a `shrink-0` span when it is set, and otherwise `med-icon` with `icon() ?? MESSAGE_SEVERITY_ICON[severity()]` in the `mini` variant (FBK-003.S4, S5). A `SIZE_CLASS` map gives each size its text class and an icon class with a small top margin that centers the icon on the first line: `sm` `text-xs` with `size-3.5 mt-px`, `default` `text-sm` with `size-4 mt-0.5`, `lg` `text-base` with `size-5 mt-0.5` (FBK-003.S6). The wrapper becomes `inline-flex items-start gap-1.5` and the text span drops `truncate` for `min-w-0`, so the text wraps (FBK-003.S7). The class TSDoc is rewritten and points to `med-message variant="simple"` for a closable or assertive message.

On the site, `app.config.ts` registers the `mini` `chatBubbleLeftEllipsis` and `megaphone` icons, and `inline-message.page.ts` is rewritten with `EXAMPLES` and six sections, new demos and prose (`inline-message-severities` is replaced by `inline-message-severity`). The Icon demo uses the registered `mini` `pencil` icon and a small avatar-style template (FBK-017). A `minor` changeset records the API and the wrapping change.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | Only a standalone component changes; new state uses `input()` and `contentChild()`. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | Sizes are Tailwind scale classes in a literal map; colors keep their `dark:` pairs; the consumer `class` still goes through `mergeClasses`. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | Icons use `med-icon`; no overlay. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | No form field. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | FBK-003.S4–S7 map to the red task T001 before T003; FBK-017.S1 maps to the red Playwright task T002 before T004, which also checks the wrapping in a real browser. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; roles are asserted in FBK-003.S1 and the E2E spec. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Demo content and prose are written from scratch in English. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | No new strings. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/inline-message-parity.md` is `minor`; inputs are additive and wrapping is a layout fix. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | FBK-003.S6 leaves `size` unset for the default case; FBK-003.S4 also checks the text color. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/inline-message` (full: `npm test`); E2E `npx playwright test --reporter=list --project=site e2e/site/inline-message-docs.spec.ts`
- **Framework:** Jest + Angular TestBed (unit); Playwright (E2E against the built site)
- **Existing tests:** `inline-message.component.spec.ts` and `inline-message-parity.spec.ts` keep their assertions; the wrapper keeps `inline-flex`, `text-sm` by default and the color class. New cases go in the new `inline-message-icon-size.spec.ts`.
- **Untagged cases** that T001 also writes: `icon` set to `null` falls back to the severity icon; the icon template wins over `icon`.
- **Public surface checklist:** `icon`, `size` and the `#icon` template slot.

| Scenario | Level | Test location |
|---|---|---|
| `FBK-003.S1` | unit | `projects/medra/ui/src/lib/inline-message/inline-message-parity.spec.ts` |
| `FBK-003.S2` | unit | `projects/medra/ui/src/lib/inline-message/inline-message-parity.spec.ts` |
| `FBK-003.S3` | unit | `projects/medra/ui/src/lib/inline-message/inline-message-parity.spec.ts` |
| `FBK-003.S4` | unit | `projects/medra/ui/src/lib/inline-message/inline-message-icon-size.spec.ts` |
| `FBK-003.S5` | unit | `projects/medra/ui/src/lib/inline-message/inline-message-icon-size.spec.ts` |
| `FBK-003.S6` | unit | `projects/medra/ui/src/lib/inline-message/inline-message-icon-size.spec.ts` |
| `FBK-003.S7` | unit | `projects/medra/ui/src/lib/inline-message/inline-message-icon-size.spec.ts` |
| `FBK-017.S1` | e2e | `e2e/site/inline-message-docs.spec.ts` |

## Accessibility

- **Roles:** unchanged: every severity is a polite `role="status"`, so a hint that appears while typing is announced without interrupting. The Accessibility prose points to `med-message` with `severity="danger"` for an assertive alert.
- **Icons:** decorative (`aria-hidden`); an icon template should hide its content from assistive technology or be meaningful on its own, as the Icon prose says.
- **Form use:** the Form demo links the message to its field with `aria-describedby` and marks the field `invalid`.
- **Contrast:** text colors are unchanged (600 on light, 400 on dark); `text-xs` keeps the same colors.

## Decisions

### D-01: Wrap text by default

**Choice:** Drop `truncate` and let the text wrap, aligning the icon to the first line.
**Alternatives:** Keep `truncate` (long validation messages stay cut off with no way to read them); add a `wrap` input (an option for something that should simply work).
**Rationale:** A validation hint must be readable in full, and PrimeNG's simple message wraps. The consumer `class` lands on the wrapper, not the text span, so it cannot truncate the text; a one-line option would need its own input and is left to a later change.

### D-02: Keep InlineMessage as its own component

**Choice:** Keep `med-inline-message` and extend it, documenting `med-message variant="simple"` as the choice for closable or assertive messages.
**Alternatives:** Deprecate it in favor of `med-message variant="simple"` (a breaking path for current users of an inline, lightweight hint).
**Rationale:** It is `inline-flex` and always polite, which suits hints next to a field; the two overlap but serve different layouts.
