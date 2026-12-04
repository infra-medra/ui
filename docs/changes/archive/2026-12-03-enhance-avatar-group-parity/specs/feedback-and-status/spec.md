# Delta: Feedback and Status

**Capability:** `feedback-and-status`

## ADDED Requirements

### REQ FBK-024: AvatarGroup docs page

The AvatarGroup docs page SHALL list, in its "On this page" index, the sections Basic, Size, Overflow, Ring and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table. All demo images SHALL load locally without external network dependencies.

#### Scenario FBK-024.S1: Every section works

- **Given** the AvatarGroup docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows stacked `med-avatar` children inside `med-avatar-group`, Size shows `sm` and `lg` avatar groups including `shape="square"`, Overflow shows a `+N` overflow `med-avatar` tile, Ring compares overlap-only vs ring-separated avatars, Accessibility shows a `role="group"` container with `aria-label` and descriptive `aria-label` on the overflow tile, and no image fails to load or shows a missing-icon placeholder
