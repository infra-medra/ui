import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { InplaceBasicDemo } from './demos/inplace-basic.demo';
import { InplaceControlledDemo } from './demos/inplace-controlled.demo';
import { InplaceImageDemo } from './demos/inplace-image.demo';
import { InplaceInputDemo } from './demos/inplace-input.demo';
import { InplaceLazyDemo } from './demos/inplace-lazy.demo';
import { InplaceAccessibilityDemo } from './demos/inplace-accessibility.demo';

import basicCode from './demos/inplace-basic.demo.html?raw';
import controlledCode from './demos/inplace-controlled.demo.html?raw';
import imageCode from './demos/inplace-image.demo.html?raw';
import inputCode from './demos/inplace-input.demo.html?raw';
import lazyCode from './demos/inplace-lazy.demo.html?raw';
import accessibilityCode from './demos/inplace-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/inplace.json';
import introContent from '../../../../content/docs/inplace-intro.txt?raw';
import basicContent from '../../../../content/docs/inplace-basic.txt?raw';
import controlledContent from '../../../../content/docs/inplace-controlled.txt?raw';
import imageContent from '../../../../content/docs/inplace-image.txt?raw';
import inputContent from '../../../../content/docs/inplace-input.txt?raw';
import lazyContent from '../../../../content/docs/inplace-lazy.txt?raw';
import accessibilityContent from '../../../../content/docs/inplace-accessibility.txt?raw';

const IMPORT_CODE = `import { InplaceComponent, InplaceContentDirective, InplaceDisplayDirective } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-controlled', label: 'Controlled' },
  { id: 'example-image', label: 'Image' },
  { id: 'example-input', label: 'Input' },
  { id: 'example-lazy', label: 'Lazy' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'Inplace — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'Inplace component docs: a click-to-edit toggle between a display button and its content, opened from code, with custom close controls, lazy content and keyboard support.',
    },
  ],
};

@Component({
  selector: 'app-docs-inplace',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    InplaceBasicDemo,
    InplaceControlledDemo,
    InplaceImageDemo,
    InplaceInputDemo,
    InplaceLazyDemo,
    InplaceAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="Inplace" slug="inplace" [examples]="examples">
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
      <div class="mt-4"><app-inplace-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-controlled"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Controlled
      </h2>
      <app-prose class="block" [content]="controlledContent" />
      <div class="mt-4"><app-inplace-controlled-demo /></div>
      <div class="mt-3"><app-code-block [code]="controlledCode" /></div>

      <h2
        id="example-image"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Image
      </h2>
      <app-prose class="block" [content]="imageContent" />
      <div class="mt-4"><app-inplace-image-demo /></div>
      <div class="mt-3"><app-code-block [code]="imageCode" /></div>

      <h2
        id="example-input"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Input
      </h2>
      <app-prose class="block" [content]="inputContent" />
      <div class="mt-4"><app-inplace-input-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputCode" /></div>

      <h2
        id="example-lazy"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Lazy
      </h2>
      <app-prose class="block" [content]="lazyContent" />
      <div class="mt-4"><app-inplace-lazy-demo /></div>
      <div class="mt-3"><app-code-block [code]="lazyCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-inplace-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsInplace {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly basicContent = basicContent;
  protected readonly controlledContent = controlledContent;
  protected readonly imageContent = imageContent;
  protected readonly inputContent = inputContent;
  protected readonly lazyContent = lazyContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly basicCode = basicCode;
  protected readonly controlledCode = controlledCode;
  protected readonly imageCode = imageCode;
  protected readonly inputCode = inputCode;
  protected readonly lazyCode = lazyCode;
  protected readonly accessibilityCode = accessibilityCode;
  protected readonly apiEntries = apiEntries as ApiEntry[];
}
