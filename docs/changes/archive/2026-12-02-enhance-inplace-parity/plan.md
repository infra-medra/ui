# Plan: enhance-inplace-parity

## Summary

**Methods.** `open(event?: Event)` and `close(event?: Event)` become public. `open()` returns early when `disabled()` or `active()`; otherwise it sets `active` and emits `activate`. `close()` returns early when `!active()`; otherwise it clears `active` and emits `deactivate`. The display button's click calls a protected `onDisplayClick(event)` that returns early when `preventClick()` and otherwise calls `open(event)`, so `preventClick` only blocks the click (CNT-013.S4, S5). The existing `afterRenderEffect` keeps moving focus into the content on activation and back to the display button on deactivation, for every path.

**Lazy template.** A `contentRendered` computed returns true once `active()` has been true and stays true (a monotonic flag set inside the computed). The `#content` outlet renders only while `contentRendered()`; projected `medInplaceContent` stays as it is, always in the DOM (CNT-013.S3, S6). The focus effect runs after render, so a template's first input is focused on its first activation.

**closeCallback.** The template context becomes `{ closeCallback: (event?: Event) => this.close(event) }` (CNT-013.S7).

**Name.** New `displayAriaLabel = input<string | null>(null)`, bound to the display button's `aria-label`; the `aria-expanded` binding is removed, since the button is hidden whenever it would be `true` (CNT-013.S8).

**Escape.** A `(keydown)` listener on the content region handles Escape when `closable()` and the event is not default-prevented: it prevents the default and calls `close(event)` (CNT-013.S9).

**Classes.** New `displayClass` and `contentClass` inputs are merged with `mergeClasses` into the display button's and the content region's defaults; the internal fields are renamed `displayClasses` and `contentClasses`. The focus ring becomes `focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-offset-(length:--focus-ring-offset)` so `mergeClasses` keeps it next to the ring color (CNT-013.S10).

The TSDoc is rewritten: views, activation paths and events, methods, lazy template, Escape, name, classes.

**Docs.** `inplace.page.ts` is rewritten with `EXAMPLES` and six sections; new demos and prose replace `inplace-basic`:

- Basic: a closable name field with `displayAriaLabel`, whose display shows the edited name.
- Controlled: an outside "Edit name"/"Cancel" button calling `open()` and `close()` through a template reference, and a Save button shown only while active.
- Image: a "View logo" display opening the site's brand image.
- Input: a `#content` template with an input and a Done button calling `closeCallback($event)`.
- Lazy: a list of orders loaded in the `activate` handler, with a loading message, rendered by a `#content` template.
- Accessibility: a closable email field with `displayAriaLabel`, opened with Enter and closed with Escape, with prose on the name, focus and keys.

A `minor` changeset records the API (CNT-108).

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | New members are `input()`s, `computed()`s and methods. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | Region classes go through `mergeClasses`; the focus ring uses the focus tokens with a `dark:` color. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | The close button keeps `med-icon`; no overlay. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | Inplace hosts the consumer's form controls but is not one. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | CNT-013 maps to the red task T001 before T003; CNT-108.S1, which checks the rendered focus ring, real focus and loading, maps to the red Playwright task T002 before T004. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; CNT-013.S1, S2, S8, S9 and CNT-108.S1 check them. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Demo content and prose are written from scratch in English. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | `closeLabel` keeps its English default; no new built-in string. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/inplace-parity.md` is `minor`. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | CNT-013.S8 starts with `displayAriaLabel` unset; CNT-013.S9 covers the not-closable case. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/inplace`. The full run is `npm test`. The E2E is `npx playwright test --reporter=list --project=site e2e/site/inplace-docs.spec.ts`.
- **Framework:** Jest with Angular TestBed, clicking and dispatching keyboard events and reading `document.activeElement`; Playwright against the built site for real focus, the rendered focus ring and the lazy loading.
- **Existing tests:** `inplace.component.spec.ts` keeps its assertions. It has no tags for CNT-013, so S1–S4 are repeated as tagged cases in the new `inplace-parity.spec.ts`, next to S5–S10.
- **Task checks:** each task's verify command runs only the spec files that task writes or turns green, plus the existing inplace spec.
- **E2E locators:** a locator is never held across a state change that would stop it matching; display buttons are found by their name before each click.
- **Defaults:** CNT-013.S8 starts with `displayAriaLabel` unset.
- **Review cases** (verify r1):
  - T005 writes, in the new `projects/medra/ui/src/lib/inplace/inplace-review.spec.ts`, an untagged case: an Escape the closable inplace handles inside its content does not reach a keydown listener on an ancestor element.
  - T006 stops the propagation of a handled Escape in `onContentKeydown`; drops `focus-visible:ring-offset-(length:--focus-ring-offset)` from the display button, matching the other components, whose untyped offset draws no offset; updates the TSDoc and `.changeset/inplace-parity.md` (Escape stays inside the inplace; `displayAriaLabel` should include the displayed value). With the user's authorization it edits the locked `inplace-parity.spec.ts`: a host with no bindings but the projected views (and one with only `[(active)]`) for S1, the unset half of S8 and the not-closable clause of S9, and `toBe` on the S7 event. In the docs, the Basic and Accessibility `displayAriaLabel` values include the displayed value ("Edit name, …", "Edit email address, …") and the Accessibility prose says why; the Image demo pairs `lockup.svg` with `lockup-inverted.svg` for dark mode; the Controlled demo's Save commits a draft and Cancel restores it, and its prose says the display button stays focusable under `preventClick`; the Lazy demo's content is a `role="status"` region. A pending item in `roadmap/roadmap-execucao.md` records that the library's untyped `ring-offset-(--focus-ring-offset)` draws no offset.
  - T007 (verify r2) rewords `projects/site/src/content/docs/inplace-lazy.txt` to say only the loaded orders are announced, since the status region is inserted already holding the loading message.
- **Public surface checklist:** `open()`, `close()`, `displayAriaLabel`, `displayClass`, `contentClass`, Escape, lazy `#content`, `closeCallback` event, removed `aria-expanded`.

| Scenario | Level | Test location |
|---|---|---|
| `CNT-013.S1` | unit | `projects/medra/ui/src/lib/inplace/inplace-parity.spec.ts` |
| `CNT-013.S2` | unit | `projects/medra/ui/src/lib/inplace/inplace-parity.spec.ts` |
| `CNT-013.S3` | unit | `projects/medra/ui/src/lib/inplace/inplace-parity.spec.ts` |
| `CNT-013.S4` | unit | `projects/medra/ui/src/lib/inplace/inplace-parity.spec.ts` |
| `CNT-013.S5` | unit | `projects/medra/ui/src/lib/inplace/inplace-parity.spec.ts` |
| `CNT-013.S6` | unit | `projects/medra/ui/src/lib/inplace/inplace-parity.spec.ts` |
| `CNT-013.S7` | unit | `projects/medra/ui/src/lib/inplace/inplace-parity.spec.ts` |
| `CNT-013.S8` | unit | `projects/medra/ui/src/lib/inplace/inplace-parity.spec.ts` |
| `CNT-013.S9` | unit | `projects/medra/ui/src/lib/inplace/inplace-parity.spec.ts` |
| `CNT-013.S10` | unit | `projects/medra/ui/src/lib/inplace/inplace-parity.spec.ts` |
| `CNT-108.S1` | e2e | `e2e/site/inplace-docs.spec.ts` |

## Accessibility

- **Roles:** the display view is a native `button`, named by its content or by `displayAriaLabel`; the close button is a `button` named by `closeLabel`.
- **Keyboard:** Enter and Space on the display button open the content and move focus to its first focusable element; with `closable`, Escape inside the content closes it, unless a nested element already handled the key; closing by any path returns focus to the display button.
- **Focus visibility:** the display button shows the library's focus ring, now with the typed width so it is not dropped; the close button keeps `medButton`'s ring.
- **Contrast:** display text keeps the consumer's colors; the hover background is unchanged.

## Decisions

### D-01: `open()` and `close()` instead of `activate()` and `deactivate()`

**Choice:** Name the methods `open()` and `close()`.
**Alternatives:** PrimeNG's `activate()` and `deactivate()`.
**Rationale:** `activate` and `deactivate` are already this component's outputs; a method with the same name is not possible.

### D-02: No `aria-live` on the root

**Choice:** Keep moving focus into and out of the content instead.
**Alternatives:** `aria-live="polite"` like PrimeNG.
**Rationale:** A live region would read out the whole content on every toggle, which is noisy, while the focus move already tells the user what changed.
