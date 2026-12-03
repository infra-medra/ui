# Delta: Content Containers

**Capability:** `content-containers`

## ADDED Requirements

### REQ CNT-111: Image compare docs page

The Image compare docs page SHALL list, in its "On this page" index, the sections Basic, Templates, Responsive, Controlled, Disabled and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario CNT-111.S1: Every section works

- **Given** the Image compare docs page
- **When** a visitor uses each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic moves its divider when dragged with the mouse, focuses its handle, which shows a visible focus ring, and then moves with the arrow keys; Templates shows its "Before" and "After" labels over the images; Responsive is narrower on a 600px-wide viewport than on a wide one; Controlled sets its position from outside buttons and shows the current position; Disabled ignores a drag and its handle is not in the tab order; Accessibility describes its handle with both images' alts

## MODIFIED Requirements

### REQ CNT-021: Image compare

`med-image-compare` SHALL overlay `beforeSrc` and `afterSrc`, or the `#before` and `#after` templates (also accepted as `#left` and `#right`) instead of them, clipping the top one at the two-way `position` (default 50, clamped to 0-100). Clicking the container SHALL jump the divider there, focus the handle and keep updating while dragging until pointer release; the container SHALL leave vertical touch scrolling to the page. A touch SHALL move the divider and focus the handle only once it moves more horizontally than vertically, or lifts without moving, so a vertical swipe leaves the position and focus unchanged; the mouse events a browser emulates after a tap SHALL NOT move focus off the handle. The handle SHALL be `role="slider"` with `aria-valuemin` 0, `aria-valuemax` 100, `aria-valuenow`, `aria-label` (default "Comparison position") or `aria-labelledby` from `ariaLabelledby`, `aria-valuetext` from `valueText` with `{value}` replaced when set, and `aria-describedby` pointing to text naming the before and after alts, introduced by `beforeLabel` (default "Before") and `afterLabel` (default "After"), when at least one alt is set; it SHALL take `tabindex` (default 0) and `handleClass`, and show the library's focus ring. ArrowLeft/ArrowRight SHALL change position by `step`, PageDown/PageUp by 10 steps, and Home/End SHALL jump to 0/100. When `disabled` it SHALL ignore pointer and keyboard input and the handle SHALL NOT be tabbable. Images SHALL be `aria-hidden` and non-draggable, and each failing image SHALL be replaced by a placeholder independently.

#### Scenario CNT-021.S1: Default position

- **Given** an image compare with no `position`
- **When** it renders
- **Then** the handle reports `aria-valuenow` 50

#### Scenario CNT-021.S2: Keyboard

- **Given** a focused handle
- **When** the user presses End
- **Then** position becomes 100

#### Scenario CNT-021.S3: Clamped drag

- **Given** a drag in progress
- **When** the pointer moves beyond the container edge
- **Then** position stays within 0 to 100

#### Scenario CNT-021.S4: Disabled

- **Given** a disabled compare
- **When** the user clicks or presses keys
- **Then** the position does not change

#### Scenario CNT-021.S5: Focus ring and touch scrolling

- **Given** an image compare
- **When** it renders
- **Then** the handle carries `focus-visible:ring-(length:--focus-ring-width)` and no `ring-offset` class
- **And** the host carries `touch-pan-y` and not `touch-none`

#### Scenario CNT-021.S6: Pointer focuses the handle

- **Given** an image compare, and a disabled one
- **When** the pointer goes down on each container
- **Then** the first one's handle is focused
- **And** the disabled one's handle is not

#### Scenario CNT-021.S7: Description from the alts

- **Given** an image compare with `beforeAlt="Empty room"` and `afterAlt="Furnished room"`, and one with no alts
- **When** they render
- **Then** the first handle's `aria-describedby` points to an element reading "Before: Empty room. After: Furnished room."
- **And** the second handle has no `aria-describedby`

#### Scenario CNT-021.S8: Templates

- **Given** an image compare with `#before` and `#after` templates and no sources, and one with `#left` and `#right` templates
- **When** they render
- **Then** each shows its two templates' content, the before (or left) one inside the clipped layer, and no `<img>` of its own

#### Scenario CNT-021.S9: Handle inputs

- **Given** an image compare with `ariaLabelledby="caption"`, `tabindex` 3, `handleClass="size-10"` and `valueText="{value}% before"`, and one with none of them
- **When** they render, then the first is disabled
- **Then** the first handle has `aria-labelledby="caption"`, `tabindex` 3, the `size-10` class instead of `size-8`, and `aria-valuetext` "50% before", and `tabindex` -1 once disabled
- **And** the second handle has `tabindex` 0, no `aria-labelledby` and no `aria-valuetext`
- **And** neither host element carries a `tabindex` attribute

#### Scenario CNT-021.S10: Page keys

- **Given** a focused handle at position 50 with `step` 1
- **When** the user presses PageUp, then PageDown twice, then PageUp six times
- **Then** the position becomes 60, then 40, then 100

#### Scenario CNT-021.S11: Touch waits for a horizontal move

- **Given** an image compare at position 50
- **When** a touch goes down and moves vertically, then another goes down and moves horizontally, then a third goes down and lifts without moving
- **Then** the vertical touch leaves the position at 50 and the handle unfocused
- **And** the horizontal touch moves the position to where it is and focuses the handle
- **And** the touch that lifts without moving jumps the position to where it lifted and leaves the handle focused, in a real browser too
