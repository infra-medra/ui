# Delta: Feedback and Status

**Capability:** `feedback-and-status`

## ADDED Requirements

### REQ FBK-017: InlineMessage docs page

The InlineMessage docs page SHALL list, in its "On this page" index, the sections Basic, Severity, Icon, Sizes, Form and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table. Every icon its demos show SHALL be registered.

#### Scenario FBK-017.S1: Every section works

- **Given** the InlineMessage docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Severity shows all six severities, Icon shows a custom icon and an icon template, Sizes shows three text sizes, Form shows a long error that wraps under its field, Accessibility shows polite status regions, and no demo shows the missing-icon placeholder

## MODIFIED Requirements

### REQ FBK-003: Inline message

`med-inline-message` SHALL render inline (not block) with projected text, the same six severities as `med-message`, and `role="status"` with `aria-live="polite"`. It SHALL NOT render a close button. The `icon` input SHALL override the severity icon, an `ng-template` named `#icon` SHALL replace the icon element entirely, and `size` (`sm`, `default`, `lg`) SHALL set the text and icon size. The text SHALL wrap rather than be truncated.

#### Scenario FBK-003.S1: Live region

- **Given** an inline message of any severity
- **When** it renders
- **Then** it is a polite status region and is inline

#### Scenario FBK-003.S2: No close

- **Given** an inline message
- **When** it renders
- **Then** it has no close button

#### Scenario FBK-003.S3: New severities

- **Given** inline messages with `severity="secondary"` and `severity="contrast"`
- **When** they render
- **Then** each shows its severity icon and its own text color

#### Scenario FBK-003.S4: Icon override

- **Given** an inline message with `severity="danger"` and `icon="pencil"`
- **When** it renders
- **Then** it shows the `pencil` icon instead of the danger icon
- **And** it keeps the danger text color

#### Scenario FBK-003.S5: Icon template

- **Given** an inline message with an `ng-template #icon` holding custom content
- **When** it renders
- **Then** the custom content replaces the icon element

#### Scenario FBK-003.S6: Sizes

- **Given** inline messages with `size` unset, `size="sm"` and `size="lg"`
- **When** they render
- **Then** the default one uses `text-sm` with a `size-4` icon, `sm` uses `text-xs` with a `size-3.5` icon, and `lg` uses `text-base` with a `size-5` icon

#### Scenario FBK-003.S7: Wrapping text

- **Given** an inline message
- **When** it renders
- **Then** its text element is not truncated to one line
