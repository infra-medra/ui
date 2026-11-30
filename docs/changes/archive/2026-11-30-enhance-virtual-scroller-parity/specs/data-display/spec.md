# Delta: Data Display

**Capability:** `data-display`

## ADDED Requirements

### REQ DAT-087: Virtual scroller list semantics

The viewport of `med-virtual-scroller` SHALL have `role="list"` and `tabindex` equal to the `tabindex` input (default `0`). `ariaLabel` SHALL set its `aria-label` and `ariaLabelledBy` its `aria-labelledby`; while either is unset (default) the viewport SHALL have no such attribute. Each rendered row SHALL have `role="listitem"`, `aria-setsize` equal to the number of items and `aria-posinset` equal to its index plus one. The trailing row that `loading` renders SHALL have `role="listitem"` and its spinner SHALL be labelled by `loadingLabel` (default `'Loading'`).

#### Scenario DAT-087.S1: List roles and positions

- **Given** a virtual scroller of 1,000 items with `ariaLabel`, `ariaLabelledBy` and `tabindex` unset
- **When** the rendered range is items 500 to 502
- **Then** the viewport has `role="list"`, `tabindex="0"` and no `aria-label` or `aria-labelledby`
- **And** the three rendered rows have `role="listitem"`, `aria-setsize="1000"` and `aria-posinset` 501, 502 and 503, in order

#### Scenario DAT-087.S2: Named list and custom tab index

- **Given** one virtual scroller with `ariaLabel` `'Build log'` and `tabindex` `-1`, and another with `ariaLabelledBy` `'log-heading'`
- **When** they render
- **Then** the first viewport has `aria-label="Build log"`, `tabindex="-1"` and no `aria-labelledby`
- **And** the second viewport has `aria-labelledby="log-heading"` and no `aria-label`

#### Scenario DAT-087.S3: Loading row

- **Given** one virtual scroller with `loading` `true` and `loadingLabel` `'Fetching rows'`, and another with `loading` `true` and `loadingLabel` unset
- **When** they render
- **Then** each has a trailing row with `role="listitem"` holding a spinner
- **And** the first spinner is labelled "Fetching rows" and the second "Loading"

### REQ DAT-088: Virtual scroller item templates

`med-virtual-scroller` SHALL render each item with the template declared as `#item`, or else with its unnamed projected template, passing a context whose `$implicit` is the item, `index` its position in `items`, `count` the number of items, `first` and `last` whether it is the first or last item, and `even` and `odd` the parity of `index`. When a `#loadingItem` template is projected, it SHALL render instead, with the same context, for every item that is `null` or `undefined`; without one, such items SHALL render with the item template.

#### Scenario DAT-088.S1: Item context

- **Given** a virtual scroller of the items "A", "B" and "C" with an unnamed template that prints `$implicit`, `index`, `count`, `first`, `last`, `even` and `odd`
- **When** it renders all three items
- **Then** the rows print "A 0 3 true false true false", "B 1 3 false false false true" and "C 2 3 false true true false"

#### Scenario DAT-088.S2: Named item and loading item templates

- **Given** a virtual scroller of the items "A", `null`, "C" and `undefined` with an `#item` template that prints the item and a `#loadingItem` template that prints "Loading row" and `index`
- **When** it renders all four items
- **Then** the rows print "A", "Loading row 1", "C" and "Loading row 3", in order
- **And** the same items with only the `#item` template render four rows with the item template

### REQ DAT-089: Virtual scroller placeholder lazy loading

When `lazy` is `true`, `med-virtual-scroller` SHALL NOT emit the append-style `lazyLoad` of DAT-018 and SHALL instead, on each rendered range change, consider the indices in the range (capped at the item count) that no earlier `lazyLoad` covered since the item count last changed. With `step` greater than `0` it SHALL emit `lazyLoad` once for each `step`-sized block (`first` a multiple of `step`, `last` the next multiple capped at the item count) that holds such an index, in ascending order; with `step` `0` (default) it SHALL emit `lazyLoad` once with `first` the lowest such index and `last` one past the highest. `last` SHALL be exclusive. A change of the item count SHALL forget every earlier request; replacing `items` with an array of the same length SHALL NOT.

#### Scenario DAT-089.S1: Step blocks

- **Given** `lazy` `true`, `step` `20` and 100 items, all `null`
- **When** the rendered range becomes 0 to 5, then 15 to 25, then 0 to 5 again
- **Then** `lazyLoad` emitted `{ first: 0, last: 20 }`, then `{ first: 20, last: 40 }`
- **And** nothing more

#### Scenario DAT-089.S2: Unrequested span without step

- **Given** `lazy` `true`, `step` unset and 100 items, all `null`
- **When** the rendered range becomes 0 to 10, then 5 to 15, then 98 to 104
- **Then** `lazyLoad` emitted `{ first: 0, last: 10 }`, then `{ first: 10, last: 15 }`, then `{ first: 98, last: 100 }`
- **And** the append-style `lazyLoad` of DAT-018 never emitted

#### Scenario DAT-089.S3: Loaded data keeps the requests, a new count forgets them

- **Given** `lazy` `true`, `step` `20`, 100 `null` items and a rendered range of 0 to 5 that requested `{ first: 0, last: 20 }`
- **When** the consumer replaces `items` with 100 items whose first 20 are loaded, the range becomes 0 to 5 again, then the consumer sets 50 `null` items and the range becomes 0 to 5
- **Then** no `lazyLoad` emitted after the same-length replacement
- **And** `lazyLoad` emitted `{ first: 0, last: 20 }` after the 50-item change

### REQ DAT-090: Virtual scroller documentation page

The `/docs/components/virtual-scroller` page SHALL list its examples in an `EXAMPLES` index and render, for each of Basic, Horizontal, Lazy, Infinite scroll, Programmatic, Template and Accessibility, a section with an `example-*` heading reachable from "On this page", English prose, a live demo and its code block, without console or hydration errors.

#### Scenario DAT-090.S1: Every example section works

- **Given** the built docs site
- **When** a visitor opens `/docs/components/virtual-scroller` and follows each "On this page" link
- **Then** each of the seven sections scrolls into view with its prose, demo and code block
- **And** the Basic list scrolls to later rows, the Horizontal list scrolls sideways, the Lazy demo shows placeholders that fill in after scrolling, the Infinite scroll demo appends rows, the Programmatic buttons jump to a row, the Template demo shows its context, and the Accessibility list is named with positions on its rows, with no console or hydration error

## MODIFIED Requirements

### REQ DAT-018: Virtual scroller

`med-virtual-scroller` SHALL render only a viewport of rows sized by the consumer class (not by content) with `itemSize` (default 40) fixed row height, and SHALL handle thousands of items without rendering one DOM row per item. While `lazy` is `false` (default), it SHALL emit `lazyLoad` with the rendered range once when the item count is within `lazyLoadThreshold` of the rendered range, not for the same count again, and again after items grow past the threshold; placeholder lazy loading is defined in DAT-089. `scrollIndexChange` SHALL emit `{first, last}` on the rendered range independently of the threshold. `scrollToIndex()` SHALL scroll to an item, optionally with a behavior. `loading` SHALL render a trailing spinner row; `orientation` `horizontal` SHALL scroll horizontally.

#### Scenario DAT-018.S1: Lazy only once per length

- **Given** a scroller whose item count is within the threshold
- **When** change detection runs repeatedly without the count changing
- **Then** `lazyLoad` is emitted only once

#### Scenario DAT-018.S2: Append-style lazy load by default

- **Given** a virtual scroller of 3 items with `lazy` and `lazyLoadThreshold` unset
- **When** it renders and its first range settles, then the consumer appends a fourth item
- **Then** `lazyLoad` emitted once with `first` `3` after the first range
- **And** emitted again with `first` `4` after the append
