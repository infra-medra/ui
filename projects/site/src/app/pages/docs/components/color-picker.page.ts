import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { ColorPickerBasicDemo } from './demos/color-picker-basic.demo';
import { ColorPickerInlineDemo } from './demos/color-picker-inline.demo';
import { ColorPickerFormatDemo } from './demos/color-picker-format.demo';
import { ColorPickerSizesDemo } from './demos/color-picker-sizes.demo';
import { ColorPickerInvalidDemo } from './demos/color-picker-invalid.demo';
import { ColorPickerDisabledDemo } from './demos/color-picker-disabled.demo';
import { ColorPickerSignalFormsDemo } from './demos/color-picker-signal-forms.demo';
import { ColorPickerTemplateDrivenDemo } from './demos/color-picker-template-driven.demo';
import { ColorPickerReactiveFormsDemo } from './demos/color-picker-reactive-forms.demo';
import { ColorPickerAccessibilityDemo } from './demos/color-picker-accessibility.demo';

import colorPickerBasicCode from './demos/color-picker-basic.demo.html?raw';
import colorPickerInlineCode from './demos/color-picker-inline.demo.html?raw';
import colorPickerFormatCode from './demos/color-picker-format.demo.html?raw';
import colorPickerSizesCode from './demos/color-picker-sizes.demo.html?raw';
import colorPickerInvalidCode from './demos/color-picker-invalid.demo.html?raw';
import colorPickerDisabledCode from './demos/color-picker-disabled.demo.html?raw';
import colorPickerSignalFormsCode from './demos/color-picker-signal-forms.demo.html?raw';
import colorPickerTemplateDrivenCode from './demos/color-picker-template-driven.demo.html?raw';
import colorPickerReactiveFormsCode from './demos/color-picker-reactive-forms.demo.html?raw';
import colorPickerAccessibilityCode from './demos/color-picker-accessibility.demo.html?raw';

import apiEntries from '../../../../content/api/color-picker.json';
import introContent from '../../../../content/docs/color-picker-intro.txt?raw';
import basicContent from '../../../../content/docs/color-picker-basic.txt?raw';
import inlineContent from '../../../../content/docs/color-picker-inline.txt?raw';
import formatContent from '../../../../content/docs/color-picker-format.txt?raw';
import sizesContent from '../../../../content/docs/color-picker-sizes.txt?raw';
import invalidContent from '../../../../content/docs/color-picker-invalid.txt?raw';
import disabledContent from '../../../../content/docs/color-picker-disabled.txt?raw';
import signalFormsContent from '../../../../content/docs/color-picker-signal-forms.txt?raw';
import templateDrivenContent from '../../../../content/docs/color-picker-template-driven.txt?raw';
import reactiveFormsContent from '../../../../content/docs/color-picker-reactive-forms.txt?raw';
import accessibilityContent from '../../../../content/docs/color-picker-accessibility.txt?raw';

const IMPORT_CODE = `import { ColorPickerComponent } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-inline', label: 'Inline' },
  { id: 'example-format', label: 'Format' },
  { id: 'example-sizes', label: 'Sizes' },
  { id: 'example-invalid', label: 'Invalid' },
  { id: 'example-disabled', label: 'Disabled' },
  { id: 'example-signal-forms', label: 'Signal Forms' },
  { id: 'example-template-driven', label: 'Template Driven' },
  { id: 'example-reactive-forms', label: 'Reactive Forms' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'ColorPicker — MedraUi',
  meta: [
    {
      name: 'description',
      content: 'ColorPicker component docs: hex/rgb/hsb formats, popup or inline panel, sizes, validation states, and full Angular forms support.',
    },
  ],
};

@Component({
  selector: 'app-docs-color-picker',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    ColorPickerBasicDemo,
    ColorPickerInlineDemo,
    ColorPickerFormatDemo,
    ColorPickerSizesDemo,
    ColorPickerInvalidDemo,
    ColorPickerDisabledDemo,
    ColorPickerSignalFormsDemo,
    ColorPickerTemplateDrivenDemo,
    ColorPickerReactiveFormsDemo,
    ColorPickerAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="ColorPicker" slug="color-picker" [examples]="examples">
      <app-prose class="mt-4 block" [content]="introContent" />

      <h2 class="mt-8 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Import</h2>
      <app-code-block [code]="importCode" />

      <h2 id="example-basic" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Basic</h2>
      <app-prose class="block" [content]="basicContent" />
      <div class="mt-4"><app-color-picker-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="colorPickerBasicCode" /></div>

      <h2 id="example-inline" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Inline</h2>
      <app-prose class="block" [content]="inlineContent" />
      <div class="mt-4"><app-color-picker-inline-demo /></div>
      <div class="mt-3"><app-code-block [code]="colorPickerInlineCode" /></div>

      <h2 id="example-format" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Format</h2>
      <app-prose class="block" [content]="formatContent" />
      <div class="mt-4"><app-color-picker-format-demo /></div>
      <div class="mt-3"><app-code-block [code]="colorPickerFormatCode" /></div>

      <h2 id="example-sizes" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Sizes</h2>
      <app-prose class="block" [content]="sizesContent" />
      <div class="mt-4"><app-color-picker-sizes-demo /></div>
      <div class="mt-3"><app-code-block [code]="colorPickerSizesCode" /></div>

      <h2 id="example-invalid" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Invalid</h2>
      <app-prose class="block" [content]="invalidContent" />
      <div class="mt-4"><app-color-picker-invalid-demo /></div>
      <div class="mt-3"><app-code-block [code]="colorPickerInvalidCode" /></div>

      <h2 id="example-disabled" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Disabled</h2>
      <app-prose class="block" [content]="disabledContent" />
      <div class="mt-4"><app-color-picker-disabled-demo /></div>
      <div class="mt-3"><app-code-block [code]="colorPickerDisabledCode" /></div>

      <h2 id="example-signal-forms" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Signal Forms</h2>
      <app-prose class="block" [content]="signalFormsContent" />
      <div class="mt-4"><app-color-picker-signal-forms-demo /></div>
      <div class="mt-3"><app-code-block [code]="colorPickerSignalFormsCode" /></div>

      <h2 id="example-template-driven" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Template Driven</h2>
      <app-prose class="block" [content]="templateDrivenContent" />
      <div class="mt-4"><app-color-picker-template-driven-demo /></div>
      <div class="mt-3"><app-code-block [code]="colorPickerTemplateDrivenCode" /></div>

      <h2 id="example-reactive-forms" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Reactive Forms</h2>
      <app-prose class="block" [content]="reactiveFormsContent" />
      <div class="mt-4"><app-color-picker-reactive-forms-demo /></div>
      <div class="mt-3"><app-code-block [code]="colorPickerReactiveFormsCode" /></div>

      <h2 id="example-accessibility" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Accessibility</h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-color-picker-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="colorPickerAccessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsColorPicker {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly inlineContent = inlineContent;
  protected readonly formatContent = formatContent;
  protected readonly sizesContent = sizesContent;
  protected readonly invalidContent = invalidContent;
  protected readonly disabledContent = disabledContent;
  protected readonly signalFormsContent = signalFormsContent;
  protected readonly templateDrivenContent = templateDrivenContent;
  protected readonly reactiveFormsContent = reactiveFormsContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly colorPickerBasicCode = colorPickerBasicCode;
  protected readonly colorPickerInlineCode = colorPickerInlineCode;
  protected readonly colorPickerFormatCode = colorPickerFormatCode;
  protected readonly colorPickerSizesCode = colorPickerSizesCode;
  protected readonly colorPickerInvalidCode = colorPickerInvalidCode;
  protected readonly colorPickerDisabledCode = colorPickerDisabledCode;
  protected readonly colorPickerSignalFormsCode = colorPickerSignalFormsCode;
  protected readonly colorPickerTemplateDrivenCode = colorPickerTemplateDrivenCode;
  protected readonly colorPickerReactiveFormsCode = colorPickerReactiveFormsCode;
  protected readonly colorPickerAccessibilityCode = colorPickerAccessibilityCode;
}
