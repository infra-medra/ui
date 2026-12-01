# Proposal: enhance-message-parity

## Why

`med-message` already covers most of PrimeNG's Message: severities with their own icon, `closable` with a `closed` event, `icon`, `size`, `life`, and a `status`/`alert` role chosen by severity. Several gaps remain. There are only four severities, while PrimeNG also has `secondary` (a neutral note) and `contrast` (a high-emphasis banner). There is no `variant`: PrimeNG's `outlined` (border and colored text on a transparent background) and `simple` (colored text with no box, the style used for validation messages under a field) are missing. The icon can only be swapped for another icon name, not for custom content such as an avatar (PrimeNG's `#icon` template), and the close button's icon cannot be changed (`closeIcon`). The class doc has truncated sentences. The docs live in a combined "Message / Toast" page with no "On this page" index and no E2E coverage. This change closes those gaps and gives Message its own page in the current docs pattern.

## What Changes

- `MessageSeverity` gains `secondary` and `contrast`, with their own icon, icon color and card styles; `med-inline-message` gets matching text colors, since it shares the type.
- `med-message` gains `variant` (`default`, `outlined`, `simple`; default `default`), `closeIcon` (icon name, default `x-mark`) and an `<ng-template #icon>` slot that replaces the severity icon.
- The class TSDoc is rewritten.
- A new docs page `/docs/components/message` with an `EXAMPLES` index and nine sections (Basic, Severity, Variant, Icon, Closable, Life, Sizes, Form, Accessibility), a new E2E spec, a "Message" nav entry and API table; the Message sections leave the combined page, which keeps only Toast and is labeled "Toast" until the Toast change gives it its own page.

## Scope

### In scope

- `message.styles.ts`, `message.component.ts` and `inline-message.component.ts` changes above, with Jest tests first and TSDoc.
- `.changeset/message-parity.md` (`minor`, `@medra.dev/ui`).
- Existing tests keep their assertions; the new cases go in a new spec file.
- New `projects/site/src/app/pages/docs/components/message.page.ts`, demos `demos/message-{basic,severity,variant,icon,closable,life,sizes,form,accessibility}.demo.{ts,html}`, prose `content/docs/message-*.txt`, a `message` entry in `projects/site/tools/generate-api-docs.mts` and in the site nav; `message-toast.page.ts` loses its Message sections, and `message.component.ts` leaves its API entry.
- New `e2e/site/message-docs.spec.ts`.

### Out of scope

- A `container` template: projected content already covers custom bodies.
- A message that removes itself on close: `med-message` stays presentational and emits `closed`.
- Always using `role="alert"`: the severity-based `status`/`alert` choice stays.
- Motion options, pass-through, design-token and unstyled modes.
- Toast changes, which follow in their own change.

## Track

**Track:** full
**Rationale:** Adds severities, a variant input, a template slot and an input to `med-message` in `@medra.dev/ui`, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** Styling inputs and a template slot over consumer content; no authentication, sensitive data, new external input, secrets, infrastructure or dependency change.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `feedback-and-status` | modified | FBK-001, FBK-002, FBK-003, FBK-016 |

## Impact

- **Code:** `projects/medra/ui/src/lib/message/**`, `projects/medra/ui/src/lib/inline-message/inline-message.component.ts`, `.changeset/message-parity.md`, `projects/site/src/app/pages/docs/components/{message,message-toast}.page.ts`, `demos/message-*`, `content/docs/message-*.txt`, `projects/site/tools/generate-api-docs.mts`, `projects/site/src/app/nav/site-nav.ts`, `e2e/site/message-docs.spec.ts`.
- **Interfaces:** `MessageSeverity` gains `secondary` and `contrast` (also accepted by Toast, ConfirmDialog, ConfirmPopup and InlineMessage); new `MessageVariant` type; new `med-message` inputs `variant`, `closeIcon` and the `#icon` template slot.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
