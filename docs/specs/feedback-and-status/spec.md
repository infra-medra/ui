# Feedback and Status

**Capability:** `feedback-and-status`
**ID prefix:** `FBK`
**Paths:** `projects/medra/ui/src/lib/message/**`, `projects/medra/ui/src/lib/inline-message/**`, `projects/medra/ui/src/lib/badge/**`, `projects/medra/ui/src/lib/overlay-badge/**`, `projects/medra/ui/src/lib/tag/**`, `projects/medra/ui/src/lib/chip/**`, `projects/medra/ui/src/lib/avatar/**`, `projects/medra/ui/src/lib/progress-bar/**`, `projects/medra/ui/src/lib/progress-spinner/**`, `projects/medra/ui/src/lib/meter-group/**`, `projects/medra/ui/src/lib/skeleton/**`

## Purpose

Communicates state to users through messages, badges, tags, chips, avatars, progress indicators, meters and loading placeholders. These components display information and, where interactive (closing a message, removing a chip), emit an event instead of removing themselves.

## Requirements

### REQ FBK-001: Message severity and announcement

`med-message` SHALL render projected content with a `severity` of `info` (default), `success`, `warn`, `danger`, `secondary` or `contrast`, each with its own default icon. It SHALL expose `role="status"` and `aria-live="polite"`, except `danger`, which SHALL escalate to `role="alert"` and `aria-live="assertive"`. The `icon` input SHALL override the default icon, an `ng-template` named `#icon` SHALL replace the icon element entirely, and `size` (`sm`, `default`, `lg`) SHALL change its padding. `variant` SHALL select the `default` filled card, an `outlined` card with a colored border and text on a transparent background, or a `simple` message with colored text and no background, border or padding.

#### Scenario FBK-001.S1: Default severity

- **Given** a message with no severity
- **When** it renders
- **Then** it uses the info style and `role="status"`

#### Scenario FBK-001.S2: Danger escalation

- **Given** a message with `severity="danger"`
- **When** it renders
- **Then** the host has `role="alert"` and `aria-live="assertive"`

#### Scenario FBK-001.S3: Icon override

- **Given** a message with a custom `icon`
- **When** it renders
- **Then** the custom icon replaces the severity icon

#### Scenario FBK-001.S4: Secondary and contrast

- **Given** messages with `severity="secondary"` and `severity="contrast"`
- **When** they render
- **Then** each uses its own card style and default icon
- **And** both are polite status regions

#### Scenario FBK-001.S5: Outlined variant

- **Given** a message with `severity="success"` and `variant="outlined"`
- **When** it renders
- **Then** its card has a success border and text color and no background color

#### Scenario FBK-001.S6: Simple variant

- **Given** a message with `severity="danger"` and `variant="simple"`
- **When** it renders
- **Then** its card has danger text color with no background, no border and no padding
- **And** the host still has `role="alert"`

#### Scenario FBK-001.S7: Icon template

- **Given** a message with an `<ng-template #icon>` holding custom content
- **When** it renders
- **Then** the custom content appears in place of the severity icon
- **But** a plain element named `#icon` is ignored and the severity icon shows

### REQ FBK-002: Message closing

`med-message` SHALL render a close button (labeled by `closeLabel`, default "Close") only when `closable` is true, showing the icon named by `closeIcon` (default `x-mark`). Activating it, or the elapse of `life` milliseconds, SHALL emit `closed`. The component SHALL NOT remove itself, and SHALL NOT auto-close when `life` is unset; destroying it SHALL cancel a pending `life` timer. When rendered on the server, a message with `life` set SHALL render and SHALL NOT start the `life` timer.

#### Scenario FBK-002.S1: No close button by default

- **Given** a message without `closable`
- **When** it renders
- **Then** no close button exists

#### Scenario FBK-002.S2: Close click

- **Given** a closable message
- **When** the user clicks the close button
- **Then** `closed` emits and the message remains in the DOM

#### Scenario FBK-002.S3: Life timer

- **Given** a message with `life` 3000
- **When** 3000 ms elapse
- **Then** `closed` emits automatically

#### Scenario FBK-002.S4: Destroy before expiry

- **Given** a message with `life` set
- **When** it is destroyed before the time elapses
- **Then** `closed` never emits

#### Scenario FBK-002.S5: Life on the server

- **Given** a message with `life` 3000, rendered on the server platform
- **When** 3000 ms elapse
- **Then** `closed` never emits

#### Scenario FBK-002.S6: Close icon

- **Given** a closable message with `closeIcon="trash"`
- **When** it renders
- **Then** the close button shows the "trash" icon and is still named by `closeLabel`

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

### REQ FBK-004: Badge

`med-badge` SHALL render its projected content or the `value` input, styled by `severity` (default `primary`) and `size` (`sm`, `default`, `lg`, `xl`). With `dot` it SHALL render as a small dot without content padding, named for assistive technology by `ariaLabel` through screen-reader-only text only in dot mode and decorative when no label is set. With `badgeDisabled` it SHALL be hidden.

#### Scenario FBK-004.S1: Value

- **Given** a badge with `value="5"`
- **When** it renders
- **Then** "5" is shown

#### Scenario FBK-004.S2: Labeled dot

- **Given** a badge with `dot` and `ariaLabel="Unread"`
- **When** it renders
- **Then** a screen-reader-only "Unread" is present

#### Scenario FBK-004.S3: Label outside dot mode

- **Given** a non-dot badge with `ariaLabel`
- **When** it renders
- **Then** the projected content is shown and the label is ignored

#### Scenario FBK-004.S4: Disabled

- **Given** a badge with `badgeDisabled`
- **When** it renders
- **Then** the host carries the `hidden` attribute

### REQ FBK-005: Overlay badge

`med-overlay-badge` SHALL render its wrapped content with a badge placed at `position` (`top-right` default, `top-left`, `bottom-right`, `bottom-left`), with `severity` default `danger` and `size` default `sm`. The `value` SHALL be hidden from assistive technology, omitted in `dot` mode, and a screen-reader-only text SHALL appear only when `badgeAriaLabel` is set. With `hidden` it SHALL hide the badge while keeping the wrapped content.

#### Scenario FBK-005.S1: Value badge

- **Given** an overlay badge with `value="3"` around an icon
- **When** it renders
- **Then** the icon and a top-right badge "3" are shown, the badge text being `aria-hidden`

#### Scenario FBK-005.S2: Announcement

- **Given** an overlay badge with `badgeAriaLabel="3 notifications"`
- **When** it renders
- **Then** a screen-reader-only span with that text exists

#### Scenario FBK-005.S3: Hidden

- **Given** an overlay badge with `hidden` true
- **When** it renders
- **Then** the badge is not shown and the wrapped content is

### REQ FBK-006: Tag

`med-tag` SHALL render projected content or the `value` input, styled by `severity` (default `primary`), with square corners unless `pill` is true. It SHALL render a leading icon only when `icon` is set.

#### Scenario FBK-006.S1: Pill

- **Given** a tag with `pill`
- **When** it renders
- **Then** it is fully rounded

#### Scenario FBK-006.S2: Icon

- **Given** a tag with `icon` set
- **When** it renders
- **Then** a leading icon is shown, and none when unset

### REQ FBK-007: Chip content

`med-chip` SHALL render projected content or the `label` input with an optional leading `image` (with `imageAlt`) or `icon`, preferring the image when both are set. When the image fails to load it SHALL fall back to the icon, or to nothing if no icon is set, and SHALL recover when `image` changes.

#### Scenario FBK-007.S1: Image preferred

- **Given** a chip with both `image` and `icon`
- **When** it renders
- **Then** the image is shown and the icon is not

#### Scenario FBK-007.S2: Image failure

- **Given** a chip with `image` and `icon`
- **When** the image fails to load
- **Then** the icon is shown

### REQ FBK-008: Chip removal

`med-chip` SHALL render a native remove button (labeled by `removeLabel`, default "Remove", with a visible focus ring) only when `removable` is true. Clicking it, or pressing Backspace while it is focused, SHALL emit `removed` with the event; other keys SHALL NOT. A projected `#removeicon` template SHALL replace the default close icon.

#### Scenario FBK-008.S1: Click

- **Given** a removable chip
- **When** the user clicks the remove button
- **Then** `removed` emits

#### Scenario FBK-008.S2: Backspace

- **Given** a focused remove button
- **When** the user presses Backspace
- **Then** `removed` emits with the keyboard event

#### Scenario FBK-008.S3: Other keys

- **Given** a focused remove button
- **When** the user presses the Escape key
- **Then** `removed` does not emit

### REQ FBK-009: Avatar content

`med-avatar` SHALL show a custom `#content` template when provided, otherwise an image when `image` is set, otherwise initials derived from `label`, otherwise the icon named by `icon` (default `'user'`). When the image fails it SHALL emit `onImageError` and fall back to the initials or icon, recovering when `image` changes to a different URL. `size` (`sm`, `default`, `lg`, `xl`) and `shape` (`circle` default, `square`) SHALL style it, and `severity` background SHALL apply only to the fallback (or custom template without image), not to an image.

#### Scenario FBK-009.S1: Default

- **Given** an avatar without `image`, `label`, custom `icon`, or `#content` template
- **When** it renders
- **Then** the generic user icon is shown

#### Scenario FBK-009.S2: Image failure

- **Given** an avatar with `image` and `label`
- **When** the image fails to load
- **Then** `onImageError` emits and initials are shown

#### Scenario FBK-009.S3: Custom icon

- **Given** an avatar with `icon="star"` and no `image` or `label`
- **When** it renders
- **Then** the `star` icon is shown instead of `user`

#### Scenario FBK-009.S4: Custom template

- **Given** an avatar with a `#content` template
- **When** it renders
- **Then** the custom template content is rendered inside the avatar container

### REQ FBK-010: Avatar accessibility and group

`med-avatar` SHALL be `aria-hidden` when it has no image, label or alt, and SHALL expose the `label` as `aria-label` on its container when showing a fallback (but not while an image is showing, since the `<img>` uses `alt`). `med-avatar-group` SHALL render its projected avatars in a wrapper with negative overlap.

#### Scenario FBK-010.S1: Decorative avatar

- **Given** an avatar with no image, label or alt
- **When** it renders
- **Then** it is `aria-hidden`

#### Scenario FBK-010.S2: Labeled fallback

- **Given** an avatar with `label="Ana Lima"` and no image
- **When** it renders
- **Then** it is not hidden and its `aria-label` is "Ana Lima"

#### Scenario FBK-010.S3: Group

- **Given** three avatars inside `med-avatar-group`
- **When** it renders
- **Then** adjacent avatars overlap

### REQ FBK-011: Progress bar

`med-progress-bar` SHALL expose `role="progressbar"` with `aria-valuemin` 0, `aria-valuemax` 100 and an `aria-label` (default "Progress"), or, when `ariaLabelledBy` is set, `aria-labelledby` and no `aria-label`. In `determinate` mode (default) it SHALL set `aria-valuenow` to the value clamped to 0-100 and size the fill proportionally; in `indeterminate` mode it SHALL omit `aria-valuenow` and never show the numeric label. With `showValue` it SHALL show the value with `unit` (default "%"), or a projected `#content` template receiving the value, below the bar or, with `valuePosition="inside"`, inside the fill; `valueClass` SHALL be merged onto that label. `color` SHALL set the fill color in place of the severity color.

#### Scenario FBK-011.S1: Defaults

- **Given** a progress bar with no inputs
- **When** it renders
- **Then** `aria-valuenow` is 0 and `aria-label` is "Progress"

#### Scenario FBK-011.S2: Label

- **Given** a progress bar with `value` 40 and `showValue`
- **When** it renders
- **Then** "40%" is shown

#### Scenario FBK-011.S3: Indeterminate

- **Given** a progress bar in `indeterminate` mode with `showValue`
- **When** it renders
- **Then** there is no `aria-valuenow` and no numeric label

#### Scenario FBK-011.S4: Value inside

- **Given** a progress bar with `value` 40, `showValue` and `valuePosition="inside"`
- **When** it renders
- **Then** "40%" is shown inside the fill element
- **And** no label is shown below the bar

#### Scenario FBK-011.S5: Value class

- **Given** a progress bar with `showValue` and `valueClass="font-bold"`
- **When** it renders
- **Then** the value label has the `font-bold` class

#### Scenario FBK-011.S6: Custom color

- **Given** a progress bar with `color="#7c3aed"`
- **When** it renders
- **Then** the fill's background color is `#7c3aed`
- **And** the fill has no severity background class

#### Scenario FBK-011.S7: Labelled by

- **Given** a progress bar with `ariaLabelledBy="upload-title"`
- **When** it renders
- **Then** the progressbar has `aria-labelledby="upload-title"` and no `aria-label`

### REQ FBK-012: Progress spinner

`med-progress-spinner` SHALL render a spinner styled by `severity`, `size` and `strokeWidth` (default "5"), named by `aria-label` (default "Loading") or, when `ariaLabelledBy` is set, by `aria-labelledby` with no `aria-label`. With `value` unset (default) it SHALL spin and expose `role="status"`. With a `value`, it SHALL stop spinning, draw an arc covering `(value - min) / (max - min)` of the circle (value clamped to `min`-`max`, defaults 0 and 100), and expose `role="progressbar"` with `aria-valuenow`, `aria-valuemin` and `aria-valuemax`; `showValue` SHALL then show the value with `unit` (default "%") in the center. `animationDuration` SHALL set the spin duration, `fill` the circle's background, and under `prefers-reduced-motion` the spin SHALL be three times slower.

#### Scenario FBK-012.S1: Default label

- **Given** a progress spinner
- **When** it renders
- **Then** it has `role="status"` and `aria-label="Loading"`

#### Scenario FBK-012.S2: Stroke width

- **Given** a spinner with `strokeWidth="8"`
- **When** it renders
- **Then** its circles use stroke width 8

#### Scenario FBK-012.S3: Determinate

- **Given** a spinner with `value` 75
- **When** it renders
- **Then** it has `role="progressbar"` with `aria-valuenow` 75, `aria-valuemin` 0 and `aria-valuemax` 100
- **And** its arc covers 75% of the circle and it does not spin

#### Scenario FBK-012.S4: Range

- **Given** a spinner with `min` 0, `max` 200 and `value` 250
- **When** it renders
- **Then** `aria-valuenow` is 200, `aria-valuemax` is 200 and the arc covers the whole circle

#### Scenario FBK-012.S5: Show value

- **Given** a spinner with `value` 40 and `showValue`
- **When** it renders
- **Then** "40%" is shown in its center
- **And** a spinner with `showValue` but no `value` shows no number

#### Scenario FBK-012.S6: Custom look

- **Given** a spinner with `animationDuration="0.5s"` and `fill="#f1f5f9"`
- **When** it renders
- **Then** its spin lasts 0.5s per turn and its circle's background is `#f1f5f9`

#### Scenario FBK-012.S7: Labelled by

- **Given** a spinner with `ariaLabelledBy="loading-text"`
- **When** it renders
- **Then** it has `aria-labelledby="loading-text"` and no `aria-label`

#### Scenario FBK-012.S8: Reduced motion

- **Given** a spinning spinner
- **When** it renders
- **Then** under `prefers-reduced-motion` its spin duration is three times its normal duration

### REQ FBK-013: Meter group segments

`med-meter-group` SHALL render one segment per item in `value`, sized as `(value - min) / (max - min)` of the track (defaults `min` 0, `max` 100), clamped at 100% and showing every segment at 100% when `min` equals `max`. Items without a `severity` SHALL take a rotating default palette by position. `orientation="vertical"` SHALL size by height using `verticalHeight`. It SHALL render without error for an empty array.

#### Scenario FBK-013.S1: Proportional sizes

- **Given** items valued 30 and 20 with `max` 100
- **When** it renders
- **Then** the segments are 30% and 20% of the bar

#### Scenario FBK-013.S2: Overflow

- **Given** an item valued above `max`
- **When** it renders
- **Then** its segment is clamped to 100%

#### Scenario FBK-013.S3: Empty

- **Given** an empty `value`
- **When** it renders
- **Then** no segment and no legend render

### REQ FBK-014: Meter group legend and templates

`med-meter-group` SHALL hide its bar from assistive technology and carry the accessible information in a legend listing label, value and `unit` per item. `showLegend` false SHALL hide the legend visually but keep it screen-reader accessible. `labelPosition` SHALL place the legend `end` (default) or `start`. Projected `#start`, `#end`, `#meter`, `#icon` and `#label` templates SHALL replace the corresponding default parts.

#### Scenario FBK-014.S1: Hidden legend

- **Given** a meter group with `showLegend` false and items
- **When** it renders
- **Then** the legend is visually hidden but readable by assistive technology

#### Scenario FBK-014.S2: Legend first

- **Given** `labelPosition="start"`
- **When** it renders
- **Then** the legend precedes the bar

#### Scenario FBK-014.S3: Custom meter

- **Given** a projected `#meter` template
- **When** it renders
- **Then** it replaces the default colored segment

### REQ FBK-015: Skeleton

`med-skeleton` SHALL render a decorative placeholder that is always `aria-hidden`, defaulting to a 100% wide, 1rem tall rectangle with the `wave` animation. `shape="circle"` SHALL make it fully rounded, `animation="none"` SHALL remove the shimmer, `width`/`height` SHALL apply as inline styles, `size` SHALL override both, and `borderRadius` SHALL override the shape radius. Under `prefers-reduced-motion`, the `wave` shimmer SHALL be hidden while the placeholder color stays.

#### Scenario FBK-015.S1: Defaults

- **Given** a skeleton with no inputs
- **When** it renders
- **Then** it is a 100% by 1rem rectangle with shimmer and `aria-hidden="true"`

#### Scenario FBK-015.S2: Size override

- **Given** a skeleton with `size="3rem"` and `height="1rem"`
- **When** it renders
- **Then** both width and height are 3rem

#### Scenario FBK-015.S3: Reduced motion

- **Given** a skeleton with the default `wave` animation
- **When** it renders under `prefers-reduced-motion`
- **Then** its shimmer is hidden
- **And** it keeps its placeholder background color

### REQ FBK-016: Message docs page

The Message docs page SHALL list, in its "On this page" index, the sections Basic, Severity, Variant, Icon, Closable, Life, Sizes, Form and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario FBK-016.S1: Every section works

- **Given** the Message docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Severity shows all six severities, Variant shows outlined and simple messages, Icon shows a custom icon and an icon template, Closable removes its message when closed, Life hides its message after its time, Sizes shows three sizes, Form shows a simple error under an empty field, and Accessibility shows a polite status and an assertive alert

### REQ FBK-017: InlineMessage docs page

The InlineMessage docs page SHALL list, in its "On this page" index, the sections Basic, Severity, Icon, Sizes, Form and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table. Every icon its demos show SHALL be registered.

#### Scenario FBK-017.S1: Every section works

- **Given** the InlineMessage docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Severity shows all six severities, Icon shows a custom icon and an icon template, Sizes shows three text sizes, Form shows a long error that wraps under its field, Accessibility shows polite status regions, and no demo shows the missing-icon placeholder

### REQ FBK-018: ProgressBar docs page

The ProgressBar docs page SHALL list, in its "On this page" index, the sections Basic, Dynamic, Indeterminate, Steps, Template, Severity, Sizes, Color and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario FBK-018.S1: Every section works

- **Given** the ProgressBar docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows its value inside the fill, Dynamic reaches 100 and restarts, Indeterminate has no value, Steps advances one step per click, Template shows a custom label, Severity shows five colored bars, Sizes shows three heights, Color shows a fill in a custom color, and Accessibility shows a bar named by its visible heading

### REQ FBK-019: ProgressSpinner docs page

The ProgressSpinner docs page SHALL list, in its "On this page" index, the sections Basic, Severity, Sizes, Custom, Determinate, Dynamic and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario FBK-019.S1: Every section works

- **Given** the ProgressSpinner docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows a spinning status, Severity shows five colors, Sizes shows three sizes, Custom shows a thicker, faster spinner with a filled background, Determinate shows a still arc with its value in the center, Dynamic reaches 100 and restarts, and Accessibility shows a spinner named by its visible text

### REQ FBK-020: Skeleton docs page

The Skeleton docs page SHALL list, in its "On this page" index, the sections Basic, Shapes, Color, Card, List, DataTable, Grid and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario FBK-020.S1: Every section works

- **Given** the Skeleton docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows a shimmering placeholder, Shapes shows a circle and rectangles, Color shows a placeholder in a custom color, Card shows a card-shaped layout, List shows several rows, DataTable shows a table of placeholder cells, Grid shows a grid of tiles, Accessibility shows a busy container with hidden loading text whose skeletons are hidden from assistive technology, and under reduced motion no shimmer is shown

### REQ FBK-021: Avatar docs page

The Avatar docs page SHALL list, in its "On this page" index, the sections Basic, Icon, Image, Badge, Shape, Sizes, AvatarGroup, Template and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table. Every icon its demos show SHALL be registered.

#### Scenario FBK-021.S1: Every section works

- **Given** the Avatar docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows label initials, Icon shows custom icon avatars, Image shows photo avatars with broken-image fallback, Badge shows avatars wrapped with `med-overlay-badge`, Shape shows circle and square avatars, Sizes shows `sm`, `default`, `lg` and `xl` avatars, AvatarGroup shows overlapping avatars in `med-avatar-group`, Template shows custom projected content, Accessibility shows labeled vs decorative avatars, and no demo shows the missing-icon placeholder

### REQ FBK-022: Badge docs page

The Badge docs page SHALL list, in its "On this page" index, the sections Basic, Severity, Size, Overlay, Button, Dot and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table. Every icon its demos show SHALL be registered.

#### Scenario FBK-022.S1: Every section works

- **Given** the Badge docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows count/value badges, Severity shows all six severities, Size shows `sm`, `default`, `lg` and `xl` badges, Overlay shows badges overlaid on icons via `med-overlay-badge`, Button shows buttons with `medButton` badges, Dot shows dot indicators with `badgeDisabled` hiding, Accessibility shows a labeled dot badge (`ariaLabel` screen-reader text) alongside a decorative dot, and no demo shows the missing-icon placeholder

### REQ FBK-023: Tag docs page

The Tag docs page SHALL list, in its "On this page" index, the sections Basic, Severity, Pill, Icon, Template and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table. Every icon its demos show SHALL be registered.

#### Scenario FBK-023.S1: Every section works

- **Given** the Tag docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows value and projected tags, Severity shows all six severities (`primary`, `secondary`, `success`, `info`, `warn`, `danger`), Pill shows rounded-full pill tags, Icon shows tags with leading `icon` names, Template shows custom projected content inside `med-tag`, Accessibility shows status tags with visible text labels and decorative icons, and no demo shows the missing-icon placeholder

### REQ FBK-024: AvatarGroup docs page

The AvatarGroup docs page SHALL list, in its "On this page" index, the sections Basic, Size, Overflow, Ring and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table. All demo images SHALL load locally without external network dependencies.

#### Scenario FBK-024.S1: Every section works

- **Given** the AvatarGroup docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows stacked `med-avatar` children inside `med-avatar-group`, Size shows `sm` and `lg` avatar groups including `shape="square"`, Overflow shows a `+N` overflow `med-avatar` tile, Ring compares overlap-only vs ring-separated avatars, Accessibility shows a `role="group"` container with `aria-label` and descriptive `aria-label` on the overflow tile, and no image fails to load or shows a missing-icon placeholder

### REQ FBK-025: OverlayBadge docs page

The OverlayBadge docs page SHALL list, in its "On this page" index, the sections Basic, Severity, Size, Position, Dot, Hidden and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table. Every icon its demos show SHALL be registered.

#### Scenario FBK-025.S1: Every section works

- **Given** the OverlayBadge docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic overlays a badge on an icon, Severity shows all six severities (`primary`, `secondary`, `success`, `info`, `warn`, `danger`), Size shows `sm`, `default`, `lg`, and `xl` sizes, Position shows all four corners (`top-right`, `top-left`, `bottom-right`, `bottom-left`), Dot shows dot-mode overlays, Hidden toggles or demonstrates `[hidden]` suppressing the badge while keeping wrapped content visible, Accessibility exposes `badgeAriaLabel` as screen-reader text while hiding the raw digit with `aria-hidden="true"`, and no demo shows the missing-icon placeholder

### REQ FBK-026: Chip docs page

The Chip docs page SHALL list, in its "On this page" index, the sections Basic, Icon, Image, Template and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table. Every icon its demos show SHALL be registered, and all valid demo images SHALL load locally without external network dependencies.

#### Scenario FBK-026.S1: Every section works

- **Given** the Chip docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows `label` and projected chips, Icon shows chips with leading `mini` icons and interactive removal, Image shows local `image`/`imageAlt` chips plus broken-image fallback to `icon`, Template shows custom `#removeicon` template and custom projected content, Accessibility shows `removable` chips with descriptive `removeLabel` accessible names on their remove buttons, and no demo shows the missing-icon placeholder

### REQ FBK-027: MeterGroup docs page

The MeterGroup docs page SHALL list, in its "On this page" index, the sections Basic, Multiple, Icon, Label, Min and Max, Vertical, Size, Template and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table. Every icon its demos show SHALL be registered.

#### Scenario FBK-027.S1: Every section works

- **Given** the MeterGroup docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows a single-item horizontal meter with legend and unit, Multiple shows multiple severity segments with proportional widths and default palette rotation, Icon shows legend items with `mini` icons, Label shows `labelPosition="start"` / `labelPosition="end"` legend ordering and `showLegend="false"` screen-reader-only legend, Min and Max shows custom `min`/`max` range scaling, Vertical shows `orientation="vertical"` with `verticalHeight` stacking, Size shows `sm`/`default`/`lg` track thicknesses, Template shows `#start`, `#end`, `#label`, `#meter`, and `#icon` templates, Accessibility shows `aria-hidden="true"` on the decorative track while preserving the accessible legend list, and no demo shows the missing-icon placeholder
