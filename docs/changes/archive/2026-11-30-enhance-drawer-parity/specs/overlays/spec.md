# Delta: Overlays

**Capability:** `overlays`

## ADDED Requirements

### REQ OVL-023: Drawer close icon and headless close

The drawer SHALL render a projected `#closeIcon` template inside its header close button instead of the default icon, keeping the button's `closeLabel` as its accessible name. A `#headless` template SHALL receive a context whose `$implicit` and `close` are the same function; calling it SHALL close the drawer as the close button does, setting `visible` to false after the exit transition.

#### Scenario OVL-023.S1: Custom close icon

- **Given** an open drawer with a `header` and a `#closeIcon` template that prints "Dismiss"
- **When** it renders
- **Then** the close button shows "Dismiss" and no default icon
- **And** the close button is still labelled "Close"

#### Scenario OVL-023.S2: Headless close

- **Given** an open drawer bound with `[(visible)]` and a `#headless` template whose button calls the context's `close`
- **When** the user presses that button
- **Then** `visible` becomes false after the exit transition

### REQ OVL-024: Drawer mask class

A modal drawer SHALL apply `maskClass` to its backdrop in addition to the default backdrop classes. Without `maskClass` the backdrop SHALL keep only the default classes.

#### Scenario OVL-024.S1: Custom mask class

- **Given** a modal drawer with `maskClass` "bg-black/80"
- **When** it opens
- **Then** the backdrop has the class "bg-black/80" and the default backdrop blur class

### REQ OVL-025: Drawer accessible name

The drawer panel SHALL carry `aria-label` equal to `ariaLabel` when it is set and no `aria-label` otherwise; a `header` SHALL keep linking the panel via `aria-labelledby` as in OVL-014.

#### Scenario OVL-025.S1: Label without header

- **Given** a drawer with `ariaLabel` "Filters" and no `header`
- **When** it is open
- **Then** the panel has `aria-label="Filters"` and no `aria-labelledby`

### REQ OVL-026: Drawer docs page

The Drawer docs page SHALL list, in its "On this page" index, the sections Basic, Position, Full Screen, Responsive, Non-modal, Template, Headless, Behavior and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario OVL-026.S1: Every section works

- **Given** the Drawer docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** the Position demo opens a drawer at each edge, Full Screen covers the viewport, Responsive's drawer is narrower than the viewport on a wide screen, Non-modal shows no backdrop, Template shows the custom header, footer and close icon, Headless closes from its own button, and Behavior's non-dismissible drawer stays open on a backdrop click

## MODIFIED Requirements

### REQ OVL-013: Drawer

`med-drawer` SHALL be closed and render no content until `visible` (two-way) is true, and SHALL slide in from the `position` edge (`left` default; `right`, `top`, `bottom`), or fade over the viewport when `fullScreen`. On close it SHALL stay in the DOM through the exit transition and then be removed, including when its host is destroyed while open. It SHALL be modal with a backdrop by default (backdrop click closes it) and have no backdrop when `modal` is false (outside click closes it). When `dismissible` is false, neither a backdrop click nor an outside click SHALL close it. It SHALL close on Escape unless `closeOnEscape` is false and SHALL block body scroll only when `blockScroll` is set, restoring the prior overflow value on close. It SHALL emit `shown` and `hidden`.

#### Scenario OVL-013.S1: Close button syncs visibility

- **Given** an open drawer bound with `[(visible)]`
- **When** the user presses its close button
- **Then** `visible` becomes false after the exit transition

#### Scenario OVL-013.S2: Non-modal drawer

- **Given** a drawer with `modal` false
- **When** it opens
- **Then** no backdrop is shown

#### Scenario OVL-013.S3: Scroll blocking

- **Given** a drawer with `blockScroll` set and body overflow previously customized
- **When** the drawer opens and then closes
- **Then** body scrolling is blocked while open and the previous overflow value is restored

#### Scenario OVL-013.S4: Not dismissible

- **Given** an open modal drawer with `dismissible` false
- **When** the user clicks the backdrop
- **Then** the drawer stays open
- **But** pressing Escape closes it
