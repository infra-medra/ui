import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { DividerBasicDemo } from './demos/divider-basic.demo';
import { DividerVerticalDemo } from './demos/divider-vertical.demo';
import { DividerTypeDemo } from './demos/divider-type.demo';
import { DividerContentDemo } from './demos/divider-content.demo';
import { DividerCustomDemo } from './demos/divider-custom.demo';
import { DividerAccessibilityDemo } from './demos/divider-accessibility.demo';

import basicCode from './demos/divider-basic.demo.html?raw';
import verticalCode from './demos/divider-vertical.demo.html?raw';
import typeCode from './demos/divider-type.demo.html?raw';
import contentCode from './demos/divider-content.demo.html?raw';
import customCode from './demos/divider-custom.demo.html?raw';
import accessibilityCode from './demos/divider-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/divider.json';
import introContent from '../../../../content/docs/divider-intro.txt?raw';
import basicContent from '../../../../content/docs/divider-basic.txt?raw';
import verticalContent from '../../../../content/docs/divider-vertical.txt?raw';
import typeContent from '../../../../content/docs/divider-type.txt?raw';
import contentContent from '../../../../content/docs/divider-content.txt?raw';
import customContent from '../../../../content/docs/divider-custom.txt?raw';
import accessibilityContent from '../../../../content/docs/divider-accessibility.txt?raw';

const IMPORT_CODE = `import { DividerComponent } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-vertical', label: 'Vertical' },
  { id: 'example-type', label: 'Type' },
  { id: 'example-content', label: 'Content' },
  { id: 'example-custom', label: 'Custom' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'Divider — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'Divider component docs: horizontal and vertical separator lines, solid, dashed and dotted styles, labels aligned along the line, a custom color and accessibility.',
    },
  ],
};

@Component({
  selector: 'app-docs-divider',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    DividerBasicDemo,
    DividerVerticalDemo,
    DividerTypeDemo,
    DividerContentDemo,
    DividerCustomDemo,
    DividerAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="Divider" slug="divider" [examples]="examples">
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
      <div class="mt-4"><app-divider-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-vertical"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Vertical
      </h2>
      <app-prose class="block" [content]="verticalContent" />
      <div class="mt-4"><app-divider-vertical-demo /></div>
      <div class="mt-3"><app-code-block [code]="verticalCode" /></div>

      <h2
        id="example-type"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Type
      </h2>
      <app-prose class="block" [content]="typeContent" />
      <div class="mt-4"><app-divider-type-demo /></div>
      <div class="mt-3"><app-code-block [code]="typeCode" /></div>

      <h2
        id="example-content"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Content
      </h2>
      <app-prose class="block" [content]="contentContent" />
      <div class="mt-4"><app-divider-content-demo /></div>
      <div class="mt-3"><app-code-block [code]="contentCode" /></div>

      <h2
        id="example-custom"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Custom
      </h2>
      <app-prose class="block" [content]="customContent" />
      <div class="mt-4"><app-divider-custom-demo /></div>
      <div class="mt-3"><app-code-block [code]="customCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-divider-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsDivider {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly basicContent = basicContent;
  protected readonly verticalContent = verticalContent;
  protected readonly typeContent = typeContent;
  protected readonly contentContent = contentContent;
  protected readonly customContent = customContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly basicCode = basicCode;
  protected readonly verticalCode = verticalCode;
  protected readonly typeCode = typeCode;
  protected readonly contentCode = contentCode;
  protected readonly customCode = customCode;
  protected readonly accessibilityCode = accessibilityCode;
  protected readonly apiEntries = apiEntries as ApiEntry[];
}
