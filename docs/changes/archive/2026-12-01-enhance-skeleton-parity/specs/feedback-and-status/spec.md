# Delta: Feedback and Status

**Capability:** `feedback-and-status`

## ADDED Requirements

### REQ FBK-020: Skeleton docs page

The Skeleton docs page SHALL list, in its "On this page" index, the sections Basic, Shapes, Color, Card, List, DataTable, Grid and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario FBK-020.S1: Every section works

- **Given** the Skeleton docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows a shimmering placeholder, Shapes shows a circle and rectangles, Color shows a placeholder in a custom color, Card shows a card-shaped layout, List shows several rows, DataTable shows a table of placeholder cells, Grid shows a grid of tiles, Accessibility shows a busy container with hidden loading text whose skeletons are hidden from assistive technology, and under reduced motion no shimmer is shown

## MODIFIED Requirements

### REQ FBK-015: Skeleton

`med-skeleton` SHALL render a decorative placeholder that is always `aria-hidden`, defaulting to a 100% wide, 1rem tall rectangle with the `wave` animation. `shape="circle"` SHALL make it fully rounded, `animation="none"` SHALL remove the shimmer, `width`/`height` SHALL apply as inline styles, `size` SHALL override both, and `borderRadius` SHALL override the shape radius. Under `prefers-reduced-motion`, the `wave` shimmer SHALL be hidden while the placeholder color stays.

#### Scenario FBK-015.S1: Defaults

- **Given** a skeleton with no inputs
- **When** it renders
- **Then** it is a 100% by 1rem rectangle with shimmer and `aria-hidden="true"`

#### Scenario FBK-015.S2: Size override

- **Given** a skeleton with `size="3rem"` and `height="1rem"`
- **When** it renders
- **Then** both width and height are 3rem

#### Scenario FBK-015.S3: Reduced motion

- **Given** a skeleton with the default `wave` animation
- **When** it renders under `prefers-reduced-motion`
- **Then** its shimmer is hidden
- **And** it keeps its placeholder background color
