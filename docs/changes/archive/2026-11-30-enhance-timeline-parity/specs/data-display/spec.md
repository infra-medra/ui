# Delta: Data Display

**Capability:** `data-display`

## ADDED Requirements

### REQ DAT-083: Timeline ordered list and accessible name

`med-timeline` SHALL render its events as the items of one ordered list (`<ol>`), in `value` order. `ariaLabel` SHALL set the list's `aria-label` and `ariaLabelledBy` its `aria-labelledby`; while either is unset (default) the list SHALL have no such attribute. The list SHALL add no ARIA role of its own.

#### Scenario DAT-083.S1: Ordered list

- **Given** a timeline of the events "Ordered", "Shipped" and "Delivered", with `ariaLabel` and `ariaLabelledBy` unset
- **When** it renders
- **Then** one `<ol>` holds three `<li>` items in that order and no `<ul>` renders
- **And** the `<ol>` has no `role`, `aria-label` or `aria-labelledby` attribute

#### Scenario DAT-083.S2: Named list

- **Given** one timeline with `ariaLabel` `'Order history'` and another with `ariaLabelledBy` `'history-heading'`
- **When** they render
- **Then** the first `<ol>` has `aria-label="Order history"` and no `aria-labelledby`
- **And** the second `<ol>` has `aria-labelledby="history-heading"` and no `aria-label`

### REQ DAT-084: Timeline alignment

With `align` `alternate`, `med-timeline` SHALL render an opposite column on every event, before the marker in the DOM, holding the `#opposite` template when one is projected and empty otherwise, in both layouts; even-indexed events (0, 2, …) SHALL keep the DOM order and odd-indexed events SHALL be reversed. With any other `align`, the opposite column SHALL render only when an `#opposite` template is projected. In the vertical layout, `right` SHALL reverse every event, `left` SHALL reverse none, and `top` and `bottom` SHALL behave as `left`; on an event whose marker is on the left the content column SHALL be text-aligned left and the opposite column right, and on a reversed event the content column SHALL be text-aligned right and the opposite column left. In the horizontal layout, `bottom` SHALL reverse every event, `top` SHALL reverse none, and `left` and `right` SHALL behave as `top`.

#### Scenario DAT-084.S1: Alternate centers the marker without an opposite template

- **Given** a vertical timeline of three events with `align` `alternate` and no `#opposite` template
- **When** it renders
- **Then** each event has an empty opposite column, then the marker column, then the content column, in DOM order
- **And** the first and third events are not reversed and the second is

#### Scenario DAT-084.S2: Alternate in the horizontal layout

- **Given** a horizontal timeline of two events with `align` `alternate` and no `#opposite` template
- **When** it renders
- **Then** each event has an empty opposite column before its marker column
- **And** the first event is not reversed and the second is

#### Scenario DAT-084.S3: Right alignment text

- **Given** a vertical timeline of two events with `align` `right` and an `#opposite` template
- **When** it renders
- **Then** every event is reversed
- **And** every content column is text-aligned right and every opposite column left

#### Scenario DAT-084.S4: Left alignment keeps the compact layout

- **Given** a vertical timeline of two events with `align` unset and no `#opposite` template
- **When** it renders
- **Then** no event has an opposite column and no event is reversed
- **And** every content column is text-aligned left

### REQ DAT-085: Timeline template context

The `#content`, `#marker` and `#opposite` templates of `med-timeline` SHALL each receive, for every event, a context whose `$implicit` is the event, `index` its position in `value`, `first` whether it is the first event and `last` whether it is the last.

#### Scenario DAT-085.S1: Context fields in every template

- **Given** a timeline of the events "A", "B" and "C" with `#content`, `#marker` and `#opposite` templates that each print `$implicit`, `index`, `first` and `last`
- **When** it renders
- **Then** each template prints "A 0 true false", "B 1 false false" and "C 2 false true" for the three events, in order
- **And** the event "B" in each template is the same object as `value[1]`

### REQ DAT-086: Timeline documentation page

The `/docs/components/timeline` page SHALL list its examples in an `EXAMPLES` index and render, for each of Basic, Alignment, Opposite, Horizontal, Custom and Accessibility, a section with an `example-*` heading reachable from "On this page", English prose, a live demo and its code block, without console or hydration errors.

#### Scenario DAT-086.S1: Every example section works

- **Given** the built docs site
- **When** a visitor opens `/docs/components/timeline` and follows each "On this page" link
- **Then** each of the six sections scrolls into view with its prose, demo and code block
- **And** the Alignment demo shows left, right and alternate timelines, the Horizontal demo shows horizontal timelines, the Custom demo shows its icon markers and numbered steps, and the Accessibility demo's ordered list is named by its heading, with no console or hydration error

## MODIFIED Requirements

### REQ DAT-019: Timeline

`med-timeline` SHALL render one list item per event in `value` with projected content, a marker for each (default dot, or a `#marker` template), and a connector between events but not after the last. It SHALL render nothing for an empty value. An `#opposite` template SHALL render in its own column, before the marker in the DOM, bound to the event; without one, the opposite column SHALL render empty with `align` `alternate` and be absent otherwise. `layout` SHALL support vertical (default) and horizontal, and `align` SHALL support left (default), right and alternate in the vertical layout and top, bottom and alternate in the horizontal layout.

#### Scenario DAT-019.S1: Connectors

- **Given** a timeline of three events
- **When** it renders
- **Then** there are three markers and two connectors
