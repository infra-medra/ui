import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { SplitButtonBasicDemo } from './demos/split-button-basic.demo';
import { SplitButtonIconsDemo } from './demos/split-button-icons.demo';
import { SplitButtonSeverityDemo } from './demos/split-button-severity.demo';
import { SplitButtonDisabledDemo } from './demos/split-button-disabled.demo';
import { SplitButtonRoundedDemo } from './demos/split-button-rounded.demo';
import { SplitButtonTextDemo } from './demos/split-button-text.demo';
import { SplitButtonOutlinedDemo } from './demos/split-button-outlined.demo';
import { SplitButtonSizesDemo } from './demos/split-button-sizes.demo';
import { SplitButtonTemplateDemo } from './demos/split-button-template.demo';
import { SplitButtonAccessibilityDemo } from './demos/split-button-accessibility.demo';

import splitButtonBasicCode from './demos/split-button-basic.demo.html?raw';
import splitButtonIconsCode from './demos/split-button-icons.demo.html?raw';
import splitButtonSeverityCode from './demos/split-button-severity.demo.html?raw';
import splitButtonDisabledCode from './demos/split-button-disabled.demo.html?raw';
import splitButtonRoundedCode from './demos/split-button-rounded.demo.html?raw';
import splitButtonTextCode from './demos/split-button-text.demo.html?raw';
import splitButtonOutlinedCode from './demos/split-button-outlined.demo.html?raw';
import splitButtonSizesCode from './demos/split-button-sizes.demo.html?raw';
import splitButtonTemplateCode from './demos/split-button-template.demo.html?raw';
import splitButtonAccessibilityCode from './demos/split-button-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/split-button.json';
import introContent from '../../../../content/docs/split-button-intro.txt?raw';
import basicContent from '../../../../content/docs/split-button-basic.txt?raw';
import iconsContent from '../../../../content/docs/split-button-icons.txt?raw';
import severityContent from '../../../../content/docs/split-button-severity.txt?raw';
import disabledContent from '../../../../content/docs/split-button-disabled.txt?raw';
import roundedContent from '../../../../content/docs/split-button-rounded.txt?raw';
import textContent from '../../../../content/docs/split-button-text.txt?raw';
import outlinedContent from '../../../../content/docs/split-button-outlined.txt?raw';
import sizesContent from '../../../../content/docs/split-button-sizes.txt?raw';
import templateContent from '../../../../content/docs/split-button-template.txt?raw';
import accessibilityContent from '../../../../content/docs/split-button-accessibility.txt?raw';

const IMPORT_CODE = `import { SplitButtonComponent, type MenuItem } from '@medra.dev/ui';`;

export const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-icons', label: 'Icons' },
  { id: 'example-severity', label: 'Severity' },
  { id: 'example-disabled', label: 'Disabled' },
  { id: 'example-rounded', label: 'Rounded' },
  { id: 'example-text', label: 'Text' },
  { id: 'example-outlined', label: 'Outlined' },
  { id: 'example-sizes', label: 'Sizes' },
  { id: 'example-template', label: 'Template' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'SplitButton — MedraUi',
  meta: [
    {
      name: 'description',
      content: 'SplitButton component docs: a primary action fused to a dropdown of related actions, with live examples and the full API reference.',
    },
  ],
};

@Component({
  selector: 'app-docs-split-button',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    SplitButtonBasicDemo,
    SplitButtonIconsDemo,
    SplitButtonSeverityDemo,
    SplitButtonDisabledDemo,
    SplitButtonRoundedDemo,
    SplitButtonTextDemo,
    SplitButtonOutlinedDemo,
    SplitButtonSizesDemo,
    SplitButtonTemplateDemo,
    SplitButtonAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="SplitButton" slug="split-button" [examples]="examples">
      <app-prose class="mt-4 block" [content]="introContent" />

      <h2 class="mt-8 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Import</h2>
      <app-code-block [code]="importCode" />

      <h2 id="example-basic" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Basic</h2>
      <app-prose class="mb-3 block" [content]="basicContent" />
      <div class="mt-4"><app-split-button-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="splitButtonBasicCode" /></div>

      <h2 id="example-icons" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Icons</h2>
      <app-prose class="mb-3 block" [content]="iconsContent" />
      <div class="mt-4"><app-split-button-icons-demo /></div>
      <div class="mt-3"><app-code-block [code]="splitButtonIconsCode" /></div>

      <h2 id="example-severity" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Severity</h2>
      <app-prose class="mb-3 block" [content]="severityContent" />
      <div class="mt-4"><app-split-button-severity-demo /></div>
      <div class="mt-3"><app-code-block [code]="splitButtonSeverityCode" /></div>

      <h2 id="example-disabled" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Disabled</h2>
      <app-prose class="mb-3 block" [content]="disabledContent" />
      <div class="mt-4"><app-split-button-disabled-demo /></div>
      <div class="mt-3"><app-code-block [code]="splitButtonDisabledCode" /></div>

      <h2 id="example-rounded" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Rounded</h2>
      <app-prose class="mb-3 block" [content]="roundedContent" />
      <div class="mt-4"><app-split-button-rounded-demo /></div>
      <div class="mt-3"><app-code-block [code]="splitButtonRoundedCode" /></div>

      <h2 id="example-text" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Text</h2>
      <app-prose class="mb-3 block" [content]="textContent" />
      <div class="mt-4"><app-split-button-text-demo /></div>
      <div class="mt-3"><app-code-block [code]="splitButtonTextCode" /></div>

      <h2 id="example-outlined" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Outlined</h2>
      <app-prose class="mb-3 block" [content]="outlinedContent" />
      <div class="mt-4"><app-split-button-outlined-demo /></div>
      <div class="mt-3"><app-code-block [code]="splitButtonOutlinedCode" /></div>

      <h2 id="example-sizes" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Sizes</h2>
      <app-prose class="mb-3 block" [content]="sizesContent" />
      <div class="mt-4"><app-split-button-sizes-demo /></div>
      <div class="mt-3"><app-code-block [code]="splitButtonSizesCode" /></div>

      <h2 id="example-template" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Template</h2>
      <app-prose class="mb-3 block" [content]="templateContent" />
      <div class="mt-4"><app-split-button-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="splitButtonTemplateCode" /></div>

      <h2 id="example-accessibility" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Accessibility</h2>
      <app-prose class="mb-3 block" [content]="accessibilityContent" />
      <div class="mt-4"><app-split-button-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="splitButtonAccessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsSplitButton {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly iconsContent = iconsContent;
  protected readonly severityContent = severityContent;
  protected readonly disabledContent = disabledContent;
  protected readonly roundedContent = roundedContent;
  protected readonly textContent = textContent;
  protected readonly outlinedContent = outlinedContent;
  protected readonly sizesContent = sizesContent;
  protected readonly templateContent = templateContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly splitButtonBasicCode = splitButtonBasicCode;
  protected readonly splitButtonIconsCode = splitButtonIconsCode;
  protected readonly splitButtonSeverityCode = splitButtonSeverityCode;
  protected readonly splitButtonDisabledCode = splitButtonDisabledCode;
  protected readonly splitButtonRoundedCode = splitButtonRoundedCode;
  protected readonly splitButtonTextCode = splitButtonTextCode;
  protected readonly splitButtonOutlinedCode = splitButtonOutlinedCode;
  protected readonly splitButtonSizesCode = splitButtonSizesCode;
  protected readonly splitButtonTemplateCode = splitButtonTemplateCode;
  protected readonly splitButtonAccessibilityCode = splitButtonAccessibilityCode;
}
