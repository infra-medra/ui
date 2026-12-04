import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { InputChipsBasicDemo } from './demos/input-chips-basic.demo';
import { InputChipsSeparatorDemo } from './demos/input-chips-separator.demo';
import { InputChipsMaxDemo } from './demos/input-chips-max.demo';
import { InputChipsAllowDuplicatesDemo } from './demos/input-chips-allow-duplicates.demo';
import { InputChipsAddOnTabDemo } from './demos/input-chips-add-on-tab.demo';
import { InputChipsSizesDemo } from './demos/input-chips-sizes.demo';
import { InputChipsInvalidDemo } from './demos/input-chips-invalid.demo';
import { InputChipsDisabledDemo } from './demos/input-chips-disabled.demo';
import { InputChipsSignalFormsDemo } from './demos/input-chips-signal-forms.demo';
import { InputChipsTemplateDrivenDemo } from './demos/input-chips-template-driven.demo';
import { InputChipsReactiveFormsDemo } from './demos/input-chips-reactive-forms.demo';
import { InputChipsAccessibilityDemo } from './demos/input-chips-accessibility.demo';

import inputChipsBasicCode from './demos/input-chips-basic.demo.html?raw';
import inputChipsSeparatorCode from './demos/input-chips-separator.demo.html?raw';
import inputChipsMaxCode from './demos/input-chips-max.demo.html?raw';
import inputChipsAllowDuplicatesCode from './demos/input-chips-allow-duplicates.demo.html?raw';
import inputChipsAddOnTabCode from './demos/input-chips-add-on-tab.demo.html?raw';
import inputChipsSizesCode from './demos/input-chips-sizes.demo.html?raw';
import inputChipsInvalidCode from './demos/input-chips-invalid.demo.html?raw';
import inputChipsDisabledCode from './demos/input-chips-disabled.demo.html?raw';
import inputChipsSignalFormsCode from './demos/input-chips-signal-forms.demo.html?raw';
import inputChipsTemplateDrivenCode from './demos/input-chips-template-driven.demo.html?raw';
import inputChipsReactiveFormsCode from './demos/input-chips-reactive-forms.demo.html?raw';
import inputChipsAccessibilityCode from './demos/input-chips-accessibility.demo.html?raw';

import apiEntries from '../../../../content/api/input-chips.json';
import introContent from '../../../../content/docs/input-chips-intro.txt?raw';
import basicContent from '../../../../content/docs/input-chips-basic.txt?raw';
import separatorContent from '../../../../content/docs/input-chips-separator.txt?raw';
import maxContent from '../../../../content/docs/input-chips-max.txt?raw';
import allowDuplicatesContent from '../../../../content/docs/input-chips-allow-duplicates.txt?raw';
import addOnTabContent from '../../../../content/docs/input-chips-add-on-tab.txt?raw';
import sizesContent from '../../../../content/docs/input-chips-sizes.txt?raw';
import invalidContent from '../../../../content/docs/input-chips-invalid.txt?raw';
import disabledContent from '../../../../content/docs/input-chips-disabled.txt?raw';
import signalFormsContent from '../../../../content/docs/input-chips-signal-forms.txt?raw';
import templateDrivenContent from '../../../../content/docs/input-chips-template-driven.txt?raw';
import reactiveFormsContent from '../../../../content/docs/input-chips-reactive-forms.txt?raw';
import accessibilityContent from '../../../../content/docs/input-chips-accessibility.txt?raw';

const IMPORT_CODE = `import { InputChipsComponent } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-separator', label: 'Separator' },
  { id: 'example-max', label: 'Max' },
  { id: 'example-allow-duplicates', label: 'Allow Duplicates' },
  { id: 'example-add-on-tab', label: 'Add On Tab' },
  { id: 'example-sizes', label: 'Sizes' },
  { id: 'example-invalid', label: 'Invalid' },
  { id: 'example-disabled', label: 'Disabled' },
  { id: 'example-signal-forms', label: 'Signal Forms' },
  { id: 'example-template-driven', label: 'Template Driven' },
  { id: 'example-reactive-forms', label: 'Reactive Forms' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'InputChips — MedraUi',
  meta: [
    {
      name: 'description',
      content: 'InputChips component docs: tag input with separator splitting, max limit, duplicate control, roving chip focus, and full Angular forms support.',
    },
  ],
};

@Component({
  selector: 'app-docs-input-chips',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    InputChipsBasicDemo,
    InputChipsSeparatorDemo,
    InputChipsMaxDemo,
    InputChipsAllowDuplicatesDemo,
    InputChipsAddOnTabDemo,
    InputChipsSizesDemo,
    InputChipsInvalidDemo,
    InputChipsDisabledDemo,
    InputChipsSignalFormsDemo,
    InputChipsTemplateDrivenDemo,
    InputChipsReactiveFormsDemo,
    InputChipsAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="InputChips" slug="input-chips" [examples]="examples">
      <app-prose class="mt-4 block" [content]="introContent" />

      <h2 class="mt-8 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Import</h2>
      <app-code-block [code]="importCode" />

      <h2 id="example-basic" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Basic</h2>
      <app-prose class="block" [content]="basicContent" />
      <div class="mt-4"><app-input-chips-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputChipsBasicCode" /></div>

      <h2 id="example-separator" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Separator</h2>
      <app-prose class="block" [content]="separatorContent" />
      <div class="mt-4"><app-input-chips-separator-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputChipsSeparatorCode" /></div>

      <h2 id="example-max" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Max</h2>
      <app-prose class="block" [content]="maxContent" />
      <div class="mt-4"><app-input-chips-max-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputChipsMaxCode" /></div>

      <h2 id="example-allow-duplicates" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Allow Duplicates</h2>
      <app-prose class="block" [content]="allowDuplicatesContent" />
      <div class="mt-4"><app-input-chips-allow-duplicates-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputChipsAllowDuplicatesCode" /></div>

      <h2 id="example-add-on-tab" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Add On Tab</h2>
      <app-prose class="block" [content]="addOnTabContent" />
      <div class="mt-4"><app-input-chips-add-on-tab-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputChipsAddOnTabCode" /></div>

      <h2 id="example-sizes" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Sizes</h2>
      <app-prose class="block" [content]="sizesContent" />
      <div class="mt-4"><app-input-chips-sizes-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputChipsSizesCode" /></div>

      <h2 id="example-invalid" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Invalid</h2>
      <app-prose class="block" [content]="invalidContent" />
      <div class="mt-4"><app-input-chips-invalid-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputChipsInvalidCode" /></div>

      <h2 id="example-disabled" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Disabled</h2>
      <app-prose class="block" [content]="disabledContent" />
      <div class="mt-4"><app-input-chips-disabled-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputChipsDisabledCode" /></div>

      <h2 id="example-signal-forms" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Signal Forms</h2>
      <app-prose class="block" [content]="signalFormsContent" />
      <div class="mt-4"><app-input-chips-signal-forms-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputChipsSignalFormsCode" /></div>

      <h2 id="example-template-driven" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Template Driven</h2>
      <app-prose class="block" [content]="templateDrivenContent" />
      <div class="mt-4"><app-input-chips-template-driven-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputChipsTemplateDrivenCode" /></div>

      <h2 id="example-reactive-forms" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Reactive Forms</h2>
      <app-prose class="block" [content]="reactiveFormsContent" />
      <div class="mt-4"><app-input-chips-reactive-forms-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputChipsReactiveFormsCode" /></div>

      <h2 id="example-accessibility" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Accessibility</h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-input-chips-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputChipsAccessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsInputChips {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly separatorContent = separatorContent;
  protected readonly maxContent = maxContent;
  protected readonly allowDuplicatesContent = allowDuplicatesContent;
  protected readonly addOnTabContent = addOnTabContent;
  protected readonly sizesContent = sizesContent;
  protected readonly invalidContent = invalidContent;
  protected readonly disabledContent = disabledContent;
  protected readonly signalFormsContent = signalFormsContent;
  protected readonly templateDrivenContent = templateDrivenContent;
  protected readonly reactiveFormsContent = reactiveFormsContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly inputChipsBasicCode = inputChipsBasicCode;
  protected readonly inputChipsSeparatorCode = inputChipsSeparatorCode;
  protected readonly inputChipsMaxCode = inputChipsMaxCode;
  protected readonly inputChipsAllowDuplicatesCode = inputChipsAllowDuplicatesCode;
  protected readonly inputChipsAddOnTabCode = inputChipsAddOnTabCode;
  protected readonly inputChipsSizesCode = inputChipsSizesCode;
  protected readonly inputChipsInvalidCode = inputChipsInvalidCode;
  protected readonly inputChipsDisabledCode = inputChipsDisabledCode;
  protected readonly inputChipsSignalFormsCode = inputChipsSignalFormsCode;
  protected readonly inputChipsTemplateDrivenCode = inputChipsTemplateDrivenCode;
  protected readonly inputChipsReactiveFormsCode = inputChipsReactiveFormsCode;
  protected readonly inputChipsAccessibilityCode = inputChipsAccessibilityCode;
}
