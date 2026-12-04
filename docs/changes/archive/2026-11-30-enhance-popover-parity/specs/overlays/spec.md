# Delta: Overlays

**Capability:** `overlays`

## ADDED Requirements

### REQ OVL-027: Popover content template

When a `#content` template is projected, `med-popover` SHALL render it in the pane instead of its directly projected content, with a context whose `$implicit` and `close` are the same function; calling it SHALL close the popover as `hide()` does.

#### Scenario OVL-027.S1: Close from the content template

- **Given** a popover with directly projected text and a `#content` template whose "Done" button calls the context's `close`
- **When** the popover opens and the user presses "Done"
- **Then** the pane showed the template and not the projected text
- **And** the popover closes and emits `hidden`

### REQ OVL-028: Popover docs page

The Popover docs page SHALL list, in its "On this page" index, the sections Basic, Controlled, Template, Position, Dismissable, Focus and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario OVL-028.S1: Every section works

- **Given** the Popover docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic moves focus into its form, Controlled anchors the popover to its target rather than its button, Template closes from its own button, Position opens beside its trigger, Dismissable stays open on an outside click and closes on Escape, Focus keeps focus on its trigger, and Accessibility's trigger reports `aria-expanded`

## MODIFIED Requirements

### REQ OVL-015: Popover

`med-popover` SHALL be closed initially and open via `toggle()` or `show(event, target)` (with an explicit target override), close via `close()`, and report `isOpen`. It SHALL be non-modal with no backdrop. On open it SHALL move focus to the first focusable element inside the pane, or to the pane itself when there is none, unless `focusOnShow` is false, in which case focus SHALL stay where it was. It SHALL expose `role="dialog"` with `aria-label` and `aria-labelledby` only when provided, keep projected content interactive, close on Escape, and close when its host is destroyed. An outside click SHALL close it unless `dismissable` is false, while Escape SHALL still close it. It SHALL emit `shown` and `hidden` and merge a consumer `class` onto the pane.

#### Scenario OVL-015.S1: Toggle

- **Given** a closed popover
- **When** `toggle()` is called twice
- **Then** it opens on the first call and closes on the second

#### Scenario OVL-015.S2: Non-dismissable

- **Given** an open popover with `dismissable` false
- **When** the user clicks outside it
- **Then** it stays open
- **But** pressing Escape closes it

#### Scenario OVL-015.S3: Focus on show

- **Given** a popover whose content is a paragraph followed by a "Do a thing" button, with `focusOnShow` unset
- **When** it opens from its trigger
- **Then** the "Do a thing" button has focus

#### Scenario OVL-015.S4: Pane focus without focusable content

- **Given** a popover whose content is only text
- **When** it opens from its trigger
- **Then** the pane has focus

#### Scenario OVL-015.S5: Focus stays on the trigger

- **Given** a popover with a focusable button and `focusOnShow` false
- **When** it opens from its focused trigger
- **Then** the trigger keeps focus
