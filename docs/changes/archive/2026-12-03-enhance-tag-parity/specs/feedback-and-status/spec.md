# Delta: Feedback and Status

**Capability:** `feedback-and-status`

## ADDED Requirements

### REQ FBK-023: Tag docs page

The Tag docs page SHALL list, in its "On this page" index, the sections Basic, Severity, Pill, Icon, Template and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table. Every icon its demos show SHALL be registered.

#### Scenario FBK-023.S1: Every section works

- **Given** the Tag docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows value and projected tags, Severity shows all six severities (`primary`, `secondary`, `success`, `info`, `warn`, `danger`), Pill shows rounded-full pill tags, Icon shows tags with leading `icon` names, Template shows custom projected content inside `med-tag`, Accessibility shows status tags with visible text labels and decorative icons, and no demo shows the missing-icon placeholder
