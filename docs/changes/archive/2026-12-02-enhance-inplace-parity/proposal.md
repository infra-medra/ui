# Proposal: enhance-inplace-parity

## Why

`med-inplace` covers PrimeNG Inplace's toggle between a display button and its content, `closable`, `disabled`, `preventClick`, the `activate` and `deactivate` events and the `#content` template with `closeCallback`. These gaps remain:

- It cannot be opened or closed from code, as PrimeNG's Controlled example does with `activate()` and `deactivate()`.
- The `#content` template is instantiated before the first activation, so PrimeNG's Lazy example, which loads data on `activate`, cannot defer its content.
- `closeCallback` drops the event it is called with.
- The display button is named only by its projected value (for example "Jane Doe"), with no way to say it edits it (PrimeNG `displayProps`), and it carries an `aria-expanded` that is always `false` while it is visible.
- Escape does not close the content.
- The display and content regions take no classes (PrimeNG `display` and `content` pass-through).
- The display button's focus ring uses the untyped `ring-(--focus-ring-width)`, which `mergeClasses` drops next to the ring color, so it likely shows no ring.

The docs page has one demo, no "On this page" index and no E2E coverage. This change closes those gaps.

## What Changes

- New public `open(event?)` and `close(event?)` methods. `open()` does nothing while `disabled` or already active; `close()` does nothing while inactive; each emits its event only when it changes the state. `preventClick` keeps blocking only the click.
- The `#content` template is rendered on the first activation and kept afterwards, so its state survives a close and reopen.
- `closeCallback(event)` passes its event to `deactivate`.
- New `displayAriaLabel` input names the display button; the display button no longer has `aria-expanded`.
- With `closable`, Escape inside the content closes it and returns focus to the display button, unless the key was already handled.
- New `displayClass` and `contentClass` inputs, merged into the display button and the content region.
- The focus ring uses the typed `ring-(length:--focus-ring-width)`.
- The TSDoc is rewritten.
- The docs page moves to the current pattern: an `EXAMPLES` index and six sections (Basic, Controlled, Image, Input, Lazy, Accessibility), each with prose, a demo and a code block, and a new E2E spec.

## Scope

### In scope

- `projects/medra/ui/src/lib/inplace/inplace.component.ts`, with Jest tests first in a new spec file; `inplace.component.spec.ts` keeps its assertions.
- `.changeset/inplace-parity.md` (`minor`, `@medra.dev/ui`).
- `projects/site/src/app/pages/docs/components/inplace.page.ts`, demos `demos/inplace-*.demo.{ts,html}`, prose `content/docs/inplace-*.txt`, replacing the old demo and prose.
- New `e2e/site/inplace-docs.spec.ts`.

### Out of scope

- `aria-live="polite"` on the root: it would announce the whole content on each toggle, while focus already moves into and out of it.
- A `#display` template: the projected `medInplaceDisplay` content covers it.
- Pass-through, design-token and unstyled options.

## Track

**Track:** full
**Rationale:** Adds methods, inputs, key handling and a rendering change to `med-inplace` in `@medra.dev/ui`, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** Toggles projected content; no user data is stored or sent, and no URL, authentication, secret or dependency is involved.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `content-containers` | modified | CNT-013, CNT-108 |

## Impact

- **Code:** `projects/medra/ui/src/lib/inplace/**`, `.changeset/inplace-parity.md`, `projects/site/src/app/pages/docs/components/inplace.page.ts`, `demos/inplace-*`, `content/docs/inplace-*.txt`, `e2e/site/inplace-docs.spec.ts`.
- **Interfaces:** `InplaceComponent` gains `open()`, `close()`, `displayAriaLabel`, `displayClass` and `contentClass`; its display button loses `aria-expanded`; its `#content` template renders from the first activation.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
