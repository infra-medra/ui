# Delta: Data Display

**Capability:** `data-display`

## ADDED Requirements

### REQ DAT-091: Virtual scroller loader

While `loading` is `true`, the viewport of `med-virtual-scroller` SHALL have `aria-busy="true"`, and otherwise no `aria-busy`. When `showLoader` is `true` and the loader is active (`loading` is `true`, or a delayed check of DAT-092 is pending): with a `#loader` template projected, every rendered row SHALL render that template, with the row's item context, instead of the item or `#loadingItem` template; without one, an overlay covering the viewport SHALL render the `#loaderIcon` template when projected, else a spinner labelled `loadingLabel`; in both cases the trailing loading row of DAT-087 SHALL NOT render. When `showLoader` is `false` (default), `loading` SHALL keep rendering the trailing loading row and no overlay.

#### Scenario DAT-091.S1: Overlay loader

- **Given** a virtual scroller of 100 items with `showLoader` `true`, `loading` `true` and no `#loader` or `#loaderIcon` template
- **When** it renders
- **Then** an overlay covers the viewport with a spinner labelled "Loading", the viewport has `aria-busy="true"` and no trailing loading row renders
- **And** after `loading` becomes `false` the overlay is gone, the viewport has no `aria-busy` and the rows show the item template

#### Scenario DAT-091.S2: Row loader template

- **Given** a virtual scroller of the items "A", "B" and "C" with `showLoader` `true`, `loading` `true` and a `#loader` template that prints "Skeleton" and `index`
- **When** it renders
- **Then** the three rows print "Skeleton 0", "Skeleton 1" and "Skeleton 2"
- **And** no overlay and no trailing loading row render

#### Scenario DAT-091.S3: Loader icon template

- **Given** a virtual scroller with `showLoader` `true`, `loading` `true` and a `#loaderIcon` template that prints "Busy"
- **When** it renders
- **Then** the overlay shows "Busy"
- **And** no spinner renders

#### Scenario DAT-091.S4: Default trailing row

- **Given** a virtual scroller with `loading` `true` and `showLoader` unset
- **When** it renders
- **Then** the trailing loading row renders and no overlay renders
- **And** the viewport has `aria-busy="true"`

### REQ DAT-092: Virtual scroller delay

When `delay` is greater than `0`, `med-virtual-scroller` SHALL run the `lazyLoad` check of DAT-018 or DAT-089 only after the rendered range has stayed unchanged for `delay` milliseconds, once, on the latest range; a range change while waiting SHALL restart the wait. `scrollIndexChange` SHALL emit on every range change without waiting. While a check is pending and `showLoader` is `true`, the loader of DAT-091 SHALL be active. With `delay` `0` (default) the check SHALL run on every range change, as before. A pending check SHALL be cancelled when the component is destroyed.

#### Scenario DAT-092.S1: Lazy check waits for scrolling to settle

- **Given** `lazy` `true`, `step` `20`, `delay` `150`, `showLoader` `true`, a `#loader` template and 200 `null` items, after the first range has been requested
- **When** the rendered range becomes 40 to 45, then 100 ms later 80 to 85, then 150 ms pass
- **Then** `scrollIndexChange` emitted both ranges immediately and the rows rendered the `#loader` template until the 150 ms passed
- **And** `lazyLoad` emitted only `{ first: 80, last: 100 }` after the wait, and the rows then render their usual template

#### Scenario DAT-092.S2: No delay by default

- **Given** `lazy` `true`, `step` `20`, `delay` unset and 200 `null` items
- **When** the rendered range becomes 40 to 45
- **Then** `lazyLoad` emits `{ first: 40, last: 60 }` at once

### REQ DAT-093: Virtual scroller grid

With `orientation` `both`, `med-virtual-scroller` SHALL virtualize rows vertically with the row height taken from `itemSize` (its first value when it is `[rowHeight, cellWidth]`), SHALL let each rendered row be wider than the viewport so the viewport scrolls horizontally, and SHALL pass `cellWidth` (the second value of `itemSize`, or `itemSize` itself when it is a number) to the item, `#loadingItem` and `#loader` templates. In the `vertical` and `horizontal` orientations `cellWidth` SHALL be `null`, and an `[rowHeight, cellWidth]` `itemSize` SHALL use its first value.

#### Scenario DAT-093.S1: Grid rows and cell width

- **Given** `orientation` `both`, `itemSize` `[50, 120]` and 1,000 rows of 30 cells, with a template that prints `cellWidth` and renders each cell `cellWidth` pixels wide
- **When** the rendered range is rows 0 to 2
- **Then** each rendered row is 50 px tall, prints "120" and is marked as able to grow wider than the viewport
- **And** the viewport scrolls vertically

#### Scenario DAT-093.S2: Number item size and other orientations

- **Given** one scroller with `orientation` `both` and `itemSize` `60`, and one with `orientation` unset and `itemSize` `[50, 120]`
- **When** they render
- **Then** the first passes `cellWidth` `60` and its rows are 60 px tall
- **And** the second passes `cellWidth` `null` and its rows are 50 px tall

## MODIFIED Requirements

### REQ DAT-090: Virtual scroller documentation page

The `/docs/components/virtual-scroller` page SHALL list its examples in an `EXAMPLES` index and render, for each of Basic, Horizontal, Grid, Delay, Loading, Lazy, Infinite scroll, Programmatic, Template and Accessibility, a section with an `example-*` heading reachable from "On this page", English prose, a live demo and its code block, without console or hydration errors.

#### Scenario DAT-090.S1: Every example section works

- **Given** the built docs site
- **When** a visitor opens `/docs/components/virtual-scroller` and follows each "On this page" link
- **Then** each of the ten sections scrolls into view with its prose, demo and code block
- **And** the Basic list scrolls to later rows, the Horizontal list scrolls sideways, the Grid scrolls down and sideways, the Delay demo shows loader rows while it waits, the Loading demo shows its overlay and skeleton rows while loading, the Lazy demo shows placeholders that fill in after scrolling, the Infinite scroll demo appends rows, the Programmatic buttons jump to a row, the Template demo shows its context, and the Accessibility list is named with positions on its rows, with no console or hydration error
