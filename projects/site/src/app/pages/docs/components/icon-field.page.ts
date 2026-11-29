import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { IconFieldBasicDemo } from './demos/icon-field-basic.demo';
import { IconFieldSizesDemo } from './demos/icon-field-sizes.demo';
import { IconFieldFloatLabelDemo } from './demos/icon-field-float-label.demo';
import { IconFieldAccessibilityDemo } from './demos/icon-field-accessibility.demo';

import iconFieldBasicCode from './demos/icon-field-basic.demo.html?raw';
import iconFieldSizesCode from './demos/icon-field-sizes.demo.html?raw';
import iconFieldFloatLabelCode from './demos/icon-field-float-label.demo.html?raw';
import iconFieldAccessibilityCode from './demos/icon-field-accessibility.demo.html?raw';

import apiEntries from '../../../../content/api/icon-field.json';
import introContent from '../../../../content/docs/icon-field-intro.txt?raw';
import basicContent from '../../../../content/docs/icon-field-basic.txt?raw';
import sizesContent from '../../../../content/docs/icon-field-sizes.txt?raw';
import floatLabelContent from '../../../../content/docs/icon-field-float-label.txt?raw';
import accessibilityContent from '../../../../content/docs/icon-field-accessibility.txt?raw';

const IMPORT_CODE = `import { IconComponent, IconFieldComponent, IconFieldIconDirective, InputTextDirective } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-sizes', label: 'Sizes' },
  { id: 'example-float-label', label: 'Float Label' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'IconField — MedraUi',
  meta: [
    {
      name: 'description',
      content: 'IconField component docs: overlay leading or trailing icons on inputs with sizes, float-label composition, and accessibility.',
    },
  ],
};

@Component({
  selector: 'app-docs-icon-field',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    IconFieldBasicDemo,
    IconFieldSizesDemo,
    IconFieldFloatLabelDemo,
    IconFieldAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="IconField" slug="icon-field" [examples]="examples">
      <app-prose class="mt-4 block" [content]="introContent" />

      <h2 class="mt-8 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Import</h2>
      <app-code-block [code]="importCode" />

      <h2 id="example-basic" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Basic</h2>
      <app-prose class="block" [content]="basicContent" />
      <div class="mt-4"><app-icon-field-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="iconFieldBasicCode" /></div>

      <h2 id="example-sizes" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Sizes</h2>
      <app-prose class="block" [content]="sizesContent" />
      <div class="mt-4"><app-icon-field-sizes-demo /></div>
      <div class="mt-3"><app-code-block [code]="iconFieldSizesCode" /></div>

      <h2 id="example-float-label" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Float Label</h2>
      <app-prose class="block" [content]="floatLabelContent" />
      <div class="mt-4"><app-icon-field-float-label-demo /></div>
      <div class="mt-3"><app-code-block [code]="iconFieldFloatLabelCode" /></div>

      <h2 id="example-accessibility" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Accessibility</h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-icon-field-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="iconFieldAccessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsIconField {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly sizesContent = sizesContent;
  protected readonly floatLabelContent = floatLabelContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly iconFieldBasicCode = iconFieldBasicCode;
  protected readonly iconFieldSizesCode = iconFieldSizesCode;
  protected readonly iconFieldFloatLabelCode = iconFieldFloatLabelCode;
  protected readonly iconFieldAccessibilityCode = iconFieldAccessibilityCode;
}
