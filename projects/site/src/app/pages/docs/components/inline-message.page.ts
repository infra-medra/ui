import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { InlineMessageBasicDemo } from './demos/inline-message-basic.demo';
import { InlineMessageSeverityDemo } from './demos/inline-message-severity.demo';
import { InlineMessageIconDemo } from './demos/inline-message-icon.demo';
import { InlineMessageSizesDemo } from './demos/inline-message-sizes.demo';
import { InlineMessageFormDemo } from './demos/inline-message-form.demo';
import { InlineMessageAccessibilityDemo } from './demos/inline-message-accessibility.demo';

import basicCode from './demos/inline-message-basic.demo.html?raw';
import severityCode from './demos/inline-message-severity.demo.html?raw';
import iconCode from './demos/inline-message-icon.demo.html?raw';
import sizesCode from './demos/inline-message-sizes.demo.html?raw';
import formCode from './demos/inline-message-form.demo.html?raw';
import accessibilityCode from './demos/inline-message-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/inline-message.json';
import introContent from '../../../../content/docs/inline-message-intro.txt?raw';
import basicContent from '../../../../content/docs/inline-message-basic.txt?raw';
import severityContent from '../../../../content/docs/inline-message-severity.txt?raw';
import iconContent from '../../../../content/docs/inline-message-icon.txt?raw';
import sizesContent from '../../../../content/docs/inline-message-sizes.txt?raw';
import formContent from '../../../../content/docs/inline-message-form.txt?raw';
import accessibilityContent from '../../../../content/docs/inline-message-accessibility.txt?raw';

const IMPORT_CODE = `import { InlineMessageComponent } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-severity', label: 'Severity' },
  { id: 'example-icon', label: 'Icon' },
  { id: 'example-sizes', label: 'Sizes' },
  { id: 'example-form', label: 'Form' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'InlineMessage — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'InlineMessage component docs: a compact icon and text hint for form fields, with six severities, custom icons, sizes, wrapping form errors and accessibility guidance.',
    },
  ],
};

@Component({
  selector: 'app-docs-inline-message',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    InlineMessageBasicDemo,
    InlineMessageSeverityDemo,
    InlineMessageIconDemo,
    InlineMessageSizesDemo,
    InlineMessageFormDemo,
    InlineMessageAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="InlineMessage" slug="inline-message" [examples]="examples">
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
      <div class="mt-4"><app-inline-message-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-severity"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Severity
      </h2>
      <app-prose class="block" [content]="severityContent" />
      <div class="mt-4"><app-inline-message-severity-demo /></div>
      <div class="mt-3"><app-code-block [code]="severityCode" /></div>

      <h2
        id="example-icon"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Icon
      </h2>
      <app-prose class="block" [content]="iconContent" />
      <div class="mt-4"><app-inline-message-icon-demo /></div>
      <div class="mt-3"><app-code-block [code]="iconCode" /></div>

      <h2
        id="example-sizes"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Sizes
      </h2>
      <app-prose class="block" [content]="sizesContent" />
      <div class="mt-4"><app-inline-message-sizes-demo /></div>
      <div class="mt-3"><app-code-block [code]="sizesCode" /></div>

      <h2
        id="example-form"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Form
      </h2>
      <app-prose class="block" [content]="formContent" />
      <div class="mt-4"><app-inline-message-form-demo /></div>
      <div class="mt-3"><app-code-block [code]="formCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-inline-message-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsInlineMessage {
  protected readonly examples = EXAMPLES;
  protected readonly importCode = IMPORT_CODE;
  protected readonly introContent = introContent;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly basicCode = basicCode;
  protected readonly severityContent = severityContent;
  protected readonly severityCode = severityCode;
  protected readonly iconContent = iconContent;
  protected readonly iconCode = iconCode;
  protected readonly sizesContent = sizesContent;
  protected readonly sizesCode = sizesCode;
  protected readonly formContent = formContent;
  protected readonly formCode = formCode;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly accessibilityCode = accessibilityCode;
}
