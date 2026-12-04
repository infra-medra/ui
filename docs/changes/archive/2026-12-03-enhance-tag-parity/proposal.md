# Proposal: enhance-tag-parity

## Why

The Tag documentation page currently shows only a single basic example with no "On this page" section index. Users evaluating `med-tag` cannot browse dedicated live examples for severities, `pill` rounded corners, leading `icon` names, custom projected content (`Template`), or accessibility guidance.

## What Changes

- The `/docs/components/tag` documentation page is expanded with an "On this page" index and interactive demos for Basic, Severity, Pill, Icon, Template, and Accessibility.

## Scope

### In scope

- Expand `/docs/components/tag` with `EXAMPLES` ("On this page" TOC), section prose files, six interactive demo components, and Playwright E2E coverage (`e2e/site/tag-docs.spec.ts`).

### Out of scope

- Changes to `TagComponent` library APIs — `TagComponent` already implements `severity`, `pill`, `icon`, `value`, and `<ng-content>` projection (`FBK-006`).
- Severity palette contrast and host-class adjustments on `TagComponent` — tracked separately in `roadmap/roadmap-execucao.md`.

## Track

**Track:** fast
**Rationale:** No track criteria fire — docs-only parity expansion on an existing capability (`feedback-and-status`), no public API changes, and 3 tasks total.
**Security:** not-relevant
**Security rationale:** Static documentation prose and interactive demos using existing UI components; no user input parsing, secrets, network requests, or dependencies.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `feedback-and-status` | modified | FBK-023 |

## Impact

- **Code:** `projects/site/src/app/pages/docs/components/tag.page.ts`, `demos/tag-*.demo.*`, `projects/site/src/content/docs/tag-*.txt`, `e2e/site/tag-docs.spec.ts`
- **Interfaces:** None.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
