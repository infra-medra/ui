import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { ProgressSpinnerBasicDemo } from './demos/progress-spinner-basic.demo';
import { ProgressSpinnerSeverityDemo } from './demos/progress-spinner-severity.demo';
import { ProgressSpinnerSizesDemo } from './demos/progress-spinner-sizes.demo';
import { ProgressSpinnerCustomDemo } from './demos/progress-spinner-custom.demo';
import { ProgressSpinnerDeterminateDemo } from './demos/progress-spinner-determinate.demo';
import { ProgressSpinnerDynamicDemo } from './demos/progress-spinner-dynamic.demo';
import { ProgressSpinnerAccessibilityDemo } from './demos/progress-spinner-accessibility.demo';

import basicCode from './demos/progress-spinner-basic.demo.html?raw';
import severityCode from './demos/progress-spinner-severity.demo.html?raw';
import sizesCode from './demos/progress-spinner-sizes.demo.html?raw';
import customCode from './demos/progress-spinner-custom.demo.html?raw';
import determinateCode from './demos/progress-spinner-determinate.demo.html?raw';
import dynamicCode from './demos/progress-spinner-dynamic.demo.html?raw';
import accessibilityCode from './demos/progress-spinner-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/progress-spinner.json';
import introContent from '../../../../content/docs/progress-spinner-intro.txt?raw';
import basicContent from '../../../../content/docs/progress-spinner-basic.txt?raw';
import severityContent from '../../../../content/docs/progress-spinner-severity.txt?raw';
import sizesContent from '../../../../content/docs/progress-spinner-sizes.txt?raw';
import customContent from '../../../../content/docs/progress-spinner-custom.txt?raw';
import determinateContent from '../../../../content/docs/progress-spinner-determinate.txt?raw';
import dynamicContent from '../../../../content/docs/progress-spinner-dynamic.txt?raw';
import accessibilityContent from '../../../../content/docs/progress-spinner-accessibility.txt?raw';

const IMPORT_CODE = `import { ProgressSpinnerComponent } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-severity', label: 'Severity' },
  { id: 'example-sizes', label: 'Sizes' },
  { id: 'example-custom', label: 'Custom' },
  { id: 'example-determinate', label: 'Determinate' },
  { id: 'example-dynamic', label: 'Dynamic' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'ProgressSpinner — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'ProgressSpinner component docs: indeterminate and determinate circular progress, severities, sizes, custom stroke, speed and fill, live values and accessibility guidance.',
    },
  ],
};

@Component({
  selector: 'app-docs-progress-spinner',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    ProgressSpinnerBasicDemo,
    ProgressSpinnerSeverityDemo,
    ProgressSpinnerSizesDemo,
    ProgressSpinnerCustomDemo,
    ProgressSpinnerDeterminateDemo,
    ProgressSpinnerDynamicDemo,
    ProgressSpinnerAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="ProgressSpinner" slug="progress-spinner" [examples]="examples">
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
      <div class="mt-4"><app-progress-spinner-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-severity"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Severity
      </h2>
      <app-prose class="block" [content]="severityContent" />
      <div class="mt-4"><app-progress-spinner-severity-demo /></div>
      <div class="mt-3"><app-code-block [code]="severityCode" /></div>

      <h2
        id="example-sizes"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Sizes
      </h2>
      <app-prose class="block" [content]="sizesContent" />
      <div class="mt-4"><app-progress-spinner-sizes-demo /></div>
      <div class="mt-3"><app-code-block [code]="sizesCode" /></div>

      <h2
        id="example-custom"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Custom
      </h2>
      <app-prose class="block" [content]="customContent" />
      <div class="mt-4"><app-progress-spinner-custom-demo /></div>
      <div class="mt-3"><app-code-block [code]="customCode" /></div>

      <h2
        id="example-determinate"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Determinate
      </h2>
      <app-prose class="block" [content]="determinateContent" />
      <div class="mt-4"><app-progress-spinner-determinate-demo /></div>
      <div class="mt-3"><app-code-block [code]="determinateCode" /></div>

      <h2
        id="example-dynamic"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Dynamic
      </h2>
      <app-prose class="block" [content]="dynamicContent" />
      <div class="mt-4"><app-progress-spinner-dynamic-demo /></div>
      <div class="mt-3"><app-code-block [code]="dynamicCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-progress-spinner-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsProgressSpinner {
  protected readonly examples = EXAMPLES;
  protected readonly importCode = IMPORT_CODE;
  protected readonly introContent = introContent;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly basicCode = basicCode;
  protected readonly severityContent = severityContent;
  protected readonly severityCode = severityCode;
  protected readonly sizesContent = sizesContent;
  protected readonly sizesCode = sizesCode;
  protected readonly customContent = customContent;
  protected readonly customCode = customCode;
  protected readonly determinateContent = determinateContent;
  protected readonly determinateCode = determinateCode;
  protected readonly dynamicContent = dynamicContent;
  protected readonly dynamicCode = dynamicCode;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly accessibilityCode = accessibilityCode;
}
