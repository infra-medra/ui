import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { CardBasicDemo } from './demos/card-basic.demo';
import { CardFooterDemo } from './demos/card-footer.demo';
import { CardFormDemo } from './demos/card-form.demo';
import { CardAdvancedDemo } from './demos/card-advanced.demo';
import { CardAccessibilityDemo } from './demos/card-accessibility.demo';

import basicCode from './demos/card-basic.demo.html?raw';
import footerCode from './demos/card-footer.demo.html?raw';
import formCode from './demos/card-form.demo.html?raw';
import advancedCode from './demos/card-advanced.demo.html?raw';
import accessibilityCode from './demos/card-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/card.json';
import introContent from '../../../../content/docs/card-intro.txt?raw';
import basicContent from '../../../../content/docs/card-basic.txt?raw';
import footerContent from '../../../../content/docs/card-footer.txt?raw';
import formContent from '../../../../content/docs/card-form.txt?raw';
import advancedContent from '../../../../content/docs/card-advanced.txt?raw';
import accessibilityContent from '../../../../content/docs/card-accessibility.txt?raw';

const IMPORT_CODE = `import {
  CardComponent,
  CardFooterDirective,
  CardHeaderDirective,
  CardSubtitleDirective,
  CardTitleDirective,
} from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-footer', label: 'Footer' },
  { id: 'example-form', label: 'Form' },
  { id: 'example-advanced', label: 'Advanced' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'Card — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'Card component docs: a container with a title, a body, a header banner and a footer, with rich titles, per-region classes, heading levels and accessible regions.',
    },
  ],
};

@Component({
  selector: 'app-docs-card',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    CardBasicDemo,
    CardFooterDemo,
    CardFormDemo,
    CardAdvancedDemo,
    CardAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="Card" slug="card" [examples]="examples">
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
      <div class="mt-4"><app-card-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-footer"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Footer
      </h2>
      <app-prose class="block" [content]="footerContent" />
      <div class="mt-4"><app-card-footer-demo /></div>
      <div class="mt-3"><app-code-block [code]="footerCode" /></div>

      <h2
        id="example-form"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Form
      </h2>
      <app-prose class="block" [content]="formContent" />
      <div class="mt-4"><app-card-form-demo /></div>
      <div class="mt-3"><app-code-block [code]="formCode" /></div>

      <h2
        id="example-advanced"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Advanced
      </h2>
      <app-prose class="block" [content]="advancedContent" />
      <div class="mt-4"><app-card-advanced-demo /></div>
      <div class="mt-3"><app-code-block [code]="advancedCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-card-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsCard {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly basicContent = basicContent;
  protected readonly footerContent = footerContent;
  protected readonly formContent = formContent;
  protected readonly advancedContent = advancedContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly basicCode = basicCode;
  protected readonly footerCode = footerCode;
  protected readonly formCode = formCode;
  protected readonly advancedCode = advancedCode;
  protected readonly accessibilityCode = accessibilityCode;
  protected readonly apiEntries = apiEntries as ApiEntry[];
}
