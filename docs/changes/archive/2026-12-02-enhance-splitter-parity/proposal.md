# Proposal: enhance-splitter-parity

## Why

`med-splitter` already covers the core of PrimeNG Splitter: projected `med-splitter-panel`s separated by consumer-placed `med-splitter-gutter`s, a horizontal or vertical `orientation`, a two-way `sizes`, per-panel `minSize`, `maxSize` and `collapsible` (double-click on the gutter), `resizeStart` and `resizeEnd`, state persistence with `stateKey` and `stateStorage`, and gutters with `role="separator"`, value attributes, a label, 1% arrow-key steps and a per-gutter `disabled`. These gaps remain:

- The keyboard step cannot be changed (PrimeNG `step`).
- There is no event while a drag is in progress (PrimeNG `onResize`) or when a panel collapses or expands (PrimeNG `onCollapse`).
- The whole splitter cannot be disabled at once (PrimeNG `disabled`).
- The gutter misses parts of the WAI-ARIA Window Splitter pattern: Home and End do nothing, and it has no `aria-controls` pointing at the panel it resizes.
- The gutter's `aria-orientation` follows the splitter's layout instead of the separator line itself: the bar between side-by-side panels is a vertical line but reports `horizontal`, so screen readers announce the wrong orientation.
- Nested splitters are listed as a v1 scope cut in the TSDoc, with no test or demo.

The docs page has two demos, no "On this page" index and no E2E coverage. This change closes those gaps.

## What Changes

- New `step` input (default `1`) sets the percentage an arrow key moves the gutter.
- New `resizeMove` output emits the sizes on every drag move and arrow-key step, and new `panelCollapse` output emits `{ index, collapsed }` when a double-click collapses or restores a panel.
- New `disabled` input on the splitter disables every gutter, as a gutter's own `disabled` does.
- Home and End move the gutter so the panel before it reaches its smallest and largest allowed size.
- Each panel gets an `id`, and each gutter's `aria-controls` references the panel before it.
- The gutter's `aria-orientation` becomes the orientation of the separator line: `vertical` in a horizontal splitter and `horizontal` in a vertical one. The existing CNT-011 scenario and `splitter.component.spec.ts` assertions change with it, as the user decided.
- Nested splitters are covered by a test and a demo, and the scope-cut note is removed. The TSDoc is rewritten to match.
- The docs page moves to the current pattern: an `EXAMPLES` index and nine sections (Basic, Vertical, Size, Min and max, Nested, Collapsible, Stateful, Events, Accessibility), each with prose, a demo and a code block, and a new E2E spec.

## Scope

### In scope

- `projects/medra/ui/src/lib/splitter/**`, with Jest tests first in new spec files; `splitter.component.spec.ts` keeps its assertions except the two `aria-orientation` expectations, which flip.
- `.changeset/splitter-parity.md` (`minor`, `@medra.dev/ui`).
- `projects/site/src/app/pages/docs/components/splitter.page.ts`, demos `demos/splitter-*.demo.{ts,html}`, prose `content/docs/splitter-*.txt`, replacing the old demos and prose.
- New `e2e/site/splitter-docs.spec.ts`.

### Out of scope

- `gutterSize`, a per-panel `size`, `minSizes` and `panelSizes` for templates, and `panelStyleClass`: the gutter's `class`, the panel's `minSize`, and `[sizes]` cover them.
- Automatic gutters: gutters stay consumer-placed elements.
- Pass-through, design-token and unstyled options.

## Track

**Track:** full
**Rationale:** Adds inputs, outputs, keys and ARIA changes to `med-splitter` in `@medra.dev/ui`, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** Layout, keyboard and ARIA of resizable panels; the existing storage persistence is unchanged and stores only numeric sizes; no authentication, secret or dependency is involved.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `content-containers` | modified | CNT-010, CNT-011, CNT-012, CNT-106 |

## Impact

- **Code:** `projects/medra/ui/src/lib/splitter/**`, `.changeset/splitter-parity.md`, `projects/site/src/app/pages/docs/components/splitter.page.ts`, `demos/splitter-*`, `content/docs/splitter-*.txt`, `e2e/site/splitter-docs.spec.ts`.
- **Interfaces:** `SplitterComponent` gains `step`, `disabled`, `resizeMove` and `panelCollapse`; new exported `SplitterResizeMoveEvent` and `SplitterPanelCollapseEvent`; gutters gain Home/End and `aria-controls`; the gutter's `aria-orientation` flips.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
