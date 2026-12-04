# Delta: Feedback and Status

**Capability:** `feedback-and-status`

## ADDED Requirements

### REQ FBK-025: OverlayBadge docs page

The OverlayBadge docs page SHALL list, in its "On this page" index, the sections Basic, Severity, Size, Position, Dot, Hidden and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table. Every icon its demos show SHALL be registered.

#### Scenario FBK-025.S1: Every section works

- **Given** the OverlayBadge docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic overlays a badge on an icon, Severity shows all six severities (`primary`, `secondary`, `success`, `info`, `warn`, `danger`), Size shows `sm`, `default`, `lg`, and `xl` sizes, Position shows all four corners (`top-right`, `top-left`, `bottom-right`, `bottom-left`), Dot shows dot-mode overlays, Hidden toggles or demonstrates `[hidden]` suppressing the badge while keeping wrapped content visible, Accessibility exposes `badgeAriaLabel` as screen-reader text while hiding the raw digit with `aria-hidden="true"`, and no demo shows the missing-icon placeholder
