# Delta: Data Display

**Capability:** `data-display`

## ADDED Requirements

### REQ DAT-094: Scroll panel docs page

The ScrollPanel docs page SHALL list, in its "On this page" index, the sections Basic, Horizontal, Custom, Scroll to, Keyboard step and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario DAT-094.S1: Every section works

- **Given** the ScrollPanel docs page
- **When** a visitor uses each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows a named region whose content overflows vertically; Horizontal scrolls sideways with the arrow keys; Custom shows a scrollbar whose color differs from the Basic one; Scroll to moves the panel to its bottom and back to its top from outside buttons; Keyboard step scrolls by its `step` on ArrowDown; Accessibility shows a focusable region named by a visible heading

## MODIFIED Requirements

### REQ DAT-023: Scroll panel

`med-scroll-panel` SHALL be a keyboard-focusable scrollable viewport (the host itself, a `region`) projecting its content, named by `ariaLabel`, or by the element `ariaLabelledBy` references, in which case it SHALL have no `aria-label`; with neither it SHALL have no `aria-label` and no `aria-labelledby`. A consumer `class` SHALL be merged onto the host. `scrollTop(value)` SHALL scroll to the offset, clamping to the range between 0 and the maximum scrollable offset, and `refresh()` SHALL re-clamp the offset when content shrinks. When `step` is set, ArrowDown, ArrowUp, ArrowRight and ArrowLeft on the panel SHALL scroll it by `step` pixels on their axis and prevent the browser's own scrolling; when `step` is unset the keys SHALL keep their native behavior. The scrollbar's thumb color and thickness SHALL come from the `--med-scrollbar-thumb` and `--med-scrollbar-size` custom properties, which the host sets to its default values.

#### Scenario DAT-023.S1: Overshoot clamp

- **Given** a scroll panel with content taller than the viewport
- **When** `scrollTop` is called with a value beyond the maximum
- **Then** the offset is set to the maximum scrollable offset

#### Scenario DAT-023.S2: Accessible name

- **Given** a scroll panel with `ariaLabel` set to "Changelog" and `ariaLabelledBy` unset
- **When** it renders, then `ariaLabelledBy` is set to `notes-title`
- **Then** the region has `aria-label="Changelog"` and no `aria-labelledby`
- **And** then it has `aria-labelledby="notes-title"` and no `aria-label`

#### Scenario DAT-023.S3: Keyboard step

- **Given** a scroll panel with content larger than the viewport on both axes and `step` set to 40
- **When** the user presses ArrowDown twice, ArrowUp once and ArrowRight once
- **Then** each key event is default-prevented, the vertical offset is 40 and the horizontal offset is 40

#### Scenario DAT-023.S4: Native keys without step

- **Given** a scroll panel with `step` unset
- **When** the user presses ArrowDown
- **Then** the key event is not default-prevented and the panel does not change its offset itself

#### Scenario DAT-023.S5: Scrollbar custom properties

- **Given** a scroll panel
- **When** it renders
- **Then** its classes set `--med-scrollbar-thumb` and `--med-scrollbar-size` to defaults, with a dark-mode default for the thumb, and its scrollbar color and WebKit thumb and size read those properties
