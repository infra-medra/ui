# Delta: Feedback and Status

**Capability:** `feedback-and-status`

## ADDED Requirements

### REQ FBK-026: Chip docs page

The Chip docs page SHALL list, in its "On this page" index, the sections Basic, Icon, Image, Template and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table. Every icon its demos show SHALL be registered, and all valid demo images SHALL load locally without external network dependencies.

#### Scenario FBK-026.S1: Every section works

- **Given** the Chip docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows `label` and projected chips, Icon shows chips with leading `mini` icons and interactive removal, Image shows local `image`/`imageAlt` chips plus broken-image fallback to `icon`, Template shows custom `#removeicon` template and custom projected content, Accessibility shows `removable` chips with descriptive `removeLabel` accessible names on their remove buttons, and no demo shows the missing-icon placeholder
