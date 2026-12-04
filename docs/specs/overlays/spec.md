# Overlays

**Capability:** `overlays`
**ID prefix:** `OVL`
**Paths:** `projects/medra/ui/src/lib/overlay/**`, `projects/medra/ui/src/lib/confirm-dialog/**`, `projects/medra/ui/src/lib/confirm-popup/**`, `projects/medra/ui/src/lib/drawer/**`, `projects/medra/ui/src/lib/popover/**`, `projects/medra/ui/src/lib/tooltip/**`, `projects/medra/ui/src/lib/toast/**`, `projects/medra/ui/src/lib/focus-trap/**`, `projects/medra/ui/src/lib/block-ui/**`

## Purpose

Lets applications show content above the page: modal dialogs, confirmations, side drawers, anchored popovers, tooltips, toasts and blocking masks. All of them share one overlay service that decides backdrop, dismissal, scrolling and focus behavior.

## Requirements

<!-- retired: OVL-006, OVL-006.S1, OVL-006.S2, OVL-006.S3, OVL-007, OVL-007.S1, OVL-007.S2, OVL-008, OVL-008.S1, OVL-008.S2, OVL-009, OVL-009.S1 -->

### REQ OVL-001: Overlay backdrop, dismissal and result

The overlay service SHALL open global overlays (centered or corner-anchored) with a backdrop by default and connected overlays (anchored to an element or a viewport point) without a backdrop by default. It SHALL close an overlay on Escape and on backdrop click (global) or outside click (no backdrop) unless disabled, and SHALL emit the close result once on `closed$` and then complete it.

#### Scenario OVL-001.S1: Escape closes with a result

- **Given** an open overlay with default options
- **When** the user presses Escape
- **Then** the overlay closes
- **And** `closed$` emits the result (or undefined) and completes

#### Scenario OVL-001.S2: Backdrop click closes a global overlay

- **Given** an open global overlay with a backdrop
- **When** the user clicks the backdrop
- **Then** the overlay closes

#### Scenario OVL-001.S3: Outside click ignores the trigger

- **Given** an open connected overlay without a backdrop
- **When** the user clicks the trigger element that anchors it
- **Then** the overlay does not close because of that click
- **But** a click elsewhere outside the panel and the trigger closes it

### REQ OVL-002: Overlay positioning

The overlay service SHALL center global overlays by default, SHALL anchor them to a named corner or edge position when requested, and SHALL stretch an edge-anchored overlay along the full viewport side. When both an edge and a position are given, the edge SHALL win. It SHALL allow an open global overlay to be repositioned without detaching its content.

#### Scenario OVL-002.S1: Default centering

- **Given** a global overlay opened without a position
- **When** it is shown
- **Then** it is centered on both axes

#### Scenario OVL-002.S2: Edge takes precedence

- **Given** a global overlay opened with both `position` and an edge of `left`
- **When** it is shown
- **Then** it is anchored to the left edge and spans the full viewport height

### REQ OVL-003: Scroll behavior of overlays

Overlays with a backdrop SHALL block page scrolling while open. Global overlays without a backdrop (such as toasts) SHALL NOT block page scrolling, and connected overlays SHALL reposition on scroll instead of blocking it.

#### Scenario OVL-003.S1: Toast does not block scrolling

- **Given** a toast is displayed
- **When** the user scrolls the page
- **Then** the page scrolls normally

### REQ OVL-004: Overlay focus management

Overlays with a backdrop SHALL trap keyboard focus and move focus inside on open by default; overlays without a backdrop SHALL NOT trap focus by default, and the trap SHALL be overridable either way. On close, focus SHALL return to the previously focused element unless focus restoration is disabled.

#### Scenario OVL-004.S1: Focus restored

- **Given** a button has focus and opens a dialog
- **When** the dialog closes
- **Then** focus returns to the button

#### Scenario OVL-004.S2: Restoration disabled

- **Given** an overlay opened with focus restoration turned off
- **When** it closes
- **Then** focus is not moved back to the previous element

### REQ OVL-005: Delayed close for exit transitions

When an overlay supplies a before-close hook returning a promise, the overlay service SHALL postpone disposal and the `closed$` emission until the promise resolves. A repeated close request while that hook is pending SHALL be ignored.

#### Scenario OVL-005.S1: Close waits for the transition

- **Given** an overlay with a before-close hook returning a pending promise
- **When** close is requested
- **Then** the overlay remains attached until the promise resolves
- **And** a second close request in the meantime has no effect

### REQ OVL-010: Confirm dialog

The confirm dialog service (`confirm(options)`) SHALL show a header, message and severity icon with accept and reject buttons labelled "Yes" and "No" by default (customizable). `closed$` SHALL resolve true on accept, false on reject and undefined when dismissed (for example by Escape). The accept button SHALL be `danger` severity when the dialog severity is danger and `primary` otherwise unless `acceptSeverity` overrides it. `acceptVisible`/`rejectVisible` SHALL hide the respective button. `acceptIcon`/`rejectIcon` SHALL render the named icon inside the respective button before its label. Position, draggable, `closeOnEscape`, `dismissableMask`, `modal` and `breakpoints` options SHALL be forwarded to the dialog. The dialog SHALL expose `role="alertdialog"` and, unless a headless template replaces its body, `aria-describedby` referencing the element that holds its message.

#### Scenario OVL-010.S1: Accept and reject

- **Given** an open confirm dialog
- **When** the user presses the accept button
- **Then** `closed$` emits true
- **And** pressing reject instead emits false

#### Scenario OVL-010.S2: Dismissal

- **Given** an open confirm dialog
- **When** the user presses Escape
- **Then** `closed$` emits undefined

#### Scenario OVL-010.S3: Non-dismissable confirmation

- **Given** a confirm dialog opened with `closeOnEscape` false and `dismissableMask` false
- **When** the user presses Escape and then clicks the backdrop
- **Then** the dialog stays open
- **And** pressing reject still closes it and `closed$` emits false

#### Scenario OVL-010.S4: Alert dialog described by its message

- **Given** a confirm dialog opened with a header and the message "Delete the file?"
- **When** it is rendered
- **Then** the shell has `role="alertdialog"` and `aria-labelledby` referencing the header
- **And** its `aria-describedby` references an element whose text is "Delete the file?"

#### Scenario OVL-010.S5: Button icons

- **Given** a confirm dialog opened with `acceptIcon` "check" and `rejectIcon` "x-mark"
- **When** it is rendered
- **Then** the accept button holds a "check" icon before its "Yes" label
- **And** the reject button holds an "x-mark" icon before its "No" label

### REQ OVL-011: Confirm dialog focus and custom templates

The confirm dialog SHALL focus the reject button on open by default; `defaultFocus` MAY select `accept`, `close` (header close button) or `none`, and when the requested button is hidden focus SHALL fall to the visible one. A `messageTemplate` SHALL replace the plain message while keeping icon and buttons; a `headlessTemplate` SHALL replace everything including icon and buttons, SHALL take precedence over `messageTemplate`, and SHALL provide accept and reject callbacks resolving true and false. A declarative `med-confirm-dialog` SHALL respond only to calls whose key exactly matches its `key`, SHALL supply its inputs (including `closeOnEscape`, `dismissableMask`, `modal`, `breakpoints`, `acceptIcon` and `rejectIcon`) as defaults that the call's own options override, and SHALL use only `ng-template` elements named `#content`, `#message` or `#headless` as its templates.

#### Scenario OVL-011.S1: Safe default focus

- **Given** a confirm dialog opened with defaults
- **When** it appears
- **Then** the reject button has focus

#### Scenario OVL-011.S2: Key matching

- **Given** a `<med-confirm-dialog key="a">` and a confirm call with key `ab`
- **When** the call is made
- **Then** the declarative instance does not handle it

#### Scenario OVL-011.S3: Host defaults

- **Given** a `<med-confirm-dialog key="a">` with `closeOnEscape` false and `acceptIcon` "check"
- **When** a confirm call with key `a` opens and the user presses Escape
- **Then** the dialog stays open and its accept button holds a "check" icon
- **But** a call with key `a` and `closeOnEscape` true closes on Escape

### REQ OVL-012: Confirm popup

The confirm popup service SHALL show a confirmation anchored to an origin element, with `role="alertdialog"`, `aria-modal="true"`, a severity icon, and default "Yes"/"No" labels. `aria-describedby` SHALL reference the element holding the message (the plain message or the `contentTemplate` wrapper) and SHALL be absent for a headless popup. It SHALL resolve true on accept, false on reject and undefined on Escape, with the same severity defaults, visibility flags and `defaultFocus` rules (default reject, with `accept` or `none`) as the confirm dialog. Focus SHALL stay inside the popup while it is open and start on the `defaultFocus` target; with `none` it SHALL start on the popup itself. `closeOnEscape` false SHALL keep the popup open on Escape. `acceptIcon`/`rejectIcon` SHALL render the named icon inside the respective button before its label. While open, the origin element SHALL have `aria-expanded="true"` and `aria-controls` referencing the popup, and both SHALL return to their previous values on close. A `contentTemplate` SHALL replace icon and message; a `headlessTemplate` SHALL replace everything including buttons with accept/reject callbacks. A declarative `med-confirm-popup` SHALL handle only calls with an exactly matching key, SHALL supply its inputs (including `acceptIcon`, `rejectIcon` and `closeOnEscape`) as defaults that the call's own options override, and SHALL use only `ng-template` elements named `#content` or `#headless` as its templates.

#### Scenario OVL-012.S1: Anchored and accessible

- **Given** a confirm popup opened from a button
- **When** it is shown
- **Then** it is positioned relative to that button and not centered
- **And** it has `role="alertdialog"` described by its message

#### Scenario OVL-012.S2: Headless accept

- **Given** a confirm popup with a headless template
- **When** the template calls its accept callback
- **Then** the popup resolves true

#### Scenario OVL-012.S3: Button icons

- **Given** a confirm popup opened with `acceptIcon` "check" and `rejectIcon` "x-mark"
- **When** it is rendered
- **Then** the accept button holds a "check" icon before its "Yes" label
- **And** the reject button holds an "x-mark" icon before its "No" label

#### Scenario OVL-012.S4: Escape disabled

- **Given** a confirm popup opened with `closeOnEscape` false
- **When** the user presses Escape
- **Then** the popup stays open
- **And** pressing reject still closes it and resolves false

#### Scenario OVL-012.S5: Trigger state

- **Given** a button with no `aria-expanded` attribute
- **When** a confirm popup opens from it
- **Then** the button has `aria-expanded="true"` and `aria-controls` equal to the popup's id
- **And** after the popup closes the button has no `aria-expanded` or `aria-controls` attribute

#### Scenario OVL-012.S6: Modal focus

- **Given** a confirm popup opened with defaults
- **When** the focus trap places the initial focus
- **Then** the popup has `aria-modal="true"` and the reject button has focus
- **And** with `defaultFocus` "accept" the accept button has focus instead

#### Scenario OVL-012.S7: Described content template

- **Given** a confirm popup opened with a `contentTemplate`
- **When** it is rendered
- **Then** its `aria-describedby` references the element that holds the template's content
- **But** a popup opened with a `headlessTemplate` has no `aria-describedby`

#### Scenario OVL-012.S8: Host defaults and templates

- **Given** a `<med-confirm-popup key="a">` with `closeOnEscape` false and `acceptIcon` "check"
- **When** a confirm call with key `a` opens and the user presses Escape
- **Then** the popup stays open and its accept button holds a "check" icon
- **But** a call with key `a` and `closeOnEscape` true closes on Escape

### REQ OVL-013: Drawer

`med-drawer` SHALL be closed and render no content until `visible` (two-way) is true, and SHALL slide in from the `position` edge (`left` default; `right`, `top`, `bottom`), or fade over the viewport when `fullScreen`. On close it SHALL stay in the DOM through the exit transition and then be removed, including when its host is destroyed while open. It SHALL be modal with a backdrop by default (backdrop click closes it) and have no backdrop when `modal` is false (outside click closes it). When `dismissible` is false, neither a backdrop click nor an outside click SHALL close it. It SHALL close on Escape unless `closeOnEscape` is false and SHALL block body scroll only when `blockScroll` is set, restoring the prior overflow value on close. It SHALL emit `shown` and `hidden`.

#### Scenario OVL-013.S1: Close button syncs visibility

- **Given** an open drawer bound with `[(visible)]`
- **When** the user presses its close button
- **Then** `visible` becomes false after the exit transition

#### Scenario OVL-013.S2: Non-modal drawer

- **Given** a drawer with `modal` false
- **When** it opens
- **Then** no backdrop is shown

#### Scenario OVL-013.S3: Scroll blocking

- **Given** a drawer with `blockScroll` set and body overflow previously customized
- **When** the drawer opens and then closes
- **Then** body scrolling is blocked while open and the previous overflow value is restored

#### Scenario OVL-013.S4: Not dismissible

- **Given** an open modal drawer with `dismissible` false
- **When** the user clicks the backdrop
- **Then** the drawer stays open
- **But** pressing Escape closes it

### REQ OVL-014: Drawer header, footer and headless content

The drawer SHALL render its `header` text, linked via `aria-labelledby`, plus a close button unless `closable` is false (label from `closeLabel`, "Close" by default). Without a header and not closable it SHALL omit the header row and `aria-labelledby`. It SHALL support `#header` and `#footer` templates (footer row omitted when absent) and a `#headless` template that replaces header, body and footer.

#### Scenario OVL-014.S1: No header

- **Given** a drawer without header and with `closable` false
- **When** it is open
- **Then** no header row and no `aria-labelledby` are rendered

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

### REQ OVL-016: Tooltip display triggers

The `medTooltip` directive SHALL show a tooltip on hover and on keyboard focus by default, hiding on mouse leave and blur; `tooltipEvent` of `hover` or `focus` SHALL restrict the trigger. It SHALL honor `showDelay` and `hideDelay` (default 150 ms), cancelling a pending show when the pointer leaves first. With `autoHide` false, moving the pointer from the host onto the tooltip within `hideDelay` SHALL keep it open, and leaving the tooltip SHALL hide it after `hideDelay`; with `autoHide` true (default) leaving the host SHALL hide it. It SHALL NOT show when `tooltipDisabled` is true or content is empty, and an open tooltip SHALL close when either becomes so. It SHALL close and leave no overlay when the host is destroyed.

#### Scenario OVL-016.S1: Focus access

- **Given** an element with a tooltip
- **When** it receives keyboard focus and later loses it
- **Then** the tooltip appears and then disappears

#### Scenario OVL-016.S2: Disabled

- **Given** a tooltip with `tooltipDisabled` true
- **When** the user hovers the host
- **Then** no tooltip appears

#### Scenario OVL-016.S3: Hoverable tooltip

- **Given** a tooltip with `autoHide` false and the default `hideDelay`
- **When** the pointer leaves the host and enters the tooltip before `hideDelay` elapses
- **Then** the tooltip stays open
- **And** after the pointer leaves the tooltip it hides once `hideDelay` elapses

#### Scenario OVL-016.S4: Auto hide by default

- **Given** a tooltip with `autoHide` unset
- **When** the pointer leaves the host and enters the tooltip
- **Then** the tooltip hides once `hideDelay` elapses

#### Scenario OVL-016.S5: Disabled while open

- **Given** an open tooltip
- **When** `tooltipDisabled` becomes true
- **Then** the tooltip closes

### REQ OVL-017: Tooltip content, accessibility and auto-hide

The tooltip SHALL render string content as plain text (never HTML) and MAY render a template; an open tooltip SHALL show new content when its content changes. It SHALL add its id to the host's `aria-describedby` only while open, keeping any ids the host already had and restoring the original value on close. `tooltipClass` SHALL be merged onto the panel. `tooltipOffsetX` and `tooltipOffsetY` SHALL shift the panel by that many pixels from its position. Escape SHALL close an open tooltip unless `hideOnEscape` is false. With `showOnEllipsis`, it SHALL show only when the host text is truncated. When `life` is set it SHALL auto-hide after that many milliseconds even while hovered; unset, it SHALL never auto-hide.

#### Scenario OVL-017.S1: Plain text only

- **Given** tooltip content containing HTML markup
- **When** it is shown
- **Then** the markup appears as literal text

#### Scenario OVL-017.S2: Ellipsis only

- **Given** `showOnEllipsis` and a host whose text is not truncated
- **When** the user hovers it
- **Then** no tooltip appears

#### Scenario OVL-017.S3: Existing description kept

- **Given** a host with `aria-describedby="hint"`
- **When** its tooltip opens and then closes
- **Then** while open the host's `aria-describedby` is "hint" followed by the tooltip id
- **And** after closing it is "hint" again

#### Scenario OVL-017.S4: Panel class and offset

- **Given** a tooltip with `tooltipClass` "w-60" and `tooltipOffsetY` 12 at position `bottom`
- **When** it is shown
- **Then** the panel has the class "w-60"
- **And** its primary position's vertical offset is 20 pixels (the 8-pixel gap plus 12)

#### Scenario OVL-017.S5: Live content

- **Given** an open tooltip showing "Saving"
- **When** its content changes to "Saved"
- **Then** the open tooltip shows "Saved"

### REQ OVL-018: Toast display and stacking

`ToastService` SHALL create the toast stack lazily on the first `show` and stack subsequent messages, returning an id per message. The stack SHALL have no backdrop, SHALL NOT close on Escape or outside click, and SHALL be a `role="region"` with `aria-live="polite"`. `info`, `success`, `warn` and `error` shortcuts SHALL set severity. Info and success messages SHALL be `role="status"` polite; error messages SHALL be `role="alert"` assertive.

#### Scenario OVL-018.S1: Error announcement

- **Given** the toast service
- **When** `error()` is called
- **Then** the message has `role="alert"` and `aria-live="assertive"`

#### Scenario OVL-018.S2: Outside click

- **Given** visible toasts
- **When** the user clicks elsewhere on the page
- **Then** the toasts remain

### REQ OVL-019: Toast lifetime, dismissal and position

A toast SHALL auto-dismiss after `life` and SHALL be sticky when `life` is 0. `dismiss(id)` SHALL remove one message and `clear(key?)` SHALL remove messages (optionally by key). Each message SHALL show a close button (custom `closeLabel`) unless `closable` is false, removing only that message. The stack position SHALL default to top-right, SHALL be chosen by the first call, and a later call with a different position SHALL move the existing stack without opening a second. `messageTemplate` SHALL replace the summary and detail inside the message chrome; `headlessTemplate` SHALL replace everything and provide a close callback for that message.

#### Scenario OVL-019.S1: Sticky

- **Given** a toast shown with `life` 0
- **When** time passes
- **Then** the toast remains until dismissed

#### Scenario OVL-019.S2: Reposition

- **Given** a stack at top-right
- **When** a new toast requests bottom-left
- **Then** the existing stack moves there and no second stack is created

### REQ OVL-020: Declarative toast

`med-toast` SHALL display only messages whose key matches its `key`, SHALL support sticky messages, and SHALL take its `position` from its input. Each `med-toast` SHALL own its own stack at its position, so hosts at different positions show toasts at the same time, and its stack SHALL be removed when the host is destroyed. Its `life` input SHALL set the default `life` for its messages when a call sets neither `life` nor `sticky`. With `preventDuplicates`, a message SHALL be suppressed when its stack already shows a message with the same `key`, `severity`, `summary` and `detail`. Only `ng-template`s named `#message` and `#headless` SHALL be used as its templates.

#### Scenario OVL-020.S1: Key filter

- **Given** `<med-toast key="a">`
- **When** a message with key `b` is shown
- **Then** this instance does not display it

#### Scenario OVL-020.S2: Separate stacks

- **Given** `<med-toast key="a" position="top-left">` and `<med-toast key="b" position="bottom-right">`
- **When** a message is shown for each key
- **Then** two stacks are shown, one at each position, each with its own message

#### Scenario OVL-020.S3: Host life

- **Given** `<med-toast [life]="1000">`
- **When** a message is shown without `life` or `sticky`
- **Then** it is removed after 1000 ms

#### Scenario OVL-020.S4: Destroyed host

- **Given** a `<med-toast>` host showing a toast
- **When** the host is destroyed
- **Then** its stack is removed from the page

#### Scenario OVL-020.S5: Template queries

- **Given** a `<med-toast>` with plain elements named `#message` and `#headless`
- **When** a message is shown
- **Then** it renders with its plain summary and detail and its close button

### REQ OVL-021: Focus trap directive

`[medFocusTrap]` SHALL contain Tab and Shift+Tab navigation inside its host while enabled, SHALL be toggleable through its input and the disable input, SHALL move focus inside on activation when `autoFocus` is true, and SHALL release the trap when destroyed. It SHALL NOT create a trap during server-side rendering.

#### Scenario OVL-021.S1: Tab wrap

- **Given** a container with a focus trap containing two buttons
- **When** the user tabs past the last button
- **Then** focus moves to the first button

### REQ OVL-022: Block UI

`med-block-ui` SHALL wrap projected content and show no mask when `blocked` is false. When blocked it SHALL show a mask with a default spinner (or a projected `ng-template`), label the mask with `blockedLabel` ("Loading" by default), make the wrapped content inert and mark it `aria-busy="true"`. With `target` set, it SHALL render no wrapper of its own and place the mask inside the target element, making the target `position: relative` only if it was static, `inert` and `aria-busy="true"`, and restoring each of those on unblock or destroy. With `fullScreen`, blocking SHALL open a page-wide mask through `OverlayService` with a backdrop, a focus trap and locked scrolling, which Escape and backdrop clicks do not close, mark the `body` `aria-busy="true"`, and on unblock or destroy remove the mask and the attribute and restore focus. `maskClass` SHALL be merged onto the mask, or onto the full-screen backdrop.

#### Scenario OVL-022.S1: Inert content

- **Given** a block-ui with content
- **When** `blocked` becomes true
- **Then** the content becomes inert and a labelled mask is shown

#### Scenario OVL-022.S2: Target restoration

- **Given** a block-ui targeting a statically positioned element and currently blocked
- **When** it becomes unblocked
- **Then** the target's original position style is restored

#### Scenario OVL-022.S3: Inert target

- **Given** a block-ui targeting an element that is not inert
- **When** `blocked` becomes true
- **Then** the target is `inert` and has `aria-busy="true"`
- **And** when it becomes unblocked, the target is neither inert nor busy

#### Scenario OVL-022.S4: Busy content

- **Given** a block-ui with content
- **When** `blocked` becomes true and then false
- **Then** the wrapped content has `aria-busy="true"` while blocked and no `aria-busy` afterwards

#### Scenario OVL-022.S5: Full screen

- **Given** a block-ui with `fullScreen` and a focused button elsewhere on the page
- **When** `blocked` becomes true
- **Then** a page-wide mask with a backdrop is shown, labelled by `blockedLabel`, focus moves into it and the `body` has `aria-busy="true"`
- **And** Escape and a backdrop click leave it open
- **And** when `blocked` becomes false, the mask is removed, the `body` has no `aria-busy` and the button has focus again

#### Scenario OVL-022.S6: Mask class

- **Given** a blocked block-ui with `maskClass="z-30 bg-surface-950/50"`
- **When** it renders
- **Then** the mask has `z-30` and `bg-surface-950/50` instead of the default `z-10` and background

### REQ OVL-023: Drawer close icon and headless close

The drawer SHALL render a projected `#closeIcon` template inside its header close button instead of the default icon, keeping the button's `closeLabel` as its accessible name. A `#headless` template SHALL receive a context whose `$implicit` and `close` are the same function; calling it SHALL close the drawer as the close button does, setting `visible` to false after the exit transition.

#### Scenario OVL-023.S1: Custom close icon

- **Given** an open drawer with a `header` and a `#closeIcon` template that prints "Dismiss"
- **When** it renders
- **Then** the close button shows "Dismiss" and no default icon
- **And** the close button is still labelled "Close"

#### Scenario OVL-023.S2: Headless close

- **Given** an open drawer bound with `[(visible)]` and a `#headless` template whose button calls the context's `close`
- **When** the user presses that button
- **Then** `visible` becomes false after the exit transition

### REQ OVL-024: Drawer mask class

A modal drawer SHALL apply `maskClass` to its backdrop in addition to the default backdrop classes. Without `maskClass` the backdrop SHALL keep only the default classes.

#### Scenario OVL-024.S1: Custom mask class

- **Given** a modal drawer with `maskClass` "bg-black/80"
- **When** it opens
- **Then** the backdrop has the class "bg-black/80" and the default backdrop blur class

### REQ OVL-025: Drawer accessible name

The drawer panel SHALL carry `aria-label` equal to `ariaLabel` when it is set and no `aria-label` otherwise; a `header` SHALL keep linking the panel via `aria-labelledby` as in OVL-014.

#### Scenario OVL-025.S1: Label without header

- **Given** a drawer with `ariaLabel` "Filters" and no `header`
- **When** it is open
- **Then** the panel has `aria-label="Filters"` and no `aria-labelledby`

### REQ OVL-026: Drawer docs page

The Drawer docs page SHALL list, in its "On this page" index, the sections Basic, Position, Full Screen, Responsive, Non-modal, Template, Headless, Behavior and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario OVL-026.S1: Every section works

- **Given** the Drawer docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** the Position demo opens a drawer at each edge, Full Screen covers the viewport, Responsive's drawer is narrower than the viewport on a wide screen, Non-modal shows no backdrop, Template shows the custom header, footer and close icon, Headless closes from its own button, and Behavior's non-dismissible drawer stays open on a backdrop click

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

### REQ OVL-029: Confirm dialog docs page

The ConfirmDialog docs page SHALL list, in its "On this page" index, the sections Basic, Position, Template, Headless, Declarative, Behavior, Draggable and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario OVL-029.S1: Every section works

- **Given** the ConfirmDialog docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic resolves accept and reject, Position opens at the chosen edge, Template shows its custom message and button icons, Headless closes from its own button, Declarative renders its host's message template, Behavior stays open on Escape and on a backdrop click, Draggable moves when its header is dragged, and Accessibility opens an `alertdialog` named by its header and described by its message, with focus back on the trigger after closing

### REQ OVL-030: Confirm popup docs page

The ConfirmPopup docs page SHALL list, in its "On this page" index, the sections Basic, Template, Headless, Declarative, Focus, Behavior and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario OVL-030.S1: Every section works

- **Given** the ConfirmPopup docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic resolves accept and reject next to its trigger, Template shows its custom content and button icons, Headless closes from its own button, Declarative renders its host's content template, Focus opens a single-button popup with focus on that button, Behavior stays open on Escape, and Accessibility opens a modal `alertdialog` described by its message, sets `aria-expanded` on the trigger, keeps Tab inside the popup and returns focus to the trigger after Escape

### REQ OVL-031: Tooltip docs page

The Tooltip docs page SHALL list, in its "On this page" index, the sections Basic, Template, Custom, Triggers, Timing, Auto Hide, Ellipsis and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario OVL-031.S1: Every section works

- **Given** the Tooltip docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows a tooltip on each side of its buttons, Template shows rich template content, Custom shows a wider panel moved by its offset, Triggers shows a focus-only tooltip on keyboard focus and none for the disabled one, Timing shows a delayed tooltip and one that hides itself, Auto Hide keeps its tooltip open while the pointer is over it, Ellipsis shows a tooltip only for truncated text, and Accessibility describes its trigger by both its own hint and the tooltip, then restores the hint after Escape

### REQ OVL-032: Toast pause on hover and focus

A toast's `life` timer SHALL pause while the pointer is over the toast or focus is inside it, and SHALL restart with the toast's full `life` once both the pointer and focus have left. Sticky toasts SHALL stay sticky.

#### Scenario OVL-032.S1: Hover pauses

- **Given** a toast with `life` 1000
- **When** the pointer enters it after 800 ms and stays for another 1000 ms
- **Then** the toast is still shown

#### Scenario OVL-032.S2: Leaving restarts the full life

- **Given** a hovered toast with `life` 1000
- **When** the pointer leaves it
- **Then** the toast is still shown 900 ms later
- **And** it is removed once 1000 ms have passed since the pointer left

#### Scenario OVL-032.S3: Focus pauses

- **Given** a toast with `life` 1000 whose close button has focus
- **When** 2000 ms pass
- **Then** the toast is still shown
- **And** it is removed 1000 ms after focus leaves it

### REQ OVL-033: Toast message options

`ToastOptions` SHALL accept `icon`, which replaces the severity icon; `styleClass`, which is added to the toast's element; and `data`, which is carried on the `ToastMessage` given to its templates. `ToastService.addAll()` SHALL show each of the given messages in order and return their ids. The `messageTemplate` context SHALL provide `onClose`, which closes that toast like its close button.

#### Scenario OVL-033.S1: Icon and style class

- **Given** the toast service
- **When** a toast is shown with `icon: 'star'` and `styleClass: 'promo'`
- **Then** its message shows the `star` icon instead of the severity icon
- **And** its element has the `promo` class

#### Scenario OVL-033.S2: Data in the template

- **Given** a `messageTemplate` that renders `message.data.count`
- **When** a toast is shown with that template and `data: { count: 3 }`
- **Then** the toast shows "3"

#### Scenario OVL-033.S3: Add all

- **Given** the toast service
- **When** `addAll()` is called with three messages
- **Then** three toasts are shown in the given order
- **And** it returns three distinct ids

#### Scenario OVL-033.S4: Close from a message template

- **Given** a toast whose `messageTemplate` has a button calling `onClose()`
- **When** the button is clicked
- **Then** only that toast is removed

### REQ OVL-034: Toast close events

When a user closes a toast (its close button, or `onClose` from a template) or its `life` runs out, `ToastService.closed$` SHALL emit a `ToastCloseEvent` with the message and a `reason` of `'close'` or `'life'`, and the `<med-toast>` host that displayed it SHALL emit the same event from `(closed)`. `dismiss()` and `clear()` SHALL NOT emit.

#### Scenario OVL-034.S1: Close button

- **Given** a `<med-toast>` host showing a toast
- **When** the user clicks the toast's close button
- **Then** `closed$` and the host's `(closed)` each emit once with that message and `reason: 'close'`

#### Scenario OVL-034.S2: Life

- **Given** a toast with `life` 1000
- **When** 1000 ms pass
- **Then** `closed$` emits that message with `reason: 'life'`

#### Scenario OVL-034.S3: Programmatic removal

- **Given** two visible toasts
- **When** one is removed with `dismiss(id)` and the other with `clear()`
- **Then** `closed$` does not emit

### REQ OVL-035: Toast docs page

The Toast docs page SHALL list, in its "On this page" index, the sections Basic, Severity, Position, Multiple, Life, Template, Headless, Duplicates and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario OVL-035.S1: Every section works

- **Given** the Toast docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows a toast with a summary and detail, Severity shows all six severities, Position shows toasts in two corners at once, Multiple shows three toasts from one click, Life keeps a sticky toast and keeps a timed toast while hovered, Template shows a custom body whose button closes it, Headless shows custom content without the message chrome, Duplicates shows a single toast after two clicks, and Accessibility shows a polite status and an assertive alert

### REQ OVL-036: BlockUI docs page

The BlockUI docs page SHALL list, in its "On this page" index, the sections Basic, Target, Full Screen, Template and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario OVL-036.S1: Every section works

- **Given** the BlockUI docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic blocks and unblocks its panel, Target blocks an external card that can no longer be focused, Full Screen covers the page and unblocks itself, Template shows custom mask content, and Accessibility shows a busy region with a labelled mask
