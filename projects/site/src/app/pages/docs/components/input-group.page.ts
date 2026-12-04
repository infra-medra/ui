import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { InputGroupBasicDemo } from './demos/input-group-basic.demo';
import { InputGroupMultipleDemo } from './demos/input-group-multiple.demo';
import { InputGroupButtonDemo } from './demos/input-group-button.demo';
import { InputGroupCheckboxDemo } from './demos/input-group-checkbox.demo';
import { InputGroupFloatLabelDemo } from './demos/input-group-float-label.demo';
import { InputGroupSizesDemo } from './demos/input-group-sizes.demo';
import { InputGroupAccessibilityDemo } from './demos/input-group-accessibility.demo';

import inputGroupBasicCode from './demos/input-group-basic.demo.html?raw';
import inputGroupMultipleCode from './demos/input-group-multiple.demo.html?raw';
import inputGroupButtonCode from './demos/input-group-button.demo.html?raw';
import inputGroupCheckboxCode from './demos/input-group-checkbox.demo.html?raw';
import inputGroupFloatLabelCode from './demos/input-group-float-label.demo.html?raw';
import inputGroupSizesCode from './demos/input-group-sizes.demo.html?raw';
import inputGroupAccessibilityCode from './demos/input-group-accessibility.demo.html?raw';

import apiEntries from '../../../../content/api/input-group.json';
import introContent from '../../../../content/docs/input-group-intro.txt?raw';
import basicContent from '../../../../content/docs/input-group-basic.txt?raw';
import multipleContent from '../../../../content/docs/input-group-multiple.txt?raw';
import buttonContent from '../../../../content/docs/input-group-button.txt?raw';
import checkboxContent from '../../../../content/docs/input-group-checkbox.txt?raw';
import floatLabelContent from '../../../../content/docs/input-group-float-label.txt?raw';
import sizesContent from '../../../../content/docs/input-group-sizes.txt?raw';
import accessibilityContent from '../../../../content/docs/input-group-accessibility.txt?raw';

const IMPORT_CODE = `import { InputGroupAddonDirective, InputGroupComponent, InputTextDirective } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-multiple', label: 'Multiple' },
  { id: 'example-button', label: 'Button' },
  { id: 'example-checkbox', label: 'Checkbox & Radio' },
  { id: 'example-float-label', label: 'Float Label' },
  { id: 'example-sizes', label: 'Sizes' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'InputGroup — MedraUi',
  meta: [
    {
      name: 'description',
      content: 'InputGroup component docs: join inputs with text addons, buttons, checkboxes, float labels, and aligned sizes.',
    },
  ],
};

@Component({
  selector: 'app-docs-input-group',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    InputGroupBasicDemo,
    InputGroupMultipleDemo,
    InputGroupButtonDemo,
    InputGroupCheckboxDemo,
    InputGroupFloatLabelDemo,
    InputGroupSizesDemo,
    InputGroupAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="InputGroup" slug="input-group" [examples]="examples">
      <app-prose class="mt-4 block" [content]="introContent" />

      <h2 class="mt-8 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Import</h2>
      <app-code-block [code]="importCode" />

      <h2 id="example-basic" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Basic</h2>
      <app-prose class="block" [content]="basicContent" />
      <div class="mt-4"><app-input-group-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputGroupBasicCode" /></div>

      <h2 id="example-multiple" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Multiple</h2>
      <app-prose class="block" [content]="multipleContent" />
      <div class="mt-4"><app-input-group-multiple-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputGroupMultipleCode" /></div>

      <h2 id="example-button" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Button</h2>
      <app-prose class="block" [content]="buttonContent" />
      <div class="mt-4"><app-input-group-button-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputGroupButtonCode" /></div>

      <h2 id="example-checkbox" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Checkbox &amp; Radio</h2>
      <app-prose class="block" [content]="checkboxContent" />
      <div class="mt-4"><app-input-group-checkbox-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputGroupCheckboxCode" /></div>

      <h2 id="example-float-label" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Float Label</h2>
      <app-prose class="block" [content]="floatLabelContent" />
      <div class="mt-4"><app-input-group-float-label-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputGroupFloatLabelCode" /></div>

      <h2 id="example-sizes" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Sizes</h2>
      <app-prose class="block" [content]="sizesContent" />
      <div class="mt-4"><app-input-group-sizes-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputGroupSizesCode" /></div>

      <h2 id="example-accessibility" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Accessibility</h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-input-group-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputGroupAccessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsInputGroup {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly multipleContent = multipleContent;
  protected readonly buttonContent = buttonContent;
  protected readonly checkboxContent = checkboxContent;
  protected readonly floatLabelContent = floatLabelContent;
  protected readonly sizesContent = sizesContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly inputGroupBasicCode = inputGroupBasicCode;
  protected readonly inputGroupMultipleCode = inputGroupMultipleCode;
  protected readonly inputGroupButtonCode = inputGroupButtonCode;
  protected readonly inputGroupCheckboxCode = inputGroupCheckboxCode;
  protected readonly inputGroupFloatLabelCode = inputGroupFloatLabelCode;
  protected readonly inputGroupSizesCode = inputGroupSizesCode;
  protected readonly inputGroupAccessibilityCode = inputGroupAccessibilityCode;
}
