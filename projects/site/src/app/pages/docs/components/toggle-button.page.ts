import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { ToggleButtonBasicDemo } from './demos/toggle-button-basic.demo';
import { ToggleButtonCustomizedDemo } from './demos/toggle-button-customized.demo';
import { ToggleButtonSizesDemo } from './demos/toggle-button-sizes.demo';
import { ToggleButtonInvalidDemo } from './demos/toggle-button-invalid.demo';
import { ToggleButtonDisabledDemo } from './demos/toggle-button-disabled.demo';
import { ToggleButtonReadonlyDemo } from './demos/toggle-button-readonly.demo';
import { ToggleButtonSignalFormsDemo } from './demos/toggle-button-signal-forms.demo';
import { ToggleButtonTemplateDrivenDemo } from './demos/toggle-button-template-driven.demo';
import { ToggleButtonReactiveFormsDemo } from './demos/toggle-button-reactive-forms.demo';
import { ToggleButtonAccessibilityDemo } from './demos/toggle-button-accessibility.demo';

import toggleButtonBasicCode from './demos/toggle-button-basic.demo.html?raw';
import toggleButtonCustomizedCode from './demos/toggle-button-customized.demo.html?raw';
import toggleButtonSizesCode from './demos/toggle-button-sizes.demo.html?raw';
import toggleButtonInvalidCode from './demos/toggle-button-invalid.demo.html?raw';
import toggleButtonDisabledCode from './demos/toggle-button-disabled.demo.html?raw';
import toggleButtonReadonlyCode from './demos/toggle-button-readonly.demo.html?raw';
import toggleButtonSignalFormsCode from './demos/toggle-button-signal-forms.demo.html?raw';
import toggleButtonTemplateDrivenCode from './demos/toggle-button-template-driven.demo.html?raw';
import toggleButtonReactiveFormsCode from './demos/toggle-button-reactive-forms.demo.html?raw';
import toggleButtonAccessibilityCode from './demos/toggle-button-accessibility.demo.html?raw';

import apiEntries from '../../../../content/api/toggle-button.json';
import introContent from '../../../../content/docs/toggle-button-intro.txt?raw';
import basicContent from '../../../../content/docs/toggle-button-basic.txt?raw';
import customizedContent from '../../../../content/docs/toggle-button-customized.txt?raw';
import sizesContent from '../../../../content/docs/toggle-button-sizes.txt?raw';
import invalidContent from '../../../../content/docs/toggle-button-invalid.txt?raw';
import disabledContent from '../../../../content/docs/toggle-button-disabled.txt?raw';
import readonlyContent from '../../../../content/docs/toggle-button-readonly.txt?raw';
import signalFormsContent from '../../../../content/docs/toggle-button-signal-forms.txt?raw';
import templateDrivenContent from '../../../../content/docs/toggle-button-template-driven.txt?raw';
import reactiveFormsContent from '../../../../content/docs/toggle-button-reactive-forms.txt?raw';
import accessibilityContent from '../../../../content/docs/toggle-button-accessibility.txt?raw';

const IMPORT_CODE = `import { ToggleButtonComponent } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-customized', label: 'Customized' },
  { id: 'example-sizes', label: 'Sizes' },
  { id: 'example-invalid', label: 'Invalid' },
  { id: 'example-disabled', label: 'Disabled' },
  { id: 'example-readonly', label: 'ReadOnly' },
  { id: 'example-signal-forms', label: 'Signal Forms' },
  { id: 'example-template-driven', label: 'Template Driven' },
  { id: 'example-reactive-forms', label: 'Reactive Forms' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'ToggleButton — MedraUi',
  meta: [
    {
      name: 'description',
      content: 'ToggleButton component docs: two-state pressed button with custom labels, icons, sizes, read-only/disabled states, and full Angular forms support.',
    },
  ],
};

@Component({
  selector: 'app-docs-toggle-button',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    ToggleButtonBasicDemo,
    ToggleButtonCustomizedDemo,
    ToggleButtonSizesDemo,
    ToggleButtonInvalidDemo,
    ToggleButtonDisabledDemo,
    ToggleButtonReadonlyDemo,
    ToggleButtonSignalFormsDemo,
    ToggleButtonTemplateDrivenDemo,
    ToggleButtonReactiveFormsDemo,
    ToggleButtonAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="ToggleButton" slug="toggle-button" [examples]="examples">
      <app-prose class="mt-4 block" [content]="introContent" />

      <h2 class="mt-8 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Import</h2>
      <app-code-block [code]="importCode" />

      <h2 id="example-basic" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Basic</h2>
      <app-prose class="block" [content]="basicContent" />
      <div class="mt-4"><app-toggle-button-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="toggleButtonBasicCode" /></div>

      <h2 id="example-customized" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Customized</h2>
      <app-prose class="block" [content]="customizedContent" />
      <div class="mt-4"><app-toggle-button-customized-demo /></div>
      <div class="mt-3"><app-code-block [code]="toggleButtonCustomizedCode" /></div>

      <h2 id="example-sizes" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Sizes</h2>
      <app-prose class="block" [content]="sizesContent" />
      <div class="mt-4"><app-toggle-button-sizes-demo /></div>
      <div class="mt-3"><app-code-block [code]="toggleButtonSizesCode" /></div>

      <h2 id="example-invalid" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Invalid</h2>
      <app-prose class="block" [content]="invalidContent" />
      <div class="mt-4"><app-toggle-button-invalid-demo /></div>
      <div class="mt-3"><app-code-block [code]="toggleButtonInvalidCode" /></div>

      <h2 id="example-disabled" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Disabled</h2>
      <app-prose class="block" [content]="disabledContent" />
      <div class="mt-4"><app-toggle-button-disabled-demo /></div>
      <div class="mt-3"><app-code-block [code]="toggleButtonDisabledCode" /></div>

      <h2 id="example-readonly" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">ReadOnly</h2>
      <app-prose class="block" [content]="readonlyContent" />
      <div class="mt-4"><app-toggle-button-readonly-demo /></div>
      <div class="mt-3"><app-code-block [code]="toggleButtonReadonlyCode" /></div>

      <h2 id="example-signal-forms" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Signal Forms</h2>
      <app-prose class="block" [content]="signalFormsContent" />
      <div class="mt-4"><app-toggle-button-signal-forms-demo /></div>
      <div class="mt-3"><app-code-block [code]="toggleButtonSignalFormsCode" /></div>

      <h2 id="example-template-driven" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Template Driven</h2>
      <app-prose class="block" [content]="templateDrivenContent" />
      <div class="mt-4"><app-toggle-button-template-driven-demo /></div>
      <div class="mt-3"><app-code-block [code]="toggleButtonTemplateDrivenCode" /></div>

      <h2 id="example-reactive-forms" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Reactive Forms</h2>
      <app-prose class="block" [content]="reactiveFormsContent" />
      <div class="mt-4"><app-toggle-button-reactive-forms-demo /></div>
      <div class="mt-3"><app-code-block [code]="toggleButtonReactiveFormsCode" /></div>

      <h2 id="example-accessibility" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Accessibility</h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-toggle-button-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="toggleButtonAccessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsToggleButton {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly customizedContent = customizedContent;
  protected readonly sizesContent = sizesContent;
  protected readonly invalidContent = invalidContent;
  protected readonly disabledContent = disabledContent;
  protected readonly readonlyContent = readonlyContent;
  protected readonly signalFormsContent = signalFormsContent;
  protected readonly templateDrivenContent = templateDrivenContent;
  protected readonly reactiveFormsContent = reactiveFormsContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly toggleButtonBasicCode = toggleButtonBasicCode;
  protected readonly toggleButtonCustomizedCode = toggleButtonCustomizedCode;
  protected readonly toggleButtonSizesCode = toggleButtonSizesCode;
  protected readonly toggleButtonInvalidCode = toggleButtonInvalidCode;
  protected readonly toggleButtonDisabledCode = toggleButtonDisabledCode;
  protected readonly toggleButtonReadonlyCode = toggleButtonReadonlyCode;
  protected readonly toggleButtonSignalFormsCode = toggleButtonSignalFormsCode;
  protected readonly toggleButtonTemplateDrivenCode = toggleButtonTemplateDrivenCode;
  protected readonly toggleButtonReactiveFormsCode = toggleButtonReactiveFormsCode;
  protected readonly toggleButtonAccessibilityCode = toggleButtonAccessibilityCode;
}
