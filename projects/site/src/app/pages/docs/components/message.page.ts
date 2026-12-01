import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { MessageBasicDemo } from './demos/message-basic.demo';
import { MessageSeverityDemo } from './demos/message-severity.demo';
import { MessageVariantDemo } from './demos/message-variant.demo';
import { MessageIconDemo } from './demos/message-icon.demo';
import { MessageClosableDemo } from './demos/message-closable.demo';
import { MessageLifeDemo } from './demos/message-life.demo';
import { MessageSizesDemo } from './demos/message-sizes.demo';
import { MessageFormDemo } from './demos/message-form.demo';
import { MessageAccessibilityDemo } from './demos/message-accessibility.demo';

import basicCode from './demos/message-basic.demo.html?raw';
import severityCode from './demos/message-severity.demo.html?raw';
import variantCode from './demos/message-variant.demo.html?raw';
import iconCode from './demos/message-icon.demo.html?raw';
import closableCode from './demos/message-closable.demo.html?raw';
import lifeCode from './demos/message-life.demo.html?raw';
import sizesCode from './demos/message-sizes.demo.html?raw';
import formCode from './demos/message-form.demo.html?raw';
import accessibilityCode from './demos/message-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/message.json';
import introContent from '../../../../content/docs/message-intro.txt?raw';
import basicContent from '../../../../content/docs/message-basic.txt?raw';
import severityContent from '../../../../content/docs/message-severity.txt?raw';
import variantContent from '../../../../content/docs/message-variant.txt?raw';
import iconContent from '../../../../content/docs/message-icon.txt?raw';
import closableContent from '../../../../content/docs/message-closable.txt?raw';
import lifeContent from '../../../../content/docs/message-life.txt?raw';
import sizesContent from '../../../../content/docs/message-sizes.txt?raw';
import formContent from '../../../../content/docs/message-form.txt?raw';
import accessibilityContent from '../../../../content/docs/message-accessibility.txt?raw';

const IMPORT_CODE = `import { MessageComponent, type MessageSeverity, type MessageVariant } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-severity', label: 'Severity' },
  { id: 'example-variant', label: 'Variant' },
  { id: 'example-icon', label: 'Icon' },
  { id: 'example-closable', label: 'Closable' },
  { id: 'example-life', label: 'Life' },
  { id: 'example-sizes', label: 'Sizes' },
  { id: 'example-form', label: 'Form' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'Message — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'Message component docs: inline status messages with six severities, outlined and simple variants, custom icons, closing, auto-closing, sizes, form validation and accessibility guidance.',
    },
  ],
};

@Component({
  selector: 'app-docs-message',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    MessageBasicDemo,
    MessageSeverityDemo,
    MessageVariantDemo,
    MessageIconDemo,
    MessageClosableDemo,
    MessageLifeDemo,
    MessageSizesDemo,
    MessageFormDemo,
    MessageAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="Message" slug="message" [examples]="examples">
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
      <div class="mt-4"><app-message-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-severity"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Severity
      </h2>
      <app-prose class="block" [content]="severityContent" />
      <div class="mt-4"><app-message-severity-demo /></div>
      <div class="mt-3"><app-code-block [code]="severityCode" /></div>

      <h2
        id="example-variant"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Variant
      </h2>
      <app-prose class="block" [content]="variantContent" />
      <div class="mt-4"><app-message-variant-demo /></div>
      <div class="mt-3"><app-code-block [code]="variantCode" /></div>

      <h2
        id="example-icon"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Icon
      </h2>
      <app-prose class="block" [content]="iconContent" />
      <div class="mt-4"><app-message-icon-demo /></div>
      <div class="mt-3"><app-code-block [code]="iconCode" /></div>

      <h2
        id="example-closable"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Closable
      </h2>
      <app-prose class="block" [content]="closableContent" />
      <div class="mt-4"><app-message-closable-demo /></div>
      <div class="mt-3"><app-code-block [code]="closableCode" /></div>

      <h2
        id="example-life"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Life
      </h2>
      <app-prose class="block" [content]="lifeContent" />
      <div class="mt-4"><app-message-life-demo /></div>
      <div class="mt-3"><app-code-block [code]="lifeCode" /></div>

      <h2
        id="example-sizes"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Sizes
      </h2>
      <app-prose class="block" [content]="sizesContent" />
      <div class="mt-4"><app-message-sizes-demo /></div>
      <div class="mt-3"><app-code-block [code]="sizesCode" /></div>

      <h2
        id="example-form"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Form
      </h2>
      <app-prose class="block" [content]="formContent" />
      <div class="mt-4"><app-message-form-demo /></div>
      <div class="mt-3"><app-code-block [code]="formCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-message-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsMessage {
  protected readonly examples = EXAMPLES;
  protected readonly importCode = IMPORT_CODE;
  protected readonly introContent = introContent;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly basicCode = basicCode;
  protected readonly severityContent = severityContent;
  protected readonly severityCode = severityCode;
  protected readonly variantContent = variantContent;
  protected readonly variantCode = variantCode;
  protected readonly iconContent = iconContent;
  protected readonly iconCode = iconCode;
  protected readonly closableContent = closableContent;
  protected readonly closableCode = closableCode;
  protected readonly lifeContent = lifeContent;
  protected readonly lifeCode = lifeCode;
  protected readonly sizesContent = sizesContent;
  protected readonly sizesCode = sizesCode;
  protected readonly formContent = formContent;
  protected readonly formCode = formCode;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly accessibilityCode = accessibilityCode;
}
