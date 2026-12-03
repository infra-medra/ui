import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { ImageCompareBasicDemo } from './demos/image-compare-basic.demo';
import { ImageCompareTemplatesDemo } from './demos/image-compare-templates.demo';
import { ImageCompareResponsiveDemo } from './demos/image-compare-responsive.demo';
import { ImageCompareControlledDemo } from './demos/image-compare-controlled.demo';
import { ImageCompareDisabledDemo } from './demos/image-compare-disabled.demo';
import { ImageCompareAccessibilityDemo } from './demos/image-compare-accessibility.demo';

import basicCode from './demos/image-compare-basic.demo.html?raw';
import templatesCode from './demos/image-compare-templates.demo.html?raw';
import responsiveCode from './demos/image-compare-responsive.demo.html?raw';
import controlledCode from './demos/image-compare-controlled.demo.html?raw';
import disabledCode from './demos/image-compare-disabled.demo.html?raw';
import accessibilityCode from './demos/image-compare-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/image-compare.json';
import introContent from '../../../../content/docs/image-compare-intro.txt?raw';
import basicContent from '../../../../content/docs/image-compare-basic.txt?raw';
import templatesContent from '../../../../content/docs/image-compare-templates.txt?raw';
import responsiveContent from '../../../../content/docs/image-compare-responsive.txt?raw';
import controlledContent from '../../../../content/docs/image-compare-controlled.txt?raw';
import disabledContent from '../../../../content/docs/image-compare-disabled.txt?raw';
import accessibilityContent from '../../../../content/docs/image-compare-accessibility.txt?raw';

const IMPORT_CODE = `import { ImageCompareComponent } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-templates', label: 'Templates' },
  { id: 'example-responsive', label: 'Responsive' },
  { id: 'example-controlled', label: 'Controlled' },
  { id: 'example-disabled', label: 'Disabled' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'ImageCompare — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'Image compare component docs: a before and after slider with custom templates, responsive sizing, a controlled position, a disabled state and keyboard support.',
    },
  ],
};

@Component({
  selector: 'app-docs-image-compare',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    ImageCompareBasicDemo,
    ImageCompareTemplatesDemo,
    ImageCompareResponsiveDemo,
    ImageCompareControlledDemo,
    ImageCompareDisabledDemo,
    ImageCompareAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="ImageCompare" slug="image-compare" [examples]="examples">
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
      <div class="mt-4"><app-image-compare-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-templates"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Templates
      </h2>
      <app-prose class="block" [content]="templatesContent" />
      <div class="mt-4"><app-image-compare-templates-demo /></div>
      <div class="mt-3"><app-code-block [code]="templatesCode" /></div>

      <h2
        id="example-responsive"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Responsive
      </h2>
      <app-prose class="block" [content]="responsiveContent" />
      <div class="mt-4"><app-image-compare-responsive-demo /></div>
      <div class="mt-3"><app-code-block [code]="responsiveCode" /></div>

      <h2
        id="example-controlled"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Controlled
      </h2>
      <app-prose class="block" [content]="controlledContent" />
      <div class="mt-4"><app-image-compare-controlled-demo /></div>
      <div class="mt-3"><app-code-block [code]="controlledCode" /></div>

      <h2
        id="example-disabled"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Disabled
      </h2>
      <app-prose class="block" [content]="disabledContent" />
      <div class="mt-4"><app-image-compare-disabled-demo /></div>
      <div class="mt-3"><app-code-block [code]="disabledCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-image-compare-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsImageCompare {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly basicContent = basicContent;
  protected readonly templatesContent = templatesContent;
  protected readonly responsiveContent = responsiveContent;
  protected readonly controlledContent = controlledContent;
  protected readonly disabledContent = disabledContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly basicCode = basicCode;
  protected readonly templatesCode = templatesCode;
  protected readonly responsiveCode = responsiveCode;
  protected readonly controlledCode = controlledCode;
  protected readonly disabledCode = disabledCode;
  protected readonly accessibilityCode = accessibilityCode;
  protected readonly apiEntries = apiEntries as ApiEntry[];
}
