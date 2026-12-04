import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { OverlayBadgeBasicDemo } from './demos/overlay-badge-basic.demo';
import { OverlayBadgeSeverityDemo } from './demos/overlay-badge-severity.demo';
import { OverlayBadgeSizeDemo } from './demos/overlay-badge-size.demo';
import { OverlayBadgePositionDemo } from './demos/overlay-badge-position.demo';
import { OverlayBadgeDotDemo } from './demos/overlay-badge-dot.demo';
import { OverlayBadgeHiddenDemo } from './demos/overlay-badge-hidden.demo';
import { OverlayBadgeAccessibilityDemo } from './demos/overlay-badge-accessibility.demo';

import basicCode from './demos/overlay-badge-basic.demo.html?raw';
import severityCode from './demos/overlay-badge-severity.demo.html?raw';
import sizeCode from './demos/overlay-badge-size.demo.html?raw';
import positionCode from './demos/overlay-badge-position.demo.html?raw';
import dotCode from './demos/overlay-badge-dot.demo.html?raw';
import hiddenCode from './demos/overlay-badge-hidden.demo.html?raw';
import accessibilityCode from './demos/overlay-badge-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/overlay-badge.json';
import introContent from '../../../../content/docs/overlay-badge-intro.txt?raw';
import basicContent from '../../../../content/docs/overlay-badge-basic.txt?raw';
import severityContent from '../../../../content/docs/overlay-badge-severity.txt?raw';
import sizeContent from '../../../../content/docs/overlay-badge-size.txt?raw';
import positionContent from '../../../../content/docs/overlay-badge-position.txt?raw';
import dotContent from '../../../../content/docs/overlay-badge-dot.txt?raw';
import hiddenContent from '../../../../content/docs/overlay-badge-hidden.txt?raw';
import accessibilityContent from '../../../../content/docs/overlay-badge-accessibility.txt?raw';

const IMPORT_CODE = `import { IconComponent, OverlayBadgeComponent } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-severity', label: 'Severity' },
  { id: 'example-size', label: 'Size' },
  { id: 'example-position', label: 'Position' },
  { id: 'example-dot', label: 'Dot' },
  { id: 'example-hidden', label: 'Hidden' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'OverlayBadge — MedraUi',
  meta: [
    {
      name: 'description',
      content: 'OverlayBadge component docs: corner badge overlays, severities, sizes, positions, dot mode, conditional hiding, and accessibility guidance.',
    },
  ],
};

@Component({
  selector: 'app-docs-overlay-badge',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    OverlayBadgeBasicDemo,
    OverlayBadgeSeverityDemo,
    OverlayBadgeSizeDemo,
    OverlayBadgePositionDemo,
    OverlayBadgeDotDemo,
    OverlayBadgeHiddenDemo,
    OverlayBadgeAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="OverlayBadge" slug="overlay-badge" [examples]="examples">
      <app-prose class="mt-4 block" [content]="introContent" />

      <h2 class="mt-8 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">
        Import
      </h2>
      <app-code-block [code]="importCode" />

      <h2
        id="example-basic"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Basic
      </h2>
      <app-prose class="block" [content]="basicContent" />
      <div class="mt-4"><app-overlay-badge-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-severity"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Severity
      </h2>
      <app-prose class="block" [content]="severityContent" />
      <div class="mt-4"><app-overlay-badge-severity-demo /></div>
      <div class="mt-3"><app-code-block [code]="severityCode" /></div>

      <h2
        id="example-size"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Size
      </h2>
      <app-prose class="block" [content]="sizeContent" />
      <div class="mt-4"><app-overlay-badge-size-demo /></div>
      <div class="mt-3"><app-code-block [code]="sizeCode" /></div>

      <h2
        id="example-position"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Position
      </h2>
      <app-prose class="block" [content]="positionContent" />
      <div class="mt-4"><app-overlay-badge-position-demo /></div>
      <div class="mt-3"><app-code-block [code]="positionCode" /></div>

      <h2
        id="example-dot"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Dot
      </h2>
      <app-prose class="block" [content]="dotContent" />
      <div class="mt-4"><app-overlay-badge-dot-demo /></div>
      <div class="mt-3"><app-code-block [code]="dotCode" /></div>

      <h2
        id="example-hidden"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Hidden
      </h2>
      <app-prose class="block" [content]="hiddenContent" />
      <div class="mt-4"><app-overlay-badge-hidden-demo /></div>
      <div class="mt-3"><app-code-block [code]="hiddenCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-overlay-badge-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsOverlayBadge {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly basicCode = basicCode;
  protected readonly severityContent = severityContent;
  protected readonly severityCode = severityCode;
  protected readonly sizeContent = sizeContent;
  protected readonly sizeCode = sizeCode;
  protected readonly positionContent = positionContent;
  protected readonly positionCode = positionCode;
  protected readonly dotContent = dotContent;
  protected readonly dotCode = dotCode;
  protected readonly hiddenContent = hiddenContent;
  protected readonly hiddenCode = hiddenCode;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly accessibilityCode = accessibilityCode;
}
