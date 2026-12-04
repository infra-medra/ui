import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { ProgressBarBasicDemo } from './demos/progress-bar-basic.demo';
import { ProgressBarDynamicDemo } from './demos/progress-bar-dynamic.demo';
import { ProgressBarIndeterminateDemo } from './demos/progress-bar-indeterminate.demo';
import { ProgressBarStepsDemo } from './demos/progress-bar-steps.demo';
import { ProgressBarTemplateDemo } from './demos/progress-bar-template.demo';
import { ProgressBarSeverityDemo } from './demos/progress-bar-severity.demo';
import { ProgressBarSizesDemo } from './demos/progress-bar-sizes.demo';
import { ProgressBarColorDemo } from './demos/progress-bar-color.demo';
import { ProgressBarAccessibilityDemo } from './demos/progress-bar-accessibility.demo';

import basicCode from './demos/progress-bar-basic.demo.html?raw';
import dynamicCode from './demos/progress-bar-dynamic.demo.html?raw';
import indeterminateCode from './demos/progress-bar-indeterminate.demo.html?raw';
import stepsCode from './demos/progress-bar-steps.demo.html?raw';
import templateCode from './demos/progress-bar-template.demo.html?raw';
import severityCode from './demos/progress-bar-severity.demo.html?raw';
import sizesCode from './demos/progress-bar-sizes.demo.html?raw';
import colorCode from './demos/progress-bar-color.demo.html?raw';
import accessibilityCode from './demos/progress-bar-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/progress-bar.json';
import introContent from '../../../../content/docs/progress-bar-intro.txt?raw';
import basicContent from '../../../../content/docs/progress-bar-basic.txt?raw';
import dynamicContent from '../../../../content/docs/progress-bar-dynamic.txt?raw';
import indeterminateContent from '../../../../content/docs/progress-bar-indeterminate.txt?raw';
import stepsContent from '../../../../content/docs/progress-bar-steps.txt?raw';
import templateContent from '../../../../content/docs/progress-bar-template.txt?raw';
import severityContent from '../../../../content/docs/progress-bar-severity.txt?raw';
import sizesContent from '../../../../content/docs/progress-bar-sizes.txt?raw';
import colorContent from '../../../../content/docs/progress-bar-color.txt?raw';
import accessibilityContent from '../../../../content/docs/progress-bar-accessibility.txt?raw';

const IMPORT_CODE = `import { ProgressBarComponent } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-dynamic', label: 'Dynamic' },
  { id: 'example-indeterminate', label: 'Indeterminate' },
  { id: 'example-steps', label: 'Steps' },
  { id: 'example-template', label: 'Template' },
  { id: 'example-severity', label: 'Severity' },
  { id: 'example-sizes', label: 'Sizes' },
  { id: 'example-color', label: 'Color' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'ProgressBar — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'ProgressBar component docs: determinate and indeterminate progress, values inside or below the bar, steps, custom labels, severities, sizes, custom colors and accessibility guidance.',
    },
  ],
};

@Component({
  selector: 'app-docs-progress-bar',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    ProgressBarBasicDemo,
    ProgressBarDynamicDemo,
    ProgressBarIndeterminateDemo,
    ProgressBarStepsDemo,
    ProgressBarTemplateDemo,
    ProgressBarSeverityDemo,
    ProgressBarSizesDemo,
    ProgressBarColorDemo,
    ProgressBarAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="ProgressBar" slug="progress-bar" [examples]="examples">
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
      <div class="mt-4"><app-progress-bar-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-dynamic"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Dynamic
      </h2>
      <app-prose class="block" [content]="dynamicContent" />
      <div class="mt-4"><app-progress-bar-dynamic-demo /></div>
      <div class="mt-3"><app-code-block [code]="dynamicCode" /></div>

      <h2
        id="example-indeterminate"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Indeterminate
      </h2>
      <app-prose class="block" [content]="indeterminateContent" />
      <div class="mt-4"><app-progress-bar-indeterminate-demo /></div>
      <div class="mt-3"><app-code-block [code]="indeterminateCode" /></div>

      <h2
        id="example-steps"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Steps
      </h2>
      <app-prose class="block" [content]="stepsContent" />
      <div class="mt-4"><app-progress-bar-steps-demo /></div>
      <div class="mt-3"><app-code-block [code]="stepsCode" /></div>

      <h2
        id="example-template"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Template
      </h2>
      <app-prose class="block" [content]="templateContent" />
      <div class="mt-4"><app-progress-bar-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="templateCode" /></div>

      <h2
        id="example-severity"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Severity
      </h2>
      <app-prose class="block" [content]="severityContent" />
      <div class="mt-4"><app-progress-bar-severity-demo /></div>
      <div class="mt-3"><app-code-block [code]="severityCode" /></div>

      <h2
        id="example-sizes"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Sizes
      </h2>
      <app-prose class="block" [content]="sizesContent" />
      <div class="mt-4"><app-progress-bar-sizes-demo /></div>
      <div class="mt-3"><app-code-block [code]="sizesCode" /></div>

      <h2
        id="example-color"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Color
      </h2>
      <app-prose class="block" [content]="colorContent" />
      <div class="mt-4"><app-progress-bar-color-demo /></div>
      <div class="mt-3"><app-code-block [code]="colorCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-progress-bar-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsProgressBar {
  protected readonly examples = EXAMPLES;
  protected readonly importCode = IMPORT_CODE;
  protected readonly introContent = introContent;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly basicCode = basicCode;
  protected readonly dynamicContent = dynamicContent;
  protected readonly dynamicCode = dynamicCode;
  protected readonly indeterminateContent = indeterminateContent;
  protected readonly indeterminateCode = indeterminateCode;
  protected readonly stepsContent = stepsContent;
  protected readonly stepsCode = stepsCode;
  protected readonly templateContent = templateContent;
  protected readonly templateCode = templateCode;
  protected readonly severityContent = severityContent;
  protected readonly severityCode = severityCode;
  protected readonly sizesContent = sizesContent;
  protected readonly sizesCode = sizesCode;
  protected readonly colorContent = colorContent;
  protected readonly colorCode = colorCode;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly accessibilityCode = accessibilityCode;
}
