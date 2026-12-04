# Delta: Feedback and Status

**Capability:** `feedback-and-status`

## ADDED Requirements

### REQ FBK-022: Badge docs page

The Badge docs page SHALL list, in its "On this page" index, the sections Basic, Severity, Size, Overlay, Button, Dot and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table. Every icon its demos show SHALL be registered.

#### Scenario FBK-022.S1: Every section works

- **Given** the Badge docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows count/value badges, Severity shows all six severities, Size shows `sm`, `default`, `lg` and `xl` badges, Overlay shows badges overlaid on icons via `med-overlay-badge`, Button shows buttons with `medButton` badges, Dot shows dot indicators with `badgeDisabled` hiding, Accessibility shows a labeled dot badge (`ariaLabel` screen-reader text) alongside a decorative dot, and no demo shows the missing-icon placeholder
