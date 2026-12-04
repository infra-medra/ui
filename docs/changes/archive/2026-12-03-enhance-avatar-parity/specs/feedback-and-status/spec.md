# Delta: Feedback and Status

**Capability:** `feedback-and-status`

## ADDED Requirements

### REQ FBK-021: Avatar docs page

The Avatar docs page SHALL list, in its "On this page" index, the sections Basic, Icon, Image, Badge, Shape, Sizes, AvatarGroup, Template and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table. Every icon its demos show SHALL be registered.

#### Scenario FBK-021.S1: Every section works

- **Given** the Avatar docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows label initials, Icon shows custom icon avatars, Image shows photo avatars with broken-image fallback, Badge shows avatars wrapped with `med-overlay-badge`, Shape shows circle and square avatars, Sizes shows `sm`, `default`, `lg` and `xl` avatars, AvatarGroup shows overlapping avatars in `med-avatar-group`, Template shows custom projected content, Accessibility shows labeled vs decorative avatars, and no demo shows the missing-icon placeholder

## MODIFIED Requirements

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
