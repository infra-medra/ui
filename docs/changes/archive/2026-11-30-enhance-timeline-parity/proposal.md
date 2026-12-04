# Proposal: enhance-timeline-parity

## Why

Developers reading `/docs/components/timeline` see two unindexed demos with no `EXAMPLES` list, no "On this page" index and no E2E coverage, and the intro still claims there is no horizontal layout or alignment input. The component itself has three gaps against common timeline usage. Its events are an unordered `<ul>` although a timeline is ordered by nature, and the list cannot be given an accessible name. `align="alternate"` does not center the marker unless an `#opposite` template is projected, because the opposite column only renders when it is, so alternating events do not actually alternate around a central line. With `align="right"` the content still reads left-aligned, away from the marker. And the templates only receive the event, so numbered steps or a "last event" style need the consumer to look the index up again. Closing these gaps brings the component and its page to the coverage of the other parity-reviewed components.

## What Changes

- The events render in an ordered list (`<ol>`) instead of `<ul>`; new `ariaLabel` and `ariaLabelledBy` inputs name that list.
- With `align` `alternate`, the opposite column always renders (empty without an `#opposite` template), in both layouts, so the marker line sits between the two halves of every event.
- In the vertical layout, text in the content and opposite columns aligns toward the marker: content left and opposite right on rows with the marker on the left, the reverse on rows with the marker on the right (`align` `right`, odd rows of `alternate`).
- The `#content`, `#marker` and `#opposite` templates receive `index`, `first` and `last` besides `$implicit` (the event), typed as `TimelineTemplateContext<T>`.
- The TSDoc is rewritten to describe the current layout and alignment behavior.
- The docs page gains `EXAMPLES` with Basic, Alignment, Opposite, Horizontal, Custom and Accessibility sections, each with English prose, a live demo and a code block, and an E2E spec.

## Scope

### In scope

- `TimelineComponent` changes above, with Jest tests first, TSDoc, the exported `TimelineTemplateContext` type, and `.changeset/timeline-parity.md` (`minor`, `@medra.dev/ui`).
- `timeline.page.ts`, its `demos/timeline-*.demo.{ts,html}` and `content/docs/timeline-*.txt`, rewritten to the `EXAMPLES` pattern; the existing marker-and-opposite demo is split into the Opposite and Custom sections.
- `e2e/site/timeline-docs.spec.ts` covering every section, TOC links, the rendered layouts and zero console/hydration errors.

### Out of scope

- PrimeNG's Interactive and Activity Feed examples — compositions of the same three templates with buttons or avatars, adding no component behavior.
- Pass Through, Styled/Unstyled and design-token (`dt`) inputs — not applicable by nature; `class` covers styling.
- Arbitrary attribute pass-through to the list — the two explicit ARIA inputs cover naming, the MedraUi pattern for other list components.

## Track

**Track:** full
**Rationale:** Adds public inputs and a type to `TimelineComponent` in `@medra.dev/ui` and changes its list semantics and alternate layout, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** UI-only rendering of consumer-provided data in memory; no authentication, sensitive data, new external input, secrets, infrastructure or dependency change.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `data-display` | modified | DAT-019, DAT-083, DAT-084, DAT-085, DAT-086 |

## Impact

- **Code:** `projects/medra/ui/src/lib/timeline/**`, `.changeset/timeline-parity.md`, `projects/site/src/app/pages/docs/components/timeline.page.ts`, `demos/timeline-*`, `content/docs/timeline-*.txt`, `e2e/site/timeline-docs.spec.ts`.
- **Interfaces:** new inputs `ariaLabel` and `ariaLabelledBy`; new type `TimelineTemplateContext<T>`; template contexts gain `index`, `first` and `last` (additive, `let-event` keeps working). The list element changes from `<ul>` to `<ol>`, and `align="alternate"` now always renders the opposite column. Existing inputs keep their names and defaults.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
