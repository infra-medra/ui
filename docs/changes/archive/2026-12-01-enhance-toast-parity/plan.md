# Plan: enhance-toast-parity

## Summary

`ToastService` keeps its stacks in a `Map<ToastComponent | null, ToastStack>`, where a stack is the container `ComponentRef`, its overlay handle and its current position. A call resolves its host as today. When no `<med-toast>` is registered, it uses the shared `null` stack, and when hosts exist and none matches the key, it returns `-1`. The call then pushes into that host's stack, which is created lazily at `options.position ?? host.position() ?? 'top-right'`. A later call with a different `position` moves only the stack it targets, so the shared stack keeps the OVL-019 behavior. `unregisterHost` closes that host's stack through the handle's `close()`. `dismiss(id)` and `clear(key?)` run on every stack. Duplicates are checked within the target stack (OVL-020).

`ToastComponent` gains `life = input<number | undefined>()` and `closed = output<ToastCloseEvent>()`. Its queries become `contentChild<string, TemplateRef<...>>('message' | 'headless', { read: TemplateRef })`. The service resolves `life` as `sticky ? 0 : options.life ?? host?.life() ?? 3000` (OVL-020).

`ToastContainerComponent` wraps each toast in a `<div class="pointer-events-auto">` that carries `styleClass` and the `mouseenter`/`mouseleave`/`focusin`/`focusout` listeners. A per-id `{ hovered, focused }` record pauses the timer while either flag is set. When both clear, the container starts a new timer with the full `life` (OVL-032).

The container separates `close(id, reason)` from `dismiss(id)`:

- **`close(id, reason)`** handles the user and timer paths: the close button, the template `onClose`, and the timer. It removes the toast and calls `onClose(message, reason)`, a callback that the service assigns when it creates the stack.
- **`dismiss(id)`** removes the toast without any event.

The service pushes the close event into a `Subject<ToastCloseEvent>`, exposed as `closed$`, and into the host's `closed` output (OVL-034).

`ToastOptions` and `ToastMessage` gain `icon` (bound to `med-message`'s `icon`), `styleClass` and `data`. `addAll(list)` maps `show`. The `messageTemplate` context becomes `{ $implicit: message, onClose }` (OVL-033). The `preventDuplicates` TSDoc spells out the duplicate rule.

On the site, `toast.page.ts` replaces `message-toast.page.ts` with nine sections. Each demo declares its own keyed `<med-toast>` host, so the demos' stacks don't interfere. The Position demo declares one host per corner. The `generate-api-docs.mts` entry and the nav move from `message-toast` to `toast`, and the old prose and demo files are removed (OVL-035). A `minor` changeset records the new API.

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | Only standalone components change; new state uses `input()`, `output()`, `contentChild()` and signals; timers use `setTimeout` as today. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | Toasts keep `med-message` styling; `styleClass` is a consumer class on the wrapper with no new tokens. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | Each stack opens through `OverlayService.openGlobal` and closes through its handle; icons go through `med-message`'s `med-icon`. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | No form field. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | OVL-020, OVL-032, OVL-033 and OVL-034 map to the red task T001 before T003–T005; OVL-035.S1 maps to the red Playwright task T002 before T006, which also checks two corners and hover in a real browser. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; focus pausing is OVL-032.S3 and roles are checked in the E2E spec. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Demo content and prose are written from scratch in English. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | No new strings; `closeLabel` stays per call. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/toast-parity.md` is `minor`; the API additions are additive and the per-host stack only changes layout when several hosts exist. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | OVL-020.S3 leaves `life` unset on the call; OVL-034.S1 checks both emitters and the count. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/toast`. The full run is `npm test`. The E2E is `npx playwright test --reporter=list --project=site e2e/site/toast-docs.spec.ts`.
- **Framework:** Jest with Angular TestBed and fake timers for unit tests; Playwright against the built site for E2E.
- **Existing tests:**
  - `toast.service.spec.ts` and `toast.component.spec.ts` keep their assertions. The shared stack still moves on a new `position`, and with one host all its messages stay in one stack.
  - `tests/parity/docs-site-wave3.test.ts` changes its `'message-toast'` API key to `'toast'`, with the user's authorization. The member list stays the same.
- **New files:**
  - `toast-parity.spec.ts`, for the service and container scenarios.
  - `toast-host.spec.ts`, for the `<med-toast>` scenarios.
- **Untagged cases** that T001 also writes:
  - a sticky toast stays sticky after hover;
  - a call with no host still uses the single shared stack when another host was destroyed;
  - `closed$` emits `'close'` for a headless `onClose`.
- **Public surface checklist:**
  - `ToastOptions` and `ToastMessage`: `icon`, `styleClass` and `data`.
  - `ToastCloseEvent`.
  - `ToastService`: `addAll` and `closed$`.
  - `<med-toast>`: `life` and `(closed)`.
  - The `messageTemplate` `onClose`.

| Scenario | Level | Test location |
|---|---|---|
| `OVL-020.S1` | unit | `projects/medra/ui/src/lib/toast/toast-host.spec.ts` |
| `OVL-020.S2` | unit | `projects/medra/ui/src/lib/toast/toast-host.spec.ts` |
| `OVL-020.S3` | unit | `projects/medra/ui/src/lib/toast/toast-host.spec.ts` |
| `OVL-020.S4` | unit | `projects/medra/ui/src/lib/toast/toast-host.spec.ts` |
| `OVL-020.S5` | unit | `projects/medra/ui/src/lib/toast/toast-host.spec.ts` |
| `OVL-032.S1` | unit | `projects/medra/ui/src/lib/toast/toast-parity.spec.ts` |
| `OVL-032.S2` | unit | `projects/medra/ui/src/lib/toast/toast-parity.spec.ts` |
| `OVL-032.S3` | unit | `projects/medra/ui/src/lib/toast/toast-parity.spec.ts` |
| `OVL-033.S1` | unit | `projects/medra/ui/src/lib/toast/toast-parity.spec.ts` |
| `OVL-033.S2` | unit | `projects/medra/ui/src/lib/toast/toast-parity.spec.ts` |
| `OVL-033.S3` | unit | `projects/medra/ui/src/lib/toast/toast-parity.spec.ts` |
| `OVL-033.S4` | unit | `projects/medra/ui/src/lib/toast/toast-parity.spec.ts` |
| `OVL-034.S1` | unit | `projects/medra/ui/src/lib/toast/toast-host.spec.ts` |
| `OVL-034.S2` | unit | `projects/medra/ui/src/lib/toast/toast-parity.spec.ts` |
| `OVL-034.S3` | unit | `projects/medra/ui/src/lib/toast/toast-parity.spec.ts` |
| `OVL-035.S1` | e2e | `e2e/site/toast-docs.spec.ts` |

## Accessibility

- **Roles:**
  - Each stack stays a `role="region"` with `aria-live="polite"`.
  - Toasts keep `med-message`'s roles: `danger` is an assertive `alert`, and every other severity is a polite `status`.
  - The wrapper `div` has no role.
- **Timing:**
  - Hovering or focusing a toast pauses its timer, so a keyboard user can tab to the close button or a template button without the toast disappearing (WCAG 2.2.1). Sticky toasts need no timer.
  - The Life prose recommends `sticky` for messages that need action.
- **Keyboard:** the close button stays a `medButton` named by `closeLabel`. Template buttons are the consumer's, and the Template demo uses a `medButton`.
- **Contrast:** unchanged. Toasts reuse the Message card styles, including `secondary` and `contrast`.

## Decisions

### D-01: One stack per host, shared stack without hosts

**Choice:** Key stacks by their `<med-toast>` host, plus one shared stack for calls when no host is registered.
**Alternatives:** One stack per position shared by hosts at that position (two hosts at the same corner would interleave, and destroying one host would not remove its stack); keeping one stack for everything (two corners cannot show toasts at once, unlike PrimeNG).
**Rationale:** This matches PrimeNG's one stack per `p-toast`. It also keeps the existing hostless behavior and its tests: one shared stack that moves on a new `position`.

### D-02: Restart the full life after a pause

**Choice:** After hover and focus leave, start a new timer with the toast's full `life`.
**Alternatives:** Resume with the remaining time.
**Rationale:** PrimeNG restarts the timer. Restarting also gives a reader who just looked away a full period to finish, with no extra state to track.

### D-03: Close events only for user and timer closes

**Choice:** `closed$` and `(closed)` emit for the close button, a template's `onClose`, and an expired `life`. They do not emit for `dismiss()` or `clear()`.
**Alternatives:** Emitting for every removal, which reports the caller's own action back to it, sometimes many times for a `clear()`.
**Rationale:** The event tells the app something it didn't do itself, as PrimeNG's `onClose` does.

### D-04: `styleClass` on a wrapper element

**Choice:** Name the option `styleClass` and put it, with the hover and focus listeners, on a wrapper `div` around each toast. That covers both `med-message` and headless content.
**Alternatives:** `class`, which is awkward as an object key and in destructuring; putting the class on `med-message`, which would leave headless toasts without it.
**Rationale:** One element per toast carries the class and the listeners whatever the template is. `styleClass` is also PrimeNG's name for it.

### D-05: Toast gets its own page

**Choice:** Replace `message-toast.page.ts` with `toast.page.ts` at `/docs/components/toast`, and update the baseline API test key from `message-toast` to `toast`.
**Alternatives:** Keeping the `message-toast` slug. The URL and API file would keep naming a combination that no longer exists, now that Message has its own page.
**Rationale:** Each component has its own page, and the page count stays at 86, because one page replaces another.
