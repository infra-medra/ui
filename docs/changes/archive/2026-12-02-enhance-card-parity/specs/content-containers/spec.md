# Delta: Content Containers

**Capability:** `content-containers`

## ADDED Requirements

### REQ CNT-103: Card docs page

The Card docs page SHALL list, in its "On this page" index, the sections Basic, Footer, Form, Advanced and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario CNT-103.S1: Every section works

- **Given** the Card docs page
- **When** a visitor uses each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows a titled card with a footer note; Footer reports the plan upgrade when its button is clicked; Form signs in with the entered email; Advanced shows an avatar overlapping the header image, two tags as the subtitle and a body whose `bodyClass` sets its top padding; Accessibility shows a card exposed as a region named by its title and a card whose `title` heading is level 4

## MODIFIED Requirements

### REQ CNT-001: Card content slots

`med-card` SHALL render its optional `title` input as a heading of level `titleLevel` (`2`–`6`, default `3`) and its optional `subtitle` input as a paragraph, SHALL project default content into a padded body, and SHALL project `medCardHeader`, `medCardFooter`, `medCardTitle` and `medCardSubtitle` content into their own slots. It SHALL NOT render title, subtitle, a header region or a footer region when none is provided. `headerClass`, `bodyClass` and `footerClass` SHALL each be merged into the classes of the header, body and footer region.

#### Scenario CNT-001.S1: Title and subtitle inputs

- **Given** a card with `title="Hello"`, `subtitle="World"` and `titleLevel` unset
- **When** it renders
- **Then** the title is shown as an `h3` and the subtitle as a paragraph

#### Scenario CNT-001.S2: Omitted headings

- **Given** a card without `title` and `subtitle`
- **When** it renders
- **Then** no heading element and no subtitle paragraph is rendered

#### Scenario CNT-001.S3: Header and footer only when projected

- **Given** a card with body content and no `medCardHeader` or `medCardFooter` content
- **When** it renders
- **Then** the card contains only its body region, with no footer divider or footer padding
- **And** a card with `medCardHeader` and `medCardFooter` content renders the header region before the body and the footer region, with its divider and padding, after it

#### Scenario CNT-001.S4: Projected title replaces input

- **Given** a card with `title` set and a projected `medCardTitle` element
- **When** it renders
- **Then** the projected element is shown instead of the plain `title` heading

#### Scenario CNT-001.S5: Region classes

- **Given** a card with header, body and footer content, `headerClass` set to `relative`, `bodyClass` set to `pt-12` and `footerClass` set to `py-4`
- **When** it renders
- **Then** the header region carries `relative`, the body region carries `pt-12` and keeps its horizontal padding, and the footer region carries `py-4` instead of its default vertical padding and keeps its divider

#### Scenario CNT-001.S6: Title level

- **Given** a card with `title="Hello"` and `titleLevel` set to `2`
- **When** it renders, then `titleLevel` is set to `5`
- **Then** the title is an `h2`, then an `h5`, and no other heading element is rendered
