# Proposal: enhance-toast-parity

## Why

`ToastService` and `<med-toast>` already cover the core of PrimeNG's Toast: severities, `summary`/`detail`, `life` and `sticky`, `closable`, keyed channels, `preventDuplicates`, `clear`, position, and `messageTemplate`/`headlessTemplate`. Several gaps remain:

- **One stack only.** Every `<med-toast>` host shares a single stack, so two hosts at different positions cannot show toasts at the same time. In PrimeNG each `p-toast` is its own stack at its own position.
- **No pause on hover.** The timer keeps running while the user reads or focuses a toast, and it can disappear mid-reading. PrimeNG pauses it on hover.
- **Host defaults.** A host cannot set a default `life` for its messages.
- **Per-message options.** A message cannot carry its own `icon`, a `styleClass` or arbitrary `data` for its template.
- **Events and batching.** There is no close event and no way to add several messages in one call (PrimeNG's `onClose` and `addAll`).
- **Templates.**
  - `messageTemplate` gets no `onClose`, so a custom body cannot close its toast.
  - The host's `#message` and `#headless` queries also match plain elements with those names; ConfirmDialog already reads them as templates.
- **Docs.** The `preventDuplicates` semantics are not documented. Toast shares the combined `message-toast` page, which has no "On this page" index and no E2E coverage.

This change closes those gaps and gives Toast its own page at `/docs/components/toast`.

## What Changes

- **Stacks.** Each `<med-toast>` host owns its own stack at its `position`. Calls with no host keep using the single shared stack, which a later call with a different `position` still moves. Removing a host disposes its stack.
- **Pause on hover and focus.** Hovering or focusing a toast pauses its timer. When the pointer and focus have both left, the timer restarts with the toast's full `life`.
- **`<med-toast>` host.**
  - A new `life` input sets the default lifetime of its messages.
  - The new `(closed)` output emits a `ToastCloseEvent` for its messages.
  - Its `#message` and `#headless` queries read only templates.
- **`ToastOptions`.** New `icon`, `styleClass` and `data` options. `ToastMessage` carries them too.
- **`ToastService`.**
  - New `addAll(options[])`, which returns the ids.
  - New `closed$` observable of `ToastCloseEvent` (`{ message, reason: 'close' | 'life' }`). It emits when a user closes a toast or its `life` runs out, not for `dismiss()` or `clear()`.
- **Template context.** The `messageTemplate` context gains `onClose`.
- **Docs.**
  - The `preventDuplicates` TSDoc states what counts as a duplicate: a visible message in the same stack with the same `key`, `severity`, `summary` and `detail`.
  - A new docs page `/docs/components/toast` replaces `message-toast`. It has an `EXAMPLES` index and nine sections: Basic, Severity, Position, Multiple, Life, Template, Headless, Duplicates, Accessibility.
  - The page comes with a new E2E spec, a "Toast" nav entry and an API table.

## Scope

### In scope

- **Library:** the changes above in `toast.types.ts`, `toast.service.ts`, `toast-container.component.ts` and `toast.component.ts`. The Jest tests come first, in new spec files, and each new member gets TSDoc.
- **Changeset:** `.changeset/toast-parity.md` (`minor`, `@medra.dev/ui`).
- **Site page:** new `projects/site/src/app/pages/docs/components/toast.page.ts`, replacing `message-toast.page.ts`.
- **Demos:** `demos/toast-{basic,severity,position,multiple,life,template,headless,duplicates,accessibility}.demo.{ts,html}`, replacing `toast-message` and `toast-position`.
- **Prose:** `content/docs/toast-*.txt`, replacing `message-toast-*.txt` and `toast-message.txt`.
- **API docs and nav:** the `message-toast` entry becomes `toast` in `projects/site/tools/generate-api-docs.mts` and in the site nav.
- **Baseline test:** `tests/parity/docs-site-wave3.test.ts` reads the API file `message-toast.json`, which becomes `toast.json`. That existing test needs a one-word edit, which needs the user's authorization.
- **E2E:** new `e2e/site/toast-docs.spec.ts`.

### Out of scope

- **Rejected PrimeNG features:**
  - Breakpoints, motion options, pass-through, design-token and unstyled modes.
  - A `baseZIndex`/`autoZIndex`: the CDK overlay container sets stacking.
  - A per-message `contentStyleClass`: `styleClass` and the templates cover it.
- **Pause behavior:** resuming with the remaining time instead of restarting `life`. PrimeNG restarts it.
- **Old URL:** a redirect from `/docs/components/message-toast`. The site has no redirect mechanism, and the nav and search index point to the new page.

## Track

**Track:** full
**Rationale:** Adds inputs, an output, options, a service method and an observable to Toast in `@medra.dev/ui`, and changes how hosts map to stacks. That needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** UI timing, layout and template context over consumer content. There is no authentication, sensitive data, new external input, secrets, infrastructure or dependency change.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `overlays` | modified | OVL-020, OVL-032, OVL-033, OVL-034, OVL-035 |

## Impact

- **Code:** `projects/medra/ui/src/lib/toast/**`, `.changeset/toast-parity.md`, `projects/site/src/app/pages/docs/components/{toast,message-toast}.page.ts`, `demos/toast-*`, `content/docs/{toast,message-toast}-*.txt`, `projects/site/tools/generate-api-docs.mts`, `projects/site/src/app/nav/site-nav.ts`, `tests/parity/docs-site-wave3.test.ts`, `e2e/site/toast-docs.spec.ts`.
- **Interfaces:** `ToastOptions` and `ToastMessage` gain `icon`, `styleClass` and `data`; new `ToastCloseEvent` type; `ToastService` gains `addAll()` and `closed$`; `<med-toast>` gains the `life` input and the `(closed)` output; the `messageTemplate` context gains `onClose`; each host now has its own stack.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
