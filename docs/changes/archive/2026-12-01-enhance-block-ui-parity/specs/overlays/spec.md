# Delta: Overlays

**Capability:** `overlays`

## ADDED Requirements

### REQ OVL-036: BlockUI docs page

The BlockUI docs page SHALL list, in its "On this page" index, the sections Basic, Target, Full Screen, Template and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario OVL-036.S1: Every section works

- **Given** the BlockUI docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic blocks and unblocks its panel, Target blocks an external card that can no longer be focused, Full Screen covers the page and unblocks itself, Template shows custom mask content, and Accessibility shows a busy region with a labelled mask

## MODIFIED Requirements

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
