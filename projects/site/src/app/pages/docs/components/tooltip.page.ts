import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { TooltipBasicDemo } from './demos/tooltip-basic.demo';
import { TooltipTemplateDemo } from './demos/tooltip-template.demo';
import { TooltipCustomDemo } from './demos/tooltip-custom.demo';
import { TooltipTriggersDemo } from './demos/tooltip-triggers.demo';
import { TooltipTimingDemo } from './demos/tooltip-timing.demo';
import { TooltipAutoHideDemo } from './demos/tooltip-auto-hide.demo';
import { TooltipEllipsisDemo } from './demos/tooltip-ellipsis.demo';
import { TooltipAccessibilityDemo } from './demos/tooltip-accessibility.demo';

import basicCode from './demos/tooltip-basic.demo.html?raw';
import templateCode from './demos/tooltip-template.demo.html?raw';
import customCode from './demos/tooltip-custom.demo.html?raw';
import triggersCode from './demos/tooltip-triggers.demo.html?raw';
import timingCode from './demos/tooltip-timing.demo.html?raw';
import autoHideCode from './demos/tooltip-auto-hide.demo.html?raw';
import ellipsisCode from './demos/tooltip-ellipsis.demo.html?raw';
import accessibilityCode from './demos/tooltip-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/tooltip.json';
import introContent from '../../../../content/docs/tooltip-intro.txt?raw';
import basicContent from '../../../../content/docs/tooltip-basic.txt?raw';
import templateContent from '../../../../content/docs/tooltip-template.txt?raw';
import customContent from '../../../../content/docs/tooltip-custom.txt?raw';
import triggersContent from '../../../../content/docs/tooltip-triggers.txt?raw';
import timingContent from '../../../../content/docs/tooltip-timing.txt?raw';
import autoHideContent from '../../../../content/docs/tooltip-auto-hide.txt?raw';
import ellipsisContent from '../../../../content/docs/tooltip-ellipsis.txt?raw';
import accessibilityContent from '../../../../content/docs/tooltip-accessibility.txt?raw';

const IMPORT_CODE = `import { TooltipDirective } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-template', label: 'Template' },
  { id: 'example-custom', label: 'Custom' },
  { id: 'example-triggers', label: 'Triggers' },
  { id: 'example-timing', label: 'Timing' },
  { id: 'example-auto-hide', label: 'Auto Hide' },
  { id: 'example-ellipsis', label: 'Ellipsis' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'Tooltip — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'Tooltip directive docs: hover and focus hints with positions, template content, custom classes and offsets, triggers, delays, hoverable tooltips, ellipsis-only hints and accessibility guidance.',
    },
  ],
};

@Component({
  selector: 'app-docs-tooltip',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    TooltipBasicDemo,
    TooltipTemplateDemo,
    TooltipCustomDemo,
    TooltipTriggersDemo,
    TooltipTimingDemo,
    TooltipAutoHideDemo,
    TooltipEllipsisDemo,
    TooltipAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="Tooltip" slug="tooltip" [examples]="examples">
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
      <div class="mt-4"><app-tooltip-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-template"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Template
      </h2>
      <app-prose class="block" [content]="templateContent" />
      <div class="mt-4"><app-tooltip-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="templateCode" /></div>

      <h2
        id="example-custom"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Custom
      </h2>
      <app-prose class="block" [content]="customContent" />
      <div class="mt-4"><app-tooltip-custom-demo /></div>
      <div class="mt-3"><app-code-block [code]="customCode" /></div>

      <h2
        id="example-triggers"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Triggers
      </h2>
      <app-prose class="block" [content]="triggersContent" />
      <div class="mt-4"><app-tooltip-triggers-demo /></div>
      <div class="mt-3"><app-code-block [code]="triggersCode" /></div>

      <h2
        id="example-timing"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Timing
      </h2>
      <app-prose class="block" [content]="timingContent" />
      <div class="mt-4"><app-tooltip-timing-demo /></div>
      <div class="mt-3"><app-code-block [code]="timingCode" /></div>

      <h2
        id="example-auto-hide"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Auto Hide
      </h2>
      <app-prose class="block" [content]="autoHideContent" />
      <div class="mt-4"><app-tooltip-auto-hide-demo /></div>
      <div class="mt-3"><app-code-block [code]="autoHideCode" /></div>

      <h2
        id="example-ellipsis"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Ellipsis
      </h2>
      <app-prose class="block" [content]="ellipsisContent" />
      <div class="mt-4"><app-tooltip-ellipsis-demo /></div>
      <div class="mt-3"><app-code-block [code]="ellipsisCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-tooltip-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsTooltip {
  protected readonly examples = EXAMPLES;
  protected readonly importCode = IMPORT_CODE;
  protected readonly introContent = introContent;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly basicCode = basicCode;
  protected readonly templateContent = templateContent;
  protected readonly templateCode = templateCode;
  protected readonly customContent = customContent;
  protected readonly customCode = customCode;
  protected readonly triggersContent = triggersContent;
  protected readonly triggersCode = triggersCode;
  protected readonly timingContent = timingContent;
  protected readonly timingCode = timingCode;
  protected readonly autoHideContent = autoHideContent;
  protected readonly autoHideCode = autoHideCode;
  protected readonly ellipsisContent = ellipsisContent;
  protected readonly ellipsisCode = ellipsisCode;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly accessibilityCode = accessibilityCode;
}
