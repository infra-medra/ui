# Delta: Content Containers

**Capability:** `content-containers`

## MODIFIED Requirements

### REQ CNT-015: Carousel autoplay, accessibility and responsiveness

`med-carousel` SHALL be a region with `aria-roledescription="carousel"` and an `aria-label` (default "Carousel"), and SHALL announce the current page through a polite live region. When `autoplayInterval` is set it SHALL advance automatically, wrap to the first page at the end, and render a pause/play toggle; without it no toggle SHALL render. With `responsiveOptions` it SHALL apply `numVisible`/`numScroll` of the narrowest tier whose breakpoint fits the viewport, update on resize, and fall back to its own inputs when the viewport is wider than all tiers. When rendered on the server, an autoplaying carousel SHALL render its first page and SHALL NOT start the autoplay timer.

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

### REQ CNT-016: Galleria main image and navigation

`med-galleria` SHALL show the item at the two-way `activeIndex` as the main image and previous/next buttons that hide when there is only one item (or `showItemNavigators` is false). Without `circular` the buttons SHALL hide at the ends; with `circular` they SHALL wrap. With `showIndicators` it SHALL render one dot per item, with `aria-current` on the active one, that navigates on click. With `autoPlay` it SHALL advance every `transitionInterval` ms, loop at the end regardless of `circular`, and offer a pause/play toggle. When rendered on the server, a galleria with `autoPlay` SHALL render the item at `activeIndex` and SHALL NOT start the autoplay timer.

#### Scenario CNT-016.S1: End of list

- **Given** a non-circular galleria on its last item
- **When** it renders
- **Then** the next button is hidden

#### Scenario CNT-016.S2: Wrap

- **Given** a circular galleria on its last item
- **When** the user clicks next
- **Then** the first item is active

#### Scenario CNT-016.S3: Autoplay toggle

- **Given** a galleria with `autoPlay`
- **When** the user clicks the pause button
- **Then** auto-advance stops

#### Scenario CNT-016.S4: Autoplay on the server

- **Given** a galleria with `autoPlay` and several items, rendered on the server platform
- **When** change detection runs
- **Then** no interval timer is started
- **And** the item at `activeIndex` is shown
