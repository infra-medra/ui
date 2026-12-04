import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { MeterGroupBasicDemo } from './demos/meter-group-basic.demo';
import { MeterGroupMultipleDemo } from './demos/meter-group-multiple.demo';
import { MeterGroupIconDemo } from './demos/meter-group-icon.demo';
import { MeterGroupLabelDemo } from './demos/meter-group-label.demo';
import { MeterGroupMinmaxDemo } from './demos/meter-group-minmax.demo';
import { MeterGroupVerticalDemo } from './demos/meter-group-vertical.demo';
import { MeterGroupSizeDemo } from './demos/meter-group-size.demo';
import { MeterGroupTemplateDemo } from './demos/meter-group-template.demo';
import { MeterGroupAccessibilityDemo } from './demos/meter-group-accessibility.demo';

import basicCode from './demos/meter-group-basic.demo.html?raw';
import multipleCode from './demos/meter-group-multiple.demo.html?raw';
import iconCode from './demos/meter-group-icon.demo.html?raw';
import labelCode from './demos/meter-group-label.demo.html?raw';
import minmaxCode from './demos/meter-group-minmax.demo.html?raw';
import verticalCode from './demos/meter-group-vertical.demo.html?raw';
import sizeCode from './demos/meter-group-size.demo.html?raw';
import templateCode from './demos/meter-group-template.demo.html?raw';
import accessibilityCode from './demos/meter-group-accessibility.demo.html?raw';

import apiEntries from '../../../../content/api/meter-group.json';
import introContent from '../../../../content/docs/meter-group-intro.txt?raw';
import basicContent from '../../../../content/docs/meter-group-basic.txt?raw';
import multipleContent from '../../../../content/docs/meter-group-multiple.txt?raw';
import iconContent from '../../../../content/docs/meter-group-icon.txt?raw';
import labelContent from '../../../../content/docs/meter-group-label.txt?raw';
import minmaxContent from '../../../../content/docs/meter-group-minmax.txt?raw';
import verticalContent from '../../../../content/docs/meter-group-vertical.txt?raw';
import sizeContent from '../../../../content/docs/meter-group-size.txt?raw';
import templateContent from '../../../../content/docs/meter-group-template.txt?raw';
import accessibilityContent from '../../../../content/docs/meter-group-accessibility.txt?raw';

const IMPORT_CODE = `import { MeterGroupComponent, type MeterItem } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-multiple', label: 'Multiple' },
  { id: 'example-icon', label: 'Icon' },
  { id: 'example-label', label: 'Label' },
  { id: 'example-minmax', label: 'Min and Max' },
  { id: 'example-vertical', label: 'Vertical' },
  { id: 'example-size', label: 'Size' },
  { id: 'example-template', label: 'Template' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'MeterGroup — MedraUi',
  meta: [
    {
      name: 'description',
      content: 'MeterGroup component docs: proportional segmented bars, multiple severities, legend icons, label positioning, vertical orientation, sizes, custom templates, and accessibility.',
    },
  ],
};

@Component({
  selector: 'app-docs-meter-group',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    MeterGroupBasicDemo,
    MeterGroupMultipleDemo,
    MeterGroupIconDemo,
    MeterGroupLabelDemo,
    MeterGroupMinmaxDemo,
    MeterGroupVerticalDemo,
    MeterGroupSizeDemo,
    MeterGroupTemplateDemo,
    MeterGroupAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="MeterGroup" slug="meter-group" [examples]="examples">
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
      <div class="mt-4"><app-meter-group-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-multiple"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Multiple
      </h2>
      <app-prose class="block" [content]="multipleContent" />
      <div class="mt-4"><app-meter-group-multiple-demo /></div>
      <div class="mt-3"><app-code-block [code]="multipleCode" /></div>

      <h2
        id="example-icon"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Icon
      </h2>
      <app-prose class="block" [content]="iconContent" />
      <div class="mt-4"><app-meter-group-icon-demo /></div>
      <div class="mt-3"><app-code-block [code]="iconCode" /></div>

      <h2
        id="example-label"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Label
      </h2>
      <app-prose class="block" [content]="labelContent" />
      <div class="mt-4"><app-meter-group-label-demo /></div>
      <div class="mt-3"><app-code-block [code]="labelCode" /></div>

      <h2
        id="example-minmax"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Min and Max
      </h2>
      <app-prose class="block" [content]="minmaxContent" />
      <div class="mt-4"><app-meter-group-minmax-demo /></div>
      <div class="mt-3"><app-code-block [code]="minmaxCode" /></div>

      <h2
        id="example-vertical"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Vertical
      </h2>
      <app-prose class="block" [content]="verticalContent" />
      <div class="mt-4"><app-meter-group-vertical-demo /></div>
      <div class="mt-3"><app-code-block [code]="verticalCode" /></div>

      <h2
        id="example-size"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Size
      </h2>
      <app-prose class="block" [content]="sizeContent" />
      <div class="mt-4"><app-meter-group-size-demo /></div>
      <div class="mt-3"><app-code-block [code]="sizeCode" /></div>

      <h2
        id="example-template"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Template
      </h2>
      <app-prose class="block" [content]="templateContent" />
      <div class="mt-4"><app-meter-group-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="templateCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-meter-group-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsMeterGroup {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly basicContent = basicContent;
  protected readonly multipleContent = multipleContent;
  protected readonly iconContent = iconContent;
  protected readonly labelContent = labelContent;
  protected readonly minmaxContent = minmaxContent;
  protected readonly verticalContent = verticalContent;
  protected readonly sizeContent = sizeContent;
  protected readonly templateContent = templateContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly basicCode = basicCode;
  protected readonly multipleCode = multipleCode;
  protected readonly iconCode = iconCode;
  protected readonly labelCode = labelCode;
  protected readonly minmaxCode = minmaxCode;
  protected readonly verticalCode = verticalCode;
  protected readonly sizeCode = sizeCode;
  protected readonly templateCode = templateCode;
  protected readonly accessibilityCode = accessibilityCode;
  protected readonly apiEntries = apiEntries as ApiEntry[];
}
