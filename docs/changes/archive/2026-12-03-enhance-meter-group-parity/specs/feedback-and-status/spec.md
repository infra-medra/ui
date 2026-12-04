# Delta: Feedback and Status

**Capability:** `feedback-and-status`

## ADDED Requirements

### REQ FBK-027: MeterGroup docs page

The MeterGroup docs page SHALL list, in its "On this page" index, the sections Basic, Multiple, Icon, Label, Min and Max, Vertical, Size, Template and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table. Every icon its demos show SHALL be registered.

#### Scenario FBK-027.S1: Every section works

- **Given** the MeterGroup docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows a single-item horizontal meter with legend and unit, Multiple shows multiple severity segments with proportional widths and default palette rotation, Icon shows legend items with `mini` icons, Label shows `labelPosition="start"` / `labelPosition="end"` legend ordering and `showLegend="false"` screen-reader-only legend, Min and Max shows custom `min`/`max` range scaling, Vertical shows `orientation="vertical"` with `verticalHeight` stacking, Size shows `sm`/`default`/`lg` track thicknesses, Template shows `#start`, `#end`, `#label`, `#meter`, and `#icon` templates, Accessibility shows `aria-hidden="true"` on the decorative track while preserving the accessible legend list, and no demo shows the missing-icon placeholder
