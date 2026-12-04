# Proposal: enhance-meter-group-parity

## Why

The MeterGroup documentation page currently lacks an "On this page" section index and `h2` section anchors, and only renders two ad-hoc examples (`Import` + `Vertical orientation and custom slots`). Users evaluating `med-meter-group` cannot browse dedicated PrimeNG-parity sections for Basic, Multiple, Icon, Label, Min and Max, Vertical, Size, Template (`#label`, `#meter`, `#start`, `#end`, `#icon`), or Accessibility. Additionally, `e2e/site/component-toc.spec.ts` (`SITE-021.S4`) still points `NO_EXAMPLES_URL` at `/docs/components/meter-group`, which was the final component page without `EXAMPLES`.

## What Changes

- The `/docs/components/meter-group` documentation page is expanded with an "On this page" index and interactive demos for Basic, Multiple, Icon, Label, Min and Max, Vertical, Size, Template, and Accessibility.
- Remove `SITE-021.S4` (`NO_EXAMPLES_URL = '/docs/components/meter-group'`) from `e2e/site/component-toc.spec.ts`, as every component documentation page now lists examples.

## Scope

### In scope

- Expand `/docs/components/meter-group` with `EXAMPLES` ("On this page" TOC), section prose files, nine demo components, and Playwright E2E coverage (`e2e/site/meter-group-docs.spec.ts`).
- Update `e2e/site/component-toc.spec.ts` to remove `SITE-021.S4` / `NO_EXAMPLES_URL`.

### Out of scope

- Changes to `MeterGroupComponent` library APIs (`projects/medra/ui/src/lib/meter-group/meter-group.component.ts`).

## Track

**Track:** fast
**Rationale:** No track criteria fire — docs-only parity expansion on an existing capability (`feedback-and-status`), no public API changes, and 3 tasks total.
**Security:** not-relevant
**Security rationale:** Static documentation prose and interactive demos using existing UI components; no user input parsing, secrets, network requests, or dependencies.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `feedback-and-status` | modified | FBK-027 |

## Impact

- **Code:** `projects/site/src/app/pages/docs/components/meter-group.page.ts`, `demos/meter-group-*.demo.*`, `projects/site/src/content/docs/meter-group-*.txt`, `e2e/site/meter-group-docs.spec.ts`, `e2e/site/component-toc.spec.ts`
- **Interfaces:** None.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
