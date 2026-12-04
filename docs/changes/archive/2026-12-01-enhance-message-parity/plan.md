# Plan: enhance-message-parity

## Summary

`MessageSeverity` becomes `'info' | 'success' | 'warn' | 'danger' | 'secondary' | 'contrast'`. `MESSAGE_SEVERITY_ICON` maps `secondary` to `chat-bubble-left-ellipsis` and `contrast` to `megaphone`; `MESSAGE_SEVERITY_ICON_CLASS` gives `secondary` a surface tone and `contrast` `text-current`, so its icon follows the text color in every variant. A new `MessageVariant` type (`'default' | 'outlined' | 'simple'`) is added. `messageCardVariants` keeps `flex items-start rounded-lg` as its base, takes the border from `variant` (`border` for `default` and `outlined`, none for `simple`), and sets colors through `compoundVariants`, one literal string per severity and variant so Tailwind's scanner finds them. `simple` also adds `p-0` after the size padding, which `mergeClasses` resolves in its favor (FBK-001).

`MessageComponent` gains `variant` (default `'default'`), `closeIcon` (default `'x-mark'`) and `iconTemplate = contentChild<string, TemplateRef<void>>('icon', { read: TemplateRef })`; when the template is set it is rendered through `NgTemplateOutlet` in place of `med-icon` (FBK-001, FBK-002). `InlineMessageComponent`'s `TEXT_CLASS` gets `secondary` and `contrast` entries (FBK-003). The class TSDoc is rewritten without the truncated sentences.

On the site, a new `message.page.ts` holds nine sections with new demos and prose, `generate-api-docs.mts` gets a `message` entry for `message.component.ts` (removed from `message-toast`), the nav gains "Message" and relabels `message-toast` as "Toast", and `message-toast.page.ts` drops its two Message sections and their demos and prose (FBK-016). A `minor` changeset records the new API.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | Only standalone components change; new state uses `input()` and `contentChild()`. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | The variants are CVA compound variants on surface and severity tokens, each with a `dark:` counterpart, and the consumer `class` still goes through `mergeClasses`. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | Icons use `med-icon`; no overlay. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | No form field. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | FBK-001.S1–S7, FBK-002.S6 and FBK-003.S1–S3 map to the red task T001 before T003–T004. FBK-016.S1 maps to the red Playwright task T002 before T005. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; roles are asserted in FBK-001.S1, S2, S4, S6 and the E2E spec. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Demo content and prose are written from scratch in English. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | No new strings; the close button keeps `closeLabel`. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/message-parity.md` is `minor`; widening a union type and adding inputs is additive. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | FBK-001.S1 leaves `severity` unset; FBK-002.S6 also checks the button's name. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/message projects/medra/ui/src/lib/inline-message` (full: `npm test`); E2E `npx playwright test --reporter=list --project=site e2e/site/message-docs.spec.ts`
- **Framework:** Jest + Angular TestBed (unit); Playwright (E2E against the built site)
- **Existing tests:**
  - **Kept unchanged:** `message.component.spec.ts`, `message.styles.spec.ts` and `inline-message.component.spec.ts`; the default variant keeps the classes they assert (`bg-<severity>-50`, the size padding).
  - **Already tagged:** FBK-002.S1–S5 are covered by the existing tagged tests in `message.component.spec.ts`.
  - **New files:** `message-parity.spec.ts` and `inline-message-parity.spec.ts`. FBK-001.S1–S3 and FBK-003.S1–S2, untagged today, are repeated there as tagged cases.
- **Beyond the tagged scenarios**, T001 also writes untagged tests for:
  - `simple` keeping the size's text size;
  - the contrast icon following the text color (`text-current`);
  - `closeIcon` unset rendering `x-mark`.
- **Registered icons:** `e2e/site/message-docs-icons.spec.ts` (T007) also tags FBK-016.S1 and fails when a Message demo shows the missing-icon placeholder (`rect[stroke-dasharray]`) or logs a `[med-icon]` warning, which the first E2E cannot see.
- **Public surface checklist:**
  - `MessageSeverity` `secondary` and `contrast`;
  - `MessageVariant` and the `variant` input;
  - `closeIcon` and the `#icon` template slot.

| Scenario | Level | Test location |
|---|---|---|
| `FBK-001.S1` | unit | `projects/medra/ui/src/lib/message/message-parity.spec.ts` |
| `FBK-001.S2` | unit | `projects/medra/ui/src/lib/message/message-parity.spec.ts` |
| `FBK-001.S3` | unit | `projects/medra/ui/src/lib/message/message-parity.spec.ts` |
| `FBK-001.S4` | unit | `projects/medra/ui/src/lib/message/message-parity.spec.ts` |
| `FBK-001.S5` | unit | `projects/medra/ui/src/lib/message/message-parity.spec.ts` |
| `FBK-001.S6` | unit | `projects/medra/ui/src/lib/message/message-parity.spec.ts` |
| `FBK-001.S7` | unit | `projects/medra/ui/src/lib/message/message-parity.spec.ts` |
| `FBK-002.S1` | unit | `projects/medra/ui/src/lib/message/message.component.spec.ts` |
| `FBK-002.S2` | unit | `projects/medra/ui/src/lib/message/message.component.spec.ts` |
| `FBK-002.S3` | unit | `projects/medra/ui/src/lib/message/message.component.spec.ts` |
| `FBK-002.S4` | unit | `projects/medra/ui/src/lib/message/message.component.spec.ts` |
| `FBK-002.S5` | unit | `projects/medra/ui/src/lib/message/message.component.spec.ts` |
| `FBK-002.S6` | unit | `projects/medra/ui/src/lib/message/message-parity.spec.ts` |
| `FBK-003.S1` | unit | `projects/medra/ui/src/lib/inline-message/inline-message-parity.spec.ts` |
| `FBK-003.S2` | unit | `projects/medra/ui/src/lib/inline-message/inline-message-parity.spec.ts` |
| `FBK-003.S3` | unit | `projects/medra/ui/src/lib/inline-message/inline-message-parity.spec.ts` |
| `FBK-016.S1` | e2e | `e2e/site/message-docs.spec.ts`, `e2e/site/message-docs-icons.spec.ts` |

## Accessibility

- **Roles:** unchanged rule: `danger` is an assertive `alert`, every other severity (including `secondary` and `contrast`) a polite `status`, in every variant.
- **Close button:** still a `medButton` named by `closeLabel`; `closeIcon` only changes its decorative icon.
- **Icon template:** decorative by default; the Icon prose tells consumers to keep any text inside it hidden from assistive technology or meaningful on its own.
- **Contrast:** the new card styles use the same 800/200 text-on-50/950 pairs as the existing severities; `contrast` is surface-0 text on surface-900 (and the reverse in dark mode); `outlined` and `simple` use 700/300 text, which keeps WCAG AA on the page background. The Form demo pairs the simple error with `aria-describedby` on the field.

## Decisions

### D-01: Colors in compound variants

**Choice:** Express each severity's colors per variant as `compoundVariants` entries with literal class strings.
**Alternatives:** Separate CVA functions per variant (three parallel maps to keep in sync); building class names from template strings (Tailwind's scanner would not find them).
**Rationale:** One CVA keeps size and variant independent while every color stays a literal string, as `button.styles.ts` already does.

### D-02: Contrast icon follows the text

**Choice:** `MESSAGE_SEVERITY_ICON_CLASS.contrast` is `text-current`.
**Alternatives:** A per-variant icon color map (a second dimension for one severity).
**Rationale:** The contrast text color flips between the filled card and the outlined or simple message; inheriting it keeps the icon visible in all three, and in ConfirmDialog and ConfirmPopup, which reuse the map.

### D-03: Message keeps its own page; Toast stays on the combined page for now

**Choice:** Create `/docs/components/message` now and leave Toast on `message-toast`, relabeled "Toast", until the Toast change.
**Alternatives:** Splitting both pages in this change (pulls Toast docs into a Message change).
**Rationale:** Each change documents only the component it changes, and the Toast change replaces the remaining combined page.

### D-04: Register the new severity icons on the site

**Choice:** Add the solid `chatBubbleLeftEllipsis`, `megaphone` and `receiptPercent` icons to the site's `provideIcons` in `projects/site/src/app/app.config.ts`, and tell consumers in the changeset and the Severity prose to register `chat-bubble-left-ellipsis` and `megaphone` to use `secondary` and `contrast`.
**Alternatives:** Registering the icons inside the library (every consumer would ship them, against the opt-in icon model).
**Rationale:** Icons are opt-in through `provideIcons`; the site must register what its demos use, and consumers need to know the two new severities need two more icons.
