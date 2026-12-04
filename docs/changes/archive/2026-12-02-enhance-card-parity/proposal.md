# Proposal: enhance-card-parity

## Why

`med-card` already covers the core of PrimeNG Card: `title` and `subtitle` inputs, a padded body for default content, a full-bleed `medCardHeader` slot, rich `medCardTitle` and `medCardSubtitle` slots and a `medCardFooter` slot whose divider only appears when it has content. These gaps remain:

- The regions cannot be styled one by one, which PrimeNG offers through its pass-through options and uses in its Advanced example to make room for an avatar overlapping the header.
- The `title` input always renders an `h3`, so a card placed under an `h3` or an `h4` breaks the page's heading outline.
- An empty footer element is still rendered when the card has no `medCardFooter` content.

The docs page has one section, two demos, no "On this page" index and no E2E coverage. This change closes those gaps.

## What Changes

- New `headerClass`, `bodyClass` and `footerClass` inputs merge consumer classes into the header, body and footer regions.
- New `titleLevel` input (`2`–`6`, default `3`) sets the heading level of the `title` input's heading.
- The header and footer regions are rendered only when the card has `medCardHeader` or `medCardFooter` content.
- The TSDoc is rewritten to match.
- The docs page moves to the current pattern: an `EXAMPLES` index and five sections (Basic, Footer, Form, Advanced, Accessibility), each with prose, a demo and a code block, and a new E2E spec. The Accessibility section shows a card used as a named `region` through attributes on `med-card`, which already reach the host element.

## Scope

### In scope

- `projects/medra/ui/src/lib/card/card.component.ts`, with Jest tests first in a new spec file; `card.component.spec.ts` keeps its assertions.
- `.changeset/card-parity.md` (`minor`, `@medra.dev/ui`).
- `projects/site/src/app/pages/docs/components/card.page.ts`, demos `demos/card-*.demo.{ts,html}`, prose `content/docs/card-*.txt`, replacing the old demos and prose; icons the demos need in `projects/site/src/app/app.config.ts`.
- New `e2e/site/card-docs.spec.ts`.

### Out of scope

- `header` and `subheader` aliases: `title` and `subtitle` already fill those roles.
- `#header`, `#title`, `#subtitle`, `#content` and `#footer` templates: the attribute projection already fills the same regions (D-01).
- A built-in `role`: PrimeNG enforces none, and consumers set it on `med-card`.
- Pass-through, design-token and unstyled options.

## Track

**Track:** full
**Rationale:** Adds inputs and changes the rendered regions of `med-card` in `@medra.dev/ui`, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** Layout and heading level of a content container; no user data, URL handling, authentication, secret or dependency is involved.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `content-containers` | modified | CNT-001, CNT-103 |

## Impact

- **Code:** `projects/medra/ui/src/lib/card/**`, `.changeset/card-parity.md`, `projects/site/src/app/pages/docs/components/card.page.ts`, `demos/card-*`, `content/docs/card-*.txt`, `projects/site/src/app/app.config.ts`, `e2e/site/card-docs.spec.ts`.
- **Interfaces:** `CardComponent` gains `headerClass`, `bodyClass`, `footerClass` and `titleLevel`, and a new exported `CardTitleLevel` type; the header and footer regions are no longer rendered without content.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
