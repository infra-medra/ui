# Delta: Content Containers

**Capability:** `content-containers`

## ADDED Requirements

### REQ CNT-110: Image docs page

The Image docs page SHALL list, in its "On this page" index, the sections Basic, Preview, Preview source, Lazy loading, Fallback, Template and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario CNT-110.S1: Every section works

- **Given** the Image docs page
- **When** a visitor uses each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows a loaded image; Preview opens a dialog from a preview button that shows a visible focus ring and its indicator when reached with Tab, puts focus on the close button, zooms and rotates, and returns focus to the preview button after Escape; Preview source shows a different image in the dialog than inline; Lazy loading renders an image with `loading="lazy"`; Fallback shows the placeholder labeled from `alt` for a missing image; Template shows a custom indicator and custom toolbar icons; Accessibility names its preview button with the image's `alt`

## MODIFIED Requirements

### REQ CNT-019: Image display

`med-image` SHALL render an `<img>` with `src`, `alt`, optional `width`/`height` (attributes omitted when not provided), optional `srcSet`/`sizes` and optional `loading`. `class` SHALL apply to the host only, and the `<img>`, the preview button and the fallback panel SHALL inherit the host's corner rounding; `imageClass` and `imageStyle` SHALL apply to the `<img>`, and `imageClass` also to the fallback panel. An `#image` template SHALL replace the `<img>`, receiving `src`, `alt` and an `errorCallback` that triggers the fallback. When loading fails it SHALL emit `imageError` and show a placeholder icon, labeled from `alt` or hidden from assistive technology when there is no `alt`, and SHALL retry when `src` changes.

#### Scenario CNT-019.S1: Dimensions

- **Given** an image with `width` 200 and `height` 100
- **When** it renders
- **Then** the `<img>` carries those attributes

#### Scenario CNT-019.S2: Load failure

- **Given** an image with `alt="Logo"`
- **When** the image fails to load
- **Then** `imageError` emits and a placeholder icon labeled "Logo" is shown

#### Scenario CNT-019.S3: Recovery

- **Given** an image in the failed state
- **When** `src` changes
- **Then** the `<img>` is shown again

#### Scenario CNT-019.S4: Classes, style and loading

- **Given** an image with `class="w-64"`, `imageClass="rounded-lg"`, `imageStyle` `{ objectFit: 'cover' }` and `loading="lazy"`
- **When** it renders, and then fails to load
- **Then** the host carries `w-64` and the `<img>` does not, the `<img>` carries `rounded-lg`, `object-fit: cover` and `loading="lazy"`, and the host does not carry `rounded-lg`
- **And** after the failure the fallback panel carries `rounded-lg`

#### Scenario CNT-019.S5: Image template

- **Given** an image whose `#image` template renders its own `<img>` with the context's `src` and `alt` and calls `errorCallback` on error
- **When** it renders, and then that `<img>` fails to load
- **Then** the template's `<img>` shows the context's `src` and `alt` and the default `<img>` is absent
- **And** after the failure `imageError` emits and the fallback icon is shown

#### Scenario CNT-019.S6: Rounding from the host

- **Given** an image with `class="rounded-lg"` and `preview`, and another with `class="rounded-lg"` whose image fails to load
- **When** they render
- **Then** the first one's preview button and `<img>` carry `rounded-[inherit]`
- **And** the second one's fallback panel carries `rounded-[inherit]`

### REQ CNT-020: Image preview

When `preview` is true `med-image` SHALL wrap the image in a button that opens a single full-screen overlay (`role="dialog"`, `aria-modal`, labeled from `alt` or `previewDialogLabel`) and emits `opened`. The button's name SHALL be `previewLabel` followed by a comma and the `alt`, or `previewLabel` alone when there is no `alt`; it SHALL show the library's focus ring and its indicator (the `#indicator` template or a magnifier) on hover and on keyboard focus. The overlay SHALL show `previewImageSrc` (with `previewImageSrcSet` and `previewImageSizes`) when set and `src` otherwise, or the `#preview` template with `src`, `alt` and the current `transform`. It SHALL offer zoom in/out (disabled at their bounds), rotate left/right by 90 degrees, and close via its button or Escape, emitting `closed`; its buttons SHALL be named by `zoomInLabel`, `zoomOutLabel`, `rotateLeftLabel`, `rotateRightLabel` and `closeLabel` and show the `#zoominicon`, `#zoomouticon`, `#rotatelefticon`, `#rotaterighticon` and `#closeicon` templates when given. Focus SHALL move to the close button when the overlay opens and return to the preview button when it closes. Destroying the host SHALL close an open overlay, and the broken-image fallback SHALL NOT be wrapped in the button.

#### Scenario CNT-020.S1: Open

- **Given** an image with `preview` true
- **When** the user clicks the preview button
- **Then** a dialog with the same image appears and `opened` emits

#### Scenario CNT-020.S2: Escape

- **Given** an open preview
- **When** the user presses Escape
- **Then** the overlay closes and `closed` emits

#### Scenario CNT-020.S3: Zoom bounds

- **Given** an open preview zoomed to its maximum
- **When** the overlay renders
- **Then** the zoom-in button is disabled

#### Scenario CNT-020.S4: No double open

- **Given** an open preview
- **When** the trigger is activated again
- **Then** no second overlay opens

#### Scenario CNT-020.S5: Preview button name and focus ring

- **Given** an image with `preview`, `alt="Sunset over the bay"` and `previewLabel` unset, and another with `preview` and no `alt`
- **When** they render
- **Then** the first button is named "View larger image, Sunset over the bay" and the second "View larger image"
- **And** the button carries `focus-visible:ring-(length:--focus-ring-width)` and its indicator carries `group-focus-visible:opacity-100`

#### Scenario CNT-020.S6: Focus on open and close

- **Given** an image with `preview`, with focus on its preview button
- **When** the user activates it, then activates the close button
- **Then** focus is on the close button while the overlay is open
- **And** after closing, focus is back on the preview button

#### Scenario CNT-020.S7: Preview source

- **Given** an image with `src="thumb.jpg"`, `previewImageSrc="large.jpg"`, `previewImageSrcSet="large.jpg 1x, large-2x.jpg 2x"` and `previewImageSizes="100vw"`
- **When** the preview opens
- **Then** the inline `<img>` shows `thumb.jpg` and the overlay `<img>` shows `large.jpg` with that `srcset` and `sizes`

#### Scenario CNT-020.S8: Preview labels

- **Given** an image with `preview`, no `alt`, and `zoomInLabel`, `zoomOutLabel`, `rotateLeftLabel`, `rotateRightLabel`, `closeLabel` and `previewDialogLabel` set to Portuguese text
- **When** the preview opens
- **Then** the five toolbar buttons and the dialog carry those names

#### Scenario CNT-020.S9: Preview templates

- **Given** an image with `preview` and `#indicator`, `#preview`, `#zoominicon`, `#zoomouticon`, `#rotatelefticon`, `#rotaterighticon` and `#closeicon` templates
- **When** it renders and the preview opens, then zoom in is pressed
- **Then** the indicator template replaces the magnifier and each icon template is inside its toolbar button
- **And** the preview template renders with the `src` and `alt`, and its `transform` changes after zoom in
