# Delta: Content Containers

**Capability:** `content-containers`

## ADDED Requirements

### REQ CNT-109: Carousel docs page

The Carousel docs page SHALL list, in its "On this page" index, the sections Basic, Circular, Autoplay, Responsive, Vertical, Templates, Controlled and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario CNT-109.S1: Every section works

- **Given** the Carousel docs page
- **When** a visitor uses each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic moves to its second page with the next button and with a leftward mouse swipe, and a navigation button shows a visible focus ring when reached with Tab; Circular wraps from its first page to its last with the previous button; Autoplay advances on its own, stops after its pause button is pressed, and keeps its live region off while playing; Responsive shows one item on a 600px-wide viewport; Vertical moves its track vertically; Templates shows its header, footer and custom navigation icons; Controlled goes to the page chosen by an outside button and reports page changes; Accessibility moves focus between indicators with the arrow keys and exposes its slides as labelled groups, with hidden slides not focusable

## MODIFIED Requirements

### REQ CNT-014: Carousel navigation and paging

`med-carousel` SHALL render all `value` items in a track and show `numVisible` at a time. Previous/next buttons SHALL move by one page of `numScroll` items (default `numVisible`), clamped so the last page is always full; the last page SHALL be current whenever the last item is visible. At the first page previous SHALL be hidden, and at the last next SHALL be hidden unless `circular` is true, in which case navigation wraps; when navigation, an indicator, a swipe or autoplay hides the focused button, focus SHALL move to the other navigation button. One indicator per page SHALL render with `aria-current` on the current one, hidden when `showIndicators` is false or only one page exists; only the current page's indicator SHALL be in the tab order, and ArrowLeft, ArrowRight, Home and End on an indicator SHALL move focus to the previous, next, first and last indicator. `showNavigators` false SHALL hide the buttons. `page` SHALL be two-way bindable: setting it SHALL show that page, clamped to the existing pages, and `pageChange` SHALL emit the new page only when the page actually changes through navigation, indicators, swiping or autoplay. A swipe of at least 50 pixels along the carousel's axis, and longer along it than across it, SHALL go to the next page (toward the start) or the previous page (toward the end), and the click that ends a swipe SHALL be suppressed. `orientation="vertical"` SHALL slide vertically within `verticalViewPortHeight`, keeping the visible items inside the viewport.

#### Scenario CNT-014.S1: Next

- **Given** a carousel with 6 items and `numVisible` 2 on page 0
- **When** the user clicks next
- **Then** the track moves by two items and `pageChange` emits 1

#### Scenario CNT-014.S2: Edge no-op

- **Given** a carousel on the first page
- **When** previous is invoked
- **Then** the position is unchanged and `pageChange` does not emit

#### Scenario CNT-014.S3: Circular wrap

- **Given** a circular carousel on the last page
- **When** the user clicks next
- **Then** it shows the first page

#### Scenario CNT-014.S4: Hidden indicators

- **Given** a carousel whose items all fit in `numVisible`
- **When** it renders
- **Then** no indicators are shown

#### Scenario CNT-014.S5: Clamped last page

- **Given** a carousel with 7 items and `numVisible` 3
- **When** the user clicks next twice, then previous once
- **Then** the third indicator is current after the second click, with the last item visible, and `pageChange` emitted 1 and then 2
- **And** previous returns to the second page and `pageChange` emits 1

#### Scenario CNT-014.S6: Controlled page

- **Given** a carousel with 6 items, `numVisible` 2 and `[(page)]` bound to a host value of 0
- **When** the host sets the value to 2, then the user clicks previous
- **Then** the third page is shown and its indicator is current, with no `pageChange` for the host's write
- **And** after previous, the host value is 1

#### Scenario CNT-014.S7: Swipe

- **Given** a horizontal carousel with 6 items and `numVisible` 2 on page 0
- **When** the pointer goes down, moves 80 pixels to the left and goes up, then moves 20 pixels to the left on a second swipe
- **Then** the first swipe shows page 1, emits `pageChange` 1 and suppresses the click that follows it
- **And** the 20-pixel swipe changes nothing

#### Scenario CNT-014.S8: Indicator keyboard

- **Given** a carousel with three pages on page 0, with focus on the first indicator
- **When** the user presses ArrowRight, then End, then Home, then ArrowLeft
- **Then** focus moves to the second, the third, the first and stays on the first indicator, and the page does not change
- **And** only the current page's indicator has `tabindex="0"`; the others have `tabindex="-1"`

#### Scenario CNT-014.S9: Focus at an edge

- **Given** a carousel with 6 items and `numVisible` 2 on page 1, with focus on the next button
- **When** the user activates next
- **Then** the last page is shown, the next button is removed and focus is on the previous button

#### Scenario CNT-014.S10: Diagonal pointer move

- **Given** a horizontal carousel with 6 items and `numVisible` 2 on page 0
- **When** the pointer goes down, moves 60 pixels to the left and 90 pixels down, and goes up
- **Then** the page does not change and the click that follows is not suppressed

#### Scenario CNT-014.S11: Vertical window

- **Given** the docs page's vertical carousel
- **When** the user activates next
- **Then** the slides that are not inert lie inside the viewport, and the inert ones outside it

### REQ CNT-015: Carousel autoplay, accessibility and responsiveness

`med-carousel` SHALL be a region with `aria-roledescription="carousel"` and an `aria-label` (default "Carousel"). Each item SHALL be a `group` with `aria-roledescription="slide"` and an `aria-label` from `slideLabel` (default `'{index} of {total}'`), and items outside the visible window SHALL be `inert` and `aria-hidden="true"`. It SHALL announce the current page through a live region whose text comes from `pageStatusLabel` (default `'Page {page} of {total}'`), with `aria-live="off"` while autoplay is running and `polite` otherwise. When `autoplayInterval` is set it SHALL advance automatically, wrap to the first page at the end, and render a pause/play toggle; focus moving into the carousel, other than onto the toggle, SHALL pause it until the toggle is pressed; without it no toggle SHALL render. With `responsiveOptions` it SHALL apply `numVisible`/`numScroll` of the narrowest tier whose breakpoint fits the viewport, update on resize, and fall back to its own inputs when the viewport is wider than all tiers. When rendered on the server, an autoplaying carousel SHALL render its first page and SHALL NOT start the autoplay timer. The `#item` template SHALL receive the item as `$implicit` and its position as `index`. `contentClass`, `indicatorsClass` and `indicatorClass` SHALL each be merged into the viewport, the indicator list and each indicator, and its buttons SHALL show the library's focus ring when focused from the keyboard.

#### Scenario CNT-015.S1: Autoplay pause

- **Given** an autoplaying carousel
- **When** the user clicks the pause toggle
- **Then** it stops advancing until the toggle is clicked again

#### Scenario CNT-015.S2: No autoplay control

- **Given** a carousel with `autoplayInterval` null
- **When** it renders
- **Then** no play/pause button exists

#### Scenario CNT-015.S3: Responsive tier

- **Given** `responsiveOptions` with a 768px tier of `numVisible` 1
- **When** the viewport is 700px wide
- **Then** one item is visible

#### Scenario CNT-015.S4: Autoplay on the server

- **Given** a carousel with `autoplayInterval` set, rendered on the server platform
- **When** change detection runs
- **Then** no interval timer is started
- **And** the first page is shown

#### Scenario CNT-015.S5: Slides

- **Given** a carousel with 6 items, `numVisible` 2 and `slideLabel` unset
- **When** it renders, then the user clicks next
- **Then** each item is a `group` with `aria-roledescription="slide"` and labels "1 of 6" to "6 of 6"
- **And** items 1 and 2 are not `inert` or `aria-hidden` and items 3 to 6 are, then items 3 and 4 are not and the others are

#### Scenario CNT-015.S6: Live region

- **Given** a carousel with 6 items and `numVisible` 2, without autoplay and with `pageStatusLabel` unset, and an autoplaying one with `pageStatusLabel` set to `'Slide group {page} / {total}'`
- **When** they render, then the autoplaying one is paused
- **Then** the first live region is `polite` and reads "Page 1 of 3"
- **And** the second is `off` and reads "Slide group 1 / 3", then `polite` once paused

#### Scenario CNT-015.S7: Item context

- **Given** an `#item` template that renders `let-item` and `let-i="index"`
- **When** a carousel with three items renders
- **Then** each item shows its value and its position 0, 1 and 2

#### Scenario CNT-015.S8: Region classes and focus rings

- **Given** a carousel with `contentClass="rounded-xl"`, `indicatorsClass="gap-3"` and `indicatorClass="size-3"`
- **When** it renders
- **Then** the viewport carries `rounded-xl`, the indicator list carries `gap-3` instead of its default gap, and each indicator carries `size-3` instead of its default size
- **And** the navigation buttons, indicators and pause toggle carry `focus-visible:ring-(length:--focus-ring-width)`

#### Scenario CNT-015.S9: Focus pauses autoplay

- **Given** an autoplaying carousel
- **When** focus moves to its next button, then the pause/play toggle is pressed
- **Then** autoplay stops and the toggle reads "Play" until it is pressed, after which it advances again
- **And** focusing the toggle alone does not pause it
