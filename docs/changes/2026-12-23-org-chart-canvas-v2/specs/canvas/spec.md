# Canvas

**Capability:** `canvas`
**ID prefix:** `CNV`
**Paths:** `projects/medra/ui/src/lib/canvas/**`

## Purpose

A pannable, zoomable viewport around projected content, with fit-to-content, programmatic navigation, a floating toolbar and an overview minimap. The dotted background grid pans and scales with the content and doubles its step when zoomed far out; the minimap keeps an inner margin and clamps the viewport rectangle inside its box. It knows nothing about what it shows; the organization chart, and later diagram and viewer components, build on it.

## Requirements

### REQ CNV-001: Viewport transform

The canvas SHALL render its projected content in a layer transformed by `translate(x, y) scale(s)`, expose the current `{ x, y, scale }` as a two-way `transform` model, and emit `viewportChange` when it changes. `scale` SHALL stay within `[minZoom, maxZoom]` (defaults 0.1 and 4).

#### Scenario CNV-001.S1: Zoom stays in range
- **Given** `minZoom` is 0.5 and `maxZoom` is 2
- **When** the content is zoomed to 10
- **Then** the scale is 2

#### Scenario CNV-001.S2: Transform is observable
- **Given** the canvas is panned by 30px right and 10px down
- **When** the pan ends
- **Then** `transform()` is `{ x: 30, y: 10, scale: 1 }` and `viewportChange` emitted it

### REQ CNV-002: Pointer and touch navigation

Dragging the empty canvas background with a pointer SHALL pan the content; a one-finger drag on touch SHALL pan; a two-finger pinch SHALL zoom around the midpoint of the fingers; a double-click SHALL zoom in by `zoomStep` around the pointer. A drag that starts on an interactive descendant (a button, link, input or an element with `data-canvas-no-pan`) SHALL NOT pan.

#### Scenario CNV-002.S1: Drag pans
- **Given** a canvas at scale 1
- **When** the user presses on the background, moves 40px left and releases
- **Then** the content x offset decreased by 40

#### Scenario CNV-002.S2: Interactive children keep their drag
- **Given** a button inside the content
- **When** the user presses on the button and moves
- **Then** the canvas does not pan

### REQ CNV-003: Wheel zoom

With `wheelZoom="ctrl"` (default) a wheel event with `ctrlKey` or `metaKey` (the browser's pinch gesture on a trackpad) SHALL zoom around the pointer and any other wheel event SHALL pan; with `wheelZoom="always"` every wheel event zooms. The point under the pointer SHALL stay fixed on screen while zooming.

#### Scenario CNV-003.S1: Zoom keeps the pointer anchored
- **Given** the pointer is over content point P
- **When** the user zooms in with Ctrl + wheel
- **Then** P is still under the pointer

#### Scenario CNV-003.S2: Plain wheel pans
- **Given** `wheelZoom` is `ctrl`
- **When** a wheel event without modifier keys has `deltaY` 50
- **Then** the content moves up by 50 and the scale is unchanged

### REQ CNV-004: Keyboard

The canvas viewport SHALL be focusable. Arrow keys SHALL pan by `keyboardPanStep` (default 48 px, 4x with Shift); `+` / `=` and `-` SHALL zoom by `zoomStep` around the viewport center; `0` SHALL fit the content; Home SHALL return to scale 1 at the origin. Keys pressed inside an editable or interactive descendant SHALL be left alone.

#### Scenario CNV-004.S1: Arrow pans
- **Given** the canvas is focused
- **When** ArrowRight is pressed
- **Then** the content moves right by 48 px

#### Scenario CNV-004.S2: Zero fits
- **Given** content larger than the viewport
- **When** `0` is pressed
- **Then** the whole content is visible and centered

### REQ CNV-005: Programmatic API

The component SHALL expose `zoomIn()`, `zoomOut()`, `zoomTo(scale, origin?)`, `panBy(dx, dy)`, `panTo(x, y)`, `fit(padding?)`, `focus(target, options?)` (an element or a content-space rectangle, centering it and optionally setting a scale) and `reset()`. `fit` SHALL pick the largest scale within the limits at which the content plus `padding` (default 48 px) fits the viewport, and center it.

#### Scenario CNV-005.S1: Fit
- **Given** a 2000x1000 content in a 1000x500 viewport with padding 0
- **When** `fit(0)` is called
- **Then** the scale is 0.5 and the content is centered

#### Scenario CNV-005.S2: Focus centers a rectangle
- **Given** a rectangle at content (800, 400) of size 100x50
- **When** `focus(rect)` is called
- **Then** the rectangle center is at the viewport center

### REQ CNV-006: Toolbar

With `showToolbar` (default true) the canvas SHALL render a floating toolbar with zoom out, the zoom percentage, zoom in and fit controls. Every control SHALL be a `<button>` with an accessible name from an input (`zoomOutLabel`, `zoomInLabel`, `fitLabel`) with an English default, disabled at the corresponding zoom limit. A `toolbar` template slot SHALL let the host add controls.

#### Scenario CNV-006.S1: Limits disable controls
- **Given** the scale equals `maxZoom`
- **When** the toolbar renders
- **Then** the zoom in button is disabled

### REQ CNV-007: Minimap

With `showMinimap` and a `minimapItems` list of content-space rectangles (`{ x, y, width, height, state? }`) the canvas SHALL render an overview drawn on a `<canvas>` element, with a viewport rectangle overlay that tracks the visible area. Dragging the overlay, or pressing on the minimap, SHALL pan the content. The minimap SHALL be `aria-hidden`.

#### Scenario CNV-007.S1: Viewport rectangle tracks the view
- **Given** content twice the viewport width at scale 1
- **When** the content is panned to its right end
- **Then** the minimap viewport rectangle is at the right half of the minimap

#### Scenario CNV-007.S2: Press pans
- **Given** a minimap
- **When** the user presses at a point of the minimap
- **Then** the visible area is centered on the matching content point

### REQ CNV-008: Accessibility and motion

The viewport SHALL expose `role="group"`, an `aria-label` from `ariaLabel` (default "Canvas") and `aria-roledescription="canvas"`. When `prefers-reduced-motion` is set, animated transitions (fit, focus) SHALL be applied instantly.

#### Scenario CNV-008.S1: Reduced motion
- **Given** the user prefers reduced motion
- **When** `fit()` is called
- **Then** the transform changes without a transition

### REQ CNV-009: Visible area

`med-canvas` SHALL expose `visibleArea()`, the part of the content inside the viewport in content space, so content can render only what is visible.

#### Scenario CNV-009.S1: Follows the transform
- **Given** a measured viewport of 400 by 300
- **When** the transform changes to `{ x: -200, y: -100, scale: 2 }`
- **Then** the visible area is `{ x: 100, y: 50, width: 200, height: 150 }`

### REQ CNV-010: Drag threshold

A press SHALL NOT capture the pointer until it has moved at least 4 pixels, so a click on interactive-looking content (for example a selectable box that is not a button) still reaches that content. Two-finger pinches capture both pointers at once.

#### Scenario CNV-010.S1: Click is not swallowed
- **Given** a press on the canvas content
- **When** the pointer moves less than the threshold and is released
- **Then** the pointer was never captured and the transform is unchanged

### Known limitations

Verified in Chromium only. Safari reports trackpad pinch through `gesture*` events, so Ctrl + wheel zoom (CNV-003) may not apply there; the toolbar, keyboard and touch pinch remain available. Firefox, Safari and a client-only (non-SSR) app are not yet covered by end-to-end tests.
