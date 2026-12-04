# Delta: Content Containers

**Capability:** `content-containers`

## ADDED Requirements

### REQ CNT-108: Inplace docs page

The Inplace docs page SHALL list, in its "On this page" index, the sections Basic, Controlled, Image, Input, Lazy and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario CNT-108.S1: Every section works

- **Given** the Inplace docs page
- **When** a visitor uses each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic opens an input from its display button, which shows a visible focus ring when reached with Tab, and shows the edited value after closing; Controlled opens and closes its content from an outside button and shows a Save button only while open; Image shows an image after its display button is clicked; Input closes from its own Done button; Lazy has no loaded items before the first activation and shows them after it; Accessibility has a display button named by `displayAriaLabel`, opens with Enter and closes with Escape, returning focus to the display button

## MODIFIED Requirements

### REQ CNT-013: Inplace

`med-inplace` SHALL show the `medInplaceDisplay` view as a native button, named by `displayAriaLabel` when set and with no `aria-expanded`, and hide the content view until activated, or show it at start when `active` is true. Clicking the display button SHALL activate it unless `disabled` or `preventClick`. Activating SHALL emit `activate` and move focus to the first focusable element in the content. The public `open(event?)` SHALL activate unless `disabled` or already active, and `close(event?)` SHALL deactivate unless already inactive; each SHALL emit `activate` or `deactivate` only when it changes the state, and `preventClick` SHALL NOT block `open()`. When `closable` it SHALL render a close button (labeled by `closeLabel`) that deactivates, and Escape inside the content SHALL deactivate unless the key event is already default-prevented. Deactivating through the close button, Escape, `close()` or `closeCallback` SHALL emit `deactivate` and return focus to the display button. Projected `medInplaceContent` SHALL stay in the DOM between close and reopen; a `#content` template SHALL NOT be rendered before the first activation and SHALL stay rendered afterwards, and its `closeCallback(event)` SHALL deactivate, passing the event to `deactivate`. `active` SHALL be two-way bindable. `displayClass` and `contentClass` SHALL each be merged into the classes of the display button and the content region, and the display button SHALL show the library's focus ring when focused from the keyboard.

#### Scenario CNT-013.S1: Activate

- **Given** an inplace with a content input
- **When** the user clicks the display button
- **Then** the content view is shown and the input is focused

#### Scenario CNT-013.S2: Close

- **Given** an active, closable inplace
- **When** the user clicks the close button
- **Then** the display view returns and the display button has focus

#### Scenario CNT-013.S3: Preserved value

- **Given** a value typed into the content input
- **When** the inplace is closed and reopened
- **Then** the input still holds the value

#### Scenario CNT-013.S4: Disabled

- **Given** a disabled inplace
- **When** the user clicks the display button
- **Then** the content view does not open

#### Scenario CNT-013.S5: Open and close from code

- **Given** an inplace with `preventClick` set
- **When** `open()` is called twice, then `close()` twice
- **Then** it becomes active after the first `open()` and inactive after the first `close()`, `activate` and `deactivate` are each emitted once, and focus returns to the display button
- **And** `open()` on a disabled inplace leaves it inactive and emits nothing

#### Scenario CNT-013.S6: Lazy content template

- **Given** an inplace with a `#content` template holding an input
- **When** it renders, then is activated, a value is typed, and it is closed and reopened
- **Then** the template's input is not in the DOM before the first activation, is present after it, and still holds the typed value after reopening

#### Scenario CNT-013.S7: closeCallback passes its event

- **Given** an active inplace whose `#content` template calls `closeCallback($event)` from a button
- **When** the button is clicked
- **Then** the inplace is inactive and `deactivate` is emitted with that click event

#### Scenario CNT-013.S8: Display button name

- **Given** an inplace with `displayAriaLabel` unset, then set to "Edit name"
- **When** it renders
- **Then** the display button has no `aria-label`, then `aria-label="Edit name"`, and never has `aria-expanded`

#### Scenario CNT-013.S9: Escape closes

- **Given** an active, closable inplace with a focused content input
- **When** the user presses Escape in the input
- **Then** the key event is default-prevented, the inplace is inactive, `deactivate` is emitted and the display button has focus
- **And** an Escape that is already default-prevented, or pressed in an inplace that is not closable, leaves it active

#### Scenario CNT-013.S10: Region classes and focus ring

- **Given** an inplace with `displayClass="w-full px-0"` and `contentClass="gap-3"`
- **When** it renders
- **Then** the display button carries `w-full` and `px-0` instead of its default horizontal padding, and keeps `focus-visible:ring-(length:--focus-ring-width)`
- **And** the content region carries `gap-3` instead of its default gap
