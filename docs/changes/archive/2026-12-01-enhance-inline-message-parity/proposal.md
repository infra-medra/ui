# Proposal: enhance-inline-message-parity

## Why

PrimeNG dropped its separate InlineMessage; its equivalent is Message with `variant="simple"`, which offers an `icon`, an `#icon` template and `size`, and lets the text wrap. `med-inline-message` stays as MedraUi's lightweight inline hint (`inline-flex`, polite status, no close button), but it only has `severity` and `class`: the icon cannot be changed or replaced, there is no size, and the text is truncated to one line, so a longer validation message is cut off. The site also does not register the `mini` icons it uses for `secondary` and `contrast`, so those severities show the missing-icon placeholder on the site. The docs page has two sections, no "On this page" index and no E2E coverage. This change closes those gaps.

## What Changes

- `med-inline-message` gains `icon` (icon name; default: the severity icon), an `<ng-template #icon>` slot that replaces the icon element, and `size` (`sm`, `default`, `lg`; default `default`), which sets the text and icon size.
- The text wraps instead of being truncated to one line, with the icon aligned to the first line.
- The class TSDoc is rewritten and explains when to use Message instead.
- The site registers the `mini` `chatBubbleLeftEllipsis` and `megaphone` icons.
- The docs page moves to the current pattern: an `EXAMPLES` index and six sections (Basic, Severity, Icon, Sizes, Form, Accessibility), each with prose, a demo and a code block, and a new E2E spec.

## Scope

### In scope

- `inline-message.component.ts` changes above, with Jest tests first, in a new spec file; existing tests keep their assertions.
- `.changeset/inline-message-parity.md` (`minor`, `@medra.dev/ui`), which notes that text now wraps and that `secondary` and `contrast` need the `mini` icons registered.
- `projects/site/src/app/app.config.ts` icon registration.
- `projects/site/src/app/pages/docs/components/inline-message.page.ts`, demos `demos/inline-message-{basic,severity,icon,sizes,form,accessibility}.demo.{ts,html}` (replacing `inline-message-severities`), prose `content/docs/inline-message-*.txt`.
- New `e2e/site/inline-message-docs.spec.ts`.

### Out of scope

- A close button and `life`: an inline message has neither (FBK-003); `med-message variant="simple"` covers that.
- `role="alert"` for `danger`: a validation hint that appears while typing stays polite.
- Variants, pass-through, design-token and unstyled modes.
- Deprecating `med-inline-message` in favor of `med-message variant="simple"`.

## Track

**Track:** full
**Rationale:** Adds inputs and a template slot to `med-inline-message` in `@medra.dev/ui` and changes how its text lays out, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** Styling inputs and a template slot over consumer content; no authentication, sensitive data, new external input, secrets, infrastructure or dependency change.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `feedback-and-status` | modified | FBK-003, FBK-017 |

## Impact

- **Code:** `projects/medra/ui/src/lib/inline-message/**`, `.changeset/inline-message-parity.md`, `projects/site/src/app/app.config.ts`, `projects/site/src/app/pages/docs/components/inline-message.page.ts`, `demos/inline-message-*`, `content/docs/inline-message-*.txt`, `e2e/site/inline-message-docs.spec.ts`.
- **Interfaces:** new `med-inline-message` inputs `icon` and `size` and the `#icon` template slot; the text wraps instead of truncating.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
