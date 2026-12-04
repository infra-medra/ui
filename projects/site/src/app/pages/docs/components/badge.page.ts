import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { BadgeBasicDemo } from './demos/badge-basic.demo';
import { BadgeSeverityDemo } from './demos/badge-severity.demo';
import { BadgeSizeDemo } from './demos/badge-size.demo';
import { BadgeOverlayDemo } from './demos/badge-overlay.demo';
import { BadgeButtonDemo } from './demos/badge-button.demo';
import { BadgeDotDemo } from './demos/badge-dot.demo';
import { BadgeAccessibilityDemo } from './demos/badge-accessibility.demo';

import basicCode from './demos/badge-basic.demo.html?raw';
import severityCode from './demos/badge-severity.demo.html?raw';
import sizeCode from './demos/badge-size.demo.html?raw';
import overlayCode from './demos/badge-overlay.demo.html?raw';
import buttonCode from './demos/badge-button.demo.html?raw';
import dotCode from './demos/badge-dot.demo.html?raw';
import accessibilityCode from './demos/badge-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/badge.json';
import introContent from '../../../../content/docs/badge-intro.txt?raw';
import basicContent from '../../../../content/docs/badge-basic.txt?raw';
import severityContent from '../../../../content/docs/badge-severity.txt?raw';
import sizeContent from '../../../../content/docs/badge-size.txt?raw';
import overlayContent from '../../../../content/docs/badge-overlay.txt?raw';
import buttonContent from '../../../../content/docs/badge-button.txt?raw';
import dotContent from '../../../../content/docs/badge-dot.txt?raw';
import accessibilityContent from '../../../../content/docs/badge-accessibility.txt?raw';

const IMPORT_CODE = `import { BadgeComponent } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-severity', label: 'Severity' },
  { id: 'example-size', label: 'Size' },
  { id: 'example-overlay', label: 'Overlay' },
  { id: 'example-button', label: 'Button' },
  { id: 'example-dot', label: 'Dot' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'Badge — MedraUi',
  meta: [
    {
      name: 'description',
      content: 'Badge component docs: count and status indicators, severities, sizes, icon overlays, button badges, dot mode, and accessibility guidance.',
    },
  ],
};

@Component({
  selector: 'app-docs-badge',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    BadgeBasicDemo,
    BadgeSeverityDemo,
    BadgeSizeDemo,
    BadgeOverlayDemo,
    BadgeButtonDemo,
    BadgeDotDemo,
    BadgeAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="Badge" slug="badge" [examples]="examples">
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
      <div class="mt-4"><app-badge-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-severity"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Severity
      </h2>
      <app-prose class="block" [content]="severityContent" />
      <div class="mt-4"><app-badge-severity-demo /></div>
      <div class="mt-3"><app-code-block [code]="severityCode" /></div>

      <h2
        id="example-size"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Size
      </h2>
      <app-prose class="block" [content]="sizeContent" />
      <div class="mt-4"><app-badge-size-demo /></div>
      <div class="mt-3"><app-code-block [code]="sizeCode" /></div>

      <h2
        id="example-overlay"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Overlay
      </h2>
      <app-prose class="block" [content]="overlayContent" />
      <div class="mt-4"><app-badge-overlay-demo /></div>
      <div class="mt-3"><app-code-block [code]="overlayCode" /></div>

      <h2
        id="example-button"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Button
      </h2>
      <app-prose class="block" [content]="buttonContent" />
      <div class="mt-4"><app-badge-button-demo /></div>
      <div class="mt-3"><app-code-block [code]="buttonCode" /></div>

      <h2
        id="example-dot"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Dot
      </h2>
      <app-prose class="block" [content]="dotContent" />
      <div class="mt-4"><app-badge-dot-demo /></div>
      <div class="mt-3"><app-code-block [code]="dotCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-badge-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsBadge {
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
  protected readonly overlayContent = overlayContent;
  protected readonly overlayCode = overlayCode;
  protected readonly buttonContent = buttonContent;
  protected readonly buttonCode = buttonCode;
  protected readonly dotContent = dotContent;
  protected readonly dotCode = dotCode;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly accessibilityCode = accessibilityCode;
}
