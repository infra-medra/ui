# Delta: Overlays

**Capability:** `overlays`

## ADDED Requirements

### REQ OVL-031: Tooltip docs page

The Tooltip docs page SHALL list, in its "On this page" index, the sections Basic, Template, Custom, Triggers, Timing, Auto Hide, Ellipsis and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario OVL-031.S1: Every section works

- **Given** the Tooltip docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows a tooltip on each side of its buttons, Template shows rich template content, Custom shows a wider panel moved by its offset, Triggers shows a focus-only tooltip on keyboard focus and none for the disabled one, Timing shows a delayed tooltip and one that hides itself, Auto Hide keeps its tooltip open while the pointer is over it, Ellipsis shows a tooltip only for truncated text, and Accessibility describes its trigger by both its own hint and the tooltip, then restores the hint after Escape

## MODIFIED Requirements

### REQ OVL-016: Tooltip display triggers

The `medTooltip` directive SHALL show a tooltip on hover and on keyboard focus by default, hiding on mouse leave and blur; `tooltipEvent` of `hover` or `focus` SHALL restrict the trigger. It SHALL honor `showDelay` and `hideDelay` (default 150 ms), cancelling a pending show when the pointer leaves first. With `autoHide` false, moving the pointer from the host onto the tooltip within `hideDelay` SHALL keep it open, and leaving the tooltip SHALL hide it after `hideDelay`; with `autoHide` true (default) leaving the host SHALL hide it. It SHALL NOT show when `tooltipDisabled` is true or content is empty, and an open tooltip SHALL close when either becomes so. It SHALL close and leave no overlay when the host is destroyed.

#### Scenario OVL-016.S1: Focus access

- **Given** an element with a tooltip
- **When** it receives keyboard focus and later loses it
- **Then** the tooltip appears and then disappears

#### Scenario OVL-016.S2: Disabled

- **Given** a tooltip with `tooltipDisabled` true
- **When** the user hovers the host
- **Then** no tooltip appears

#### Scenario OVL-016.S3: Hoverable tooltip

- **Given** a tooltip with `autoHide` false and the default `hideDelay`
- **When** the pointer leaves the host and enters the tooltip before `hideDelay` elapses
- **Then** the tooltip stays open
- **And** after the pointer leaves the tooltip it hides once `hideDelay` elapses

#### Scenario OVL-016.S4: Auto hide by default

- **Given** a tooltip with `autoHide` unset
- **When** the pointer leaves the host and enters the tooltip
- **Then** the tooltip hides once `hideDelay` elapses

#### Scenario OVL-016.S5: Disabled while open

- **Given** an open tooltip
- **When** `tooltipDisabled` becomes true
- **Then** the tooltip closes

### REQ OVL-017: Tooltip content, accessibility and auto-hide

The tooltip SHALL render string content as plain text (never HTML) and MAY render a template; an open tooltip SHALL show new content when its content changes. It SHALL add its id to the host's `aria-describedby` only while open, keeping any ids the host already had and restoring the original value on close. `tooltipClass` SHALL be merged onto the panel. `tooltipOffsetX` and `tooltipOffsetY` SHALL shift the panel by that many pixels from its position. Escape SHALL close an open tooltip unless `hideOnEscape` is false. With `showOnEllipsis`, it SHALL show only when the host text is truncated. When `life` is set it SHALL auto-hide after that many milliseconds even while hovered; unset, it SHALL never auto-hide.

#### Scenario OVL-017.S1: Plain text only

- **Given** tooltip content containing HTML markup
- **When** it is shown
- **Then** the markup appears as literal text

#### Scenario OVL-017.S2: Ellipsis only

- **Given** `showOnEllipsis` and a host whose text is not truncated
- **When** the user hovers it
- **Then** no tooltip appears

#### Scenario OVL-017.S3: Existing description kept

- **Given** a host with `aria-describedby="hint"`
- **When** its tooltip opens and then closes
- **Then** while open the host's `aria-describedby` is "hint" followed by the tooltip id
- **And** after closing it is "hint" again

#### Scenario OVL-017.S4: Panel class and offset

- **Given** a tooltip with `tooltipClass` "w-60" and `tooltipOffsetY` 12 at position `bottom`
- **When** it is shown
- **Then** the panel has the class "w-60"
- **And** its primary position's vertical offset is 20 pixels (the 8-pixel gap plus 12)

#### Scenario OVL-017.S5: Live content

- **Given** an open tooltip showing "Saving"
- **When** its content changes to "Saved"
- **Then** the open tooltip shows "Saved"
