import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { FloatLabelBasicDemo } from './demos/float-label-basic.demo';
import { FloatLabelVariantsDemo } from './demos/float-label-variants.demo';
import { FloatLabelInvalidDemo } from './demos/float-label-invalid.demo';
import { FloatLabelAccessibilityDemo } from './demos/float-label-accessibility.demo';

import floatLabelBasicCode from './demos/float-label-basic.demo.html?raw';
import floatLabelVariantsCode from './demos/float-label-variants.demo.html?raw';
import floatLabelInvalidCode from './demos/float-label-invalid.demo.html?raw';
import floatLabelAccessibilityCode from './demos/float-label-accessibility.demo.html?raw';

import apiEntries from '../../../../content/api/float-label.json';
import introContent from '../../../../content/docs/float-label-intro.txt?raw';
import basicContent from '../../../../content/docs/float-label-basic.txt?raw';
import variantsContent from '../../../../content/docs/float-label-variants.txt?raw';
import invalidContent from '../../../../content/docs/float-label-invalid.txt?raw';
import accessibilityContent from '../../../../content/docs/float-label-accessibility.txt?raw';

const IMPORT_CODE = `import { FloatLabelComponent, FloatLabelTextDirective, InputTextDirective } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-variants', label: 'Variants' },
  { id: 'example-invalid', label: 'Invalid' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'FloatLabel — MedraUi',
  meta: [
    {
      name: 'description',
      content: 'FloatLabel component docs: floating label wrapper with over, in, and on variants, invalid state, and accessible label association.',
    },
  ],
};

@Component({
  selector: 'app-docs-float-label',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    FloatLabelBasicDemo,
    FloatLabelVariantsDemo,
    FloatLabelInvalidDemo,
    FloatLabelAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="FloatLabel" slug="float-label" [examples]="examples">
      <app-prose class="mt-4 block" [content]="introContent" />

      <h2 class="mt-8 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Import</h2>
      <app-code-block [code]="importCode" />

      <h2 id="example-basic" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Basic</h2>
      <app-prose class="block" [content]="basicContent" />
      <div class="mt-4"><app-float-label-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="floatLabelBasicCode" /></div>

      <h2 id="example-variants" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Variants</h2>
      <app-prose class="block" [content]="variantsContent" />
      <div class="mt-4"><app-float-label-variants-demo /></div>
      <div class="mt-3"><app-code-block [code]="floatLabelVariantsCode" /></div>

      <h2 id="example-invalid" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Invalid</h2>
      <app-prose class="block" [content]="invalidContent" />
      <div class="mt-4"><app-float-label-invalid-demo /></div>
      <div class="mt-3"><app-code-block [code]="floatLabelInvalidCode" /></div>

      <h2 id="example-accessibility" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Accessibility</h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-float-label-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="floatLabelAccessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsFloatLabel {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly variantsContent = variantsContent;
  protected readonly invalidContent = invalidContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly floatLabelBasicCode = floatLabelBasicCode;
  protected readonly floatLabelVariantsCode = floatLabelVariantsCode;
  protected readonly floatLabelInvalidCode = floatLabelInvalidCode;
  protected readonly floatLabelAccessibilityCode = floatLabelAccessibilityCode;
}
