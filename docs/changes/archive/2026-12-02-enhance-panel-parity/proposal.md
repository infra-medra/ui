# Proposal: enhance-panel-parity

## Why

`med-panel` already covers the core of PrimeNG Panel: a `header`, projected content, `toggleable` with a two-way `collapsed`, `toggler`, `iconPos` and `showHeader`, and a toggle button with `aria-expanded`, `aria-controls` and configurable labels. These gaps remain:

- There are no events around a user toggle (PrimeNG `onBeforeToggle` and `onAfterToggle`).
- A toggleable panel's content is not a region named by its header, as PrimeNG's accessibility guide describes.
- The header cannot hold rich content or extra actions, the toggle indicator cannot be replaced, and there is no footer (PrimeNG `#header`, `#icons`, `#headericons` and `#footer`).
- The regions cannot be styled one by one, which PrimeNG offers through its pass-through options.
- The header text always renders an `h3`, which can break the page's heading outline.

The docs page has two demos, no "On this page" index and no E2E coverage. This change closes those gaps.

## What Changes

- New outputs `beforeToggle` and `afterToggle` emit the `collapsed` value before and after a user toggle, as Fieldset does, and not for a programmatic write to `collapsed`.
- A toggleable panel with a visible header gives its content `role="region"` and `aria-labelledby` pointing at the header's title, which gets an `id`.
- New slots: `medPanelHeader` replaces the `header` text with rich content, `medPanelIcons` adds actions to the header before the toggle button (a click on them does not toggle the panel), and `medPanelFooter` adds a footer with a top divider, rendered only when it has content.
- A `#toggleIcon` template, receiving `collapsed`, replaces the default chevron inside the toggle button.
- New `headerClass`, `contentClass` and `footerClass` inputs merge classes into each region.
- New `headerLevel` input (`2`–`6`, default `3`) sets the heading level of the `header` text.
- The TSDoc is rewritten to match.
- The docs page moves to the current pattern: an `EXAMPLES` index and six sections (Basic, Toggleable, Controlled, Indicator, Template, Accessibility), each with prose, a demo and a code block, and a new E2E spec.

## Scope

### In scope

- `projects/medra/ui/src/lib/panel/panel.component.ts` and a new `panel.directives.ts`, exported from the library entry point, with Jest tests first in new spec files; `panel.component.spec.ts` keeps its assertions.
- `.changeset/panel-parity.md` (`minor`, `@medra.dev/ui`).
- `projects/site/src/app/pages/docs/components/panel.page.ts`, demos `demos/panel-{basic,toggleable,controlled,indicator,template,accessibility}.demo.{ts,html}`, prose `content/docs/panel-*.txt` (not the `panel-menu-*` files), replacing the old Panel demos and prose; icons the demos need in `projects/site/src/app/app.config.ts`.
- New `e2e/site/panel-docs.spec.ts`.

### Out of scope

- Naming the toggle button after the header (PrimeNG `toggleButtonProps`): the configurable Expand and Collapse labels stay, and `aria-expanded` gives the state.
- An expand and collapse animation (`motionOptions`), already recorded as a v1 scope cut.
- `#header`, `#icons` and `#footer` templates: attribute projection fills the same regions (D-01).
- Pass-through, design-token and unstyled options.

## Track

**Track:** full
**Rationale:** Adds outputs, slots, a template, inputs and region semantics to `med-panel` in `@medra.dev/ui`, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** Layout, ARIA and events of a collapsible container; no user data, URL handling, authentication, secret or dependency is involved.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `content-containers` | modified | CNT-002, CNT-003, CNT-104 |

## Impact

- **Code:** `projects/medra/ui/src/lib/panel/**`, `projects/medra/ui/src/public-api.ts`, `.changeset/panel-parity.md`, `projects/site/src/app/pages/docs/components/panel.page.ts`, `demos/panel-*` (Panel only), `content/docs/panel-*.txt` (Panel only), `projects/site/src/app/app.config.ts`, `e2e/site/panel-docs.spec.ts`.
- **Interfaces:** `PanelComponent` gains `beforeToggle`, `afterToggle`, `headerClass`, `contentClass`, `footerClass`, `headerLevel` and a `#toggleIcon` template; new exported `PanelHeaderDirective`, `PanelIconsDirective`, `PanelFooterDirective`, `PanelHeaderLevel` and `PanelToggleIconContext`; a toggleable panel's content becomes a named region.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
