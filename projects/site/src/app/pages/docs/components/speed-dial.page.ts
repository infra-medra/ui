import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { SpeedDialBasicDemo } from './demos/speed-dial-basic.demo';
import { SpeedDialLinearDemo } from './demos/speed-dial-linear.demo';
import { SpeedDialCircleDemo } from './demos/speed-dial-circle.demo';
import { SpeedDialSemiCircleDemo } from './demos/speed-dial-semi-circle.demo';
import { SpeedDialQuarterCircleDemo } from './demos/speed-dial-quarter-circle.demo';
import { SpeedDialMaskDemo } from './demos/speed-dial-mask.demo';
import { SpeedDialTooltipDemo } from './demos/speed-dial-tooltip.demo';
import { SpeedDialTemplateDemo } from './demos/speed-dial-template.demo';
import { SpeedDialRouterDemo } from './demos/speed-dial-router.demo';
import { SpeedDialAccessibilityDemo } from './demos/speed-dial-accessibility.demo';

import basicCode from './demos/speed-dial-basic.demo.html?raw';
import linearCode from './demos/speed-dial-linear.demo.html?raw';
import circleCode from './demos/speed-dial-circle.demo.html?raw';
import semiCircleCode from './demos/speed-dial-semi-circle.demo.html?raw';
import quarterCircleCode from './demos/speed-dial-quarter-circle.demo.html?raw';
import maskCode from './demos/speed-dial-mask.demo.html?raw';
import tooltipCode from './demos/speed-dial-tooltip.demo.html?raw';
import templateCode from './demos/speed-dial-template.demo.html?raw';
import routerCode from './demos/speed-dial-router.demo.html?raw';
import accessibilityCode from './demos/speed-dial-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/speed-dial.json';
import introContent from '../../../../content/docs/speed-dial-intro.txt?raw';
import basicContent from '../../../../content/docs/speed-dial-basic.txt?raw';
import linearContent from '../../../../content/docs/speed-dial-linear.txt?raw';
import circleContent from '../../../../content/docs/speed-dial-circle.txt?raw';
import semiCircleContent from '../../../../content/docs/speed-dial-semi-circle.txt?raw';
import quarterCircleContent from '../../../../content/docs/speed-dial-quarter-circle.txt?raw';
import maskContent from '../../../../content/docs/speed-dial-mask.txt?raw';
import tooltipContent from '../../../../content/docs/speed-dial-tooltip.txt?raw';
import templateContent from '../../../../content/docs/speed-dial-template.txt?raw';
import routerContent from '../../../../content/docs/speed-dial-router.txt?raw';
import accessibilityContent from '../../../../content/docs/speed-dial-accessibility.txt?raw';

const IMPORT_CODE = `import { SpeedDialComponent, type MenuItem } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-linear', label: 'Linear' },
  { id: 'example-circle', label: 'Circle' },
  { id: 'example-semi-circle', label: 'Semi circle' },
  { id: 'example-quarter-circle', label: 'Quarter circle' },
  { id: 'example-mask', label: 'Mask' },
  { id: 'example-tooltip', label: 'Tooltip' },
  { id: 'example-template', label: 'Template' },
  { id: 'example-router', label: 'Router' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'SpeedDial — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'SpeedDial component docs: a floating action button that opens a menu of actions in a line, circle, semi circle or quarter circle, with tooltips, templates, router links and keyboard access.',
    },
  ],
};

@Component({
  selector: 'app-docs-speed-dial',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    SpeedDialBasicDemo,
    SpeedDialLinearDemo,
    SpeedDialCircleDemo,
    SpeedDialSemiCircleDemo,
    SpeedDialQuarterCircleDemo,
    SpeedDialMaskDemo,
    SpeedDialTooltipDemo,
    SpeedDialTemplateDemo,
    SpeedDialRouterDemo,
    SpeedDialAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="SpeedDial" slug="speed-dial" [examples]="examples">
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
      <div class="mt-4"><app-speed-dial-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-linear"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Linear
      </h2>
      <app-prose class="block" [content]="linearContent" />
      <div class="mt-4"><app-speed-dial-linear-demo /></div>
      <div class="mt-3"><app-code-block [code]="linearCode" /></div>

      <h2
        id="example-circle"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Circle
      </h2>
      <app-prose class="block" [content]="circleContent" />
      <div class="mt-4"><app-speed-dial-circle-demo /></div>
      <div class="mt-3"><app-code-block [code]="circleCode" /></div>

      <h2
        id="example-semi-circle"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Semi circle
      </h2>
      <app-prose class="block" [content]="semiCircleContent" />
      <div class="mt-4"><app-speed-dial-semi-circle-demo /></div>
      <div class="mt-3"><app-code-block [code]="semiCircleCode" /></div>

      <h2
        id="example-quarter-circle"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Quarter circle
      </h2>
      <app-prose class="block" [content]="quarterCircleContent" />
      <div class="mt-4"><app-speed-dial-quarter-circle-demo /></div>
      <div class="mt-3"><app-code-block [code]="quarterCircleCode" /></div>

      <h2
        id="example-mask"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Mask
      </h2>
      <app-prose class="block" [content]="maskContent" />
      <div class="mt-4"><app-speed-dial-mask-demo /></div>
      <div class="mt-3"><app-code-block [code]="maskCode" /></div>

      <h2
        id="example-tooltip"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Tooltip
      </h2>
      <app-prose class="block" [content]="tooltipContent" />
      <div class="mt-4"><app-speed-dial-tooltip-demo /></div>
      <div class="mt-3"><app-code-block [code]="tooltipCode" /></div>

      <h2
        id="example-template"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Template
      </h2>
      <app-prose class="block" [content]="templateContent" />
      <div class="mt-4"><app-speed-dial-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="templateCode" /></div>

      <h2
        id="example-router"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Router
      </h2>
      <app-prose class="block" [content]="routerContent" />
      <div class="mt-4"><app-speed-dial-router-demo /></div>
      <div class="mt-3"><app-code-block [code]="routerCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-speed-dial-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsSpeedDial {
  protected readonly examples = EXAMPLES;
  protected readonly importCode = IMPORT_CODE;
  protected readonly introContent = introContent;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly basicCode = basicCode;
  protected readonly linearContent = linearContent;
  protected readonly linearCode = linearCode;
  protected readonly circleContent = circleContent;
  protected readonly circleCode = circleCode;
  protected readonly semiCircleContent = semiCircleContent;
  protected readonly semiCircleCode = semiCircleCode;
  protected readonly quarterCircleContent = quarterCircleContent;
  protected readonly quarterCircleCode = quarterCircleCode;
  protected readonly maskContent = maskContent;
  protected readonly maskCode = maskCode;
  protected readonly tooltipContent = tooltipContent;
  protected readonly tooltipCode = tooltipCode;
  protected readonly templateContent = templateContent;
  protected readonly templateCode = templateCode;
  protected readonly routerContent = routerContent;
  protected readonly routerCode = routerCode;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly accessibilityCode = accessibilityCode;
}
