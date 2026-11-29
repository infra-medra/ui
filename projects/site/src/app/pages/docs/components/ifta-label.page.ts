import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { IftaLabelBasicDemo } from './demos/ifta-label-basic.demo';
import { IftaLabelInvalidDemo } from './demos/ifta-label-invalid.demo';
import { IftaLabelAccessibilityDemo } from './demos/ifta-label-accessibility.demo';

import iftaLabelBasicCode from './demos/ifta-label-basic.demo.html?raw';
import iftaLabelInvalidCode from './demos/ifta-label-invalid.demo.html?raw';
import iftaLabelAccessibilityCode from './demos/ifta-label-accessibility.demo.html?raw';

import apiEntries from '../../../../content/api/ifta-label.json';
import introContent from '../../../../content/docs/ifta-label-intro.txt?raw';
import basicContent from '../../../../content/docs/ifta-label-basic.txt?raw';
import invalidContent from '../../../../content/docs/ifta-label-invalid.txt?raw';
import accessibilityContent from '../../../../content/docs/ifta-label-accessibility.txt?raw';

const IMPORT_CODE = `import { IftaLabelComponent, IftaLabelTextDirective, InputTextDirective } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-invalid', label: 'Invalid' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'IftaLabel — MedraUi',
  meta: [
    {
      name: 'description',
      content: 'IftaLabel component docs: in-field top-aligned label wrapper with invalid state styling and accessible label association.',
    },
  ],
};

@Component({
  selector: 'app-docs-ifta-label',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    IftaLabelBasicDemo,
    IftaLabelInvalidDemo,
    IftaLabelAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="IftaLabel" slug="ifta-label" [examples]="examples">
      <app-prose class="mt-4 block" [content]="introContent" />

      <h2 class="mt-8 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Import</h2>
      <app-code-block [code]="importCode" />

      <h2 id="example-basic" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Basic</h2>
      <app-prose class="block" [content]="basicContent" />
      <div class="mt-4"><app-ifta-label-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="iftaLabelBasicCode" /></div>

      <h2 id="example-invalid" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Invalid</h2>
      <app-prose class="block" [content]="invalidContent" />
      <div class="mt-4"><app-ifta-label-invalid-demo /></div>
      <div class="mt-3"><app-code-block [code]="iftaLabelInvalidCode" /></div>

      <h2 id="example-accessibility" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Accessibility</h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-ifta-label-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="iftaLabelAccessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsIftaLabel {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly invalidContent = invalidContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly iftaLabelBasicCode = iftaLabelBasicCode;
  protected readonly iftaLabelInvalidCode = iftaLabelInvalidCode;
  protected readonly iftaLabelAccessibilityCode = iftaLabelAccessibilityCode;
}
