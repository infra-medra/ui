import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { InputOtpBasicDemo } from './demos/input-otp-basic.demo';
import { InputOtpControlledDemo } from './demos/input-otp-controlled.demo';
import { InputOtpMaskDemo } from './demos/input-otp-mask.demo';
import { InputOtpIntegerOnlyDemo } from './demos/input-otp-integer-only.demo';
import { InputOtpFilledDemo } from './demos/input-otp-filled.demo';
import { InputOtpSizesDemo } from './demos/input-otp-sizes.demo';
import { InputOtpDisabledDemo } from './demos/input-otp-disabled.demo';
import { InputOtpTemplateDemo } from './demos/input-otp-template.demo';
import { InputOtpSampleDemo } from './demos/input-otp-sample.demo';
import { InputOtpTemplateDrivenDemo } from './demos/input-otp-template-driven.demo';
import { InputOtpReactiveFormsDemo } from './demos/input-otp-reactive-forms.demo';
import { InputOtpSignalFormsDemo } from './demos/input-otp-signal-forms.demo';
import { InputOtpAccessibilityDemo } from './demos/input-otp-accessibility.demo';

import inputOtpBasicCode from './demos/input-otp-basic.demo.html?raw';
import inputOtpControlledCode from './demos/input-otp-controlled.demo.html?raw';
import inputOtpMaskCode from './demos/input-otp-mask.demo.html?raw';
import inputOtpIntegerOnlyCode from './demos/input-otp-integer-only.demo.html?raw';
import inputOtpFilledCode from './demos/input-otp-filled.demo.html?raw';
import inputOtpSizesCode from './demos/input-otp-sizes.demo.html?raw';
import inputOtpDisabledCode from './demos/input-otp-disabled.demo.html?raw';
import inputOtpTemplateCode from './demos/input-otp-template.demo.html?raw';
import inputOtpSampleCode from './demos/input-otp-sample.demo.html?raw';
import inputOtpTemplateDrivenCode from './demos/input-otp-template-driven.demo.html?raw';
import inputOtpReactiveFormsCode from './demos/input-otp-reactive-forms.demo.html?raw';
import inputOtpSignalFormsCode from './demos/input-otp-signal-forms.demo.html?raw';
import inputOtpAccessibilityCode from './demos/input-otp-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/input-otp.json';
import introContent from '../../../../content/docs/input-otp-intro.txt?raw';
import basicContent from '../../../../content/docs/input-otp-basic.txt?raw';
import controlledContent from '../../../../content/docs/input-otp-controlled.txt?raw';
import maskContent from '../../../../content/docs/input-otp-mask.txt?raw';
import integerOnlyContent from '../../../../content/docs/input-otp-integer-only.txt?raw';
import filledContent from '../../../../content/docs/input-otp-filled.txt?raw';
import sizesContent from '../../../../content/docs/input-otp-sizes.txt?raw';
import disabledContent from '../../../../content/docs/input-otp-disabled.txt?raw';
import templateContent from '../../../../content/docs/input-otp-template.txt?raw';
import sampleContent from '../../../../content/docs/input-otp-sample.txt?raw';
import templateDrivenContent from '../../../../content/docs/input-otp-template-driven.txt?raw';
import reactiveFormsContent from '../../../../content/docs/input-otp-reactive-forms.txt?raw';
import signalFormsContent from '../../../../content/docs/input-otp-signal-forms.txt?raw';
import accessibilityContent from '../../../../content/docs/input-otp-accessibility.txt?raw';

const IMPORT_CODE = `import { InputOtpComponent } from '@medra.dev/ui';`;

export const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-controlled', label: 'Controlled' },
  { id: 'example-mask', label: 'Mask' },
  { id: 'example-integer-only', label: 'Integer Only' },
  { id: 'example-filled', label: 'Filled' },
  { id: 'example-sizes', label: 'Sizes' },
  { id: 'example-disabled', label: 'Disabled' },
  { id: 'example-template', label: 'Template' },
  { id: 'example-sample', label: 'Sample' },
  { id: 'example-template-driven', label: 'Template Driven' },
  { id: 'example-reactive-forms', label: 'Reactive Forms' },
  { id: 'example-signal-forms', label: 'Signal Forms' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'InputOtp — MedraUi',
  meta: [
    {
      name: 'description',
      content: 'InputOtp component docs: a segmented one-time-passcode input backed by a single string value, with live examples and the full API reference.',
    },
  ],
};

@Component({
  selector: 'app-docs-input-otp',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    InputOtpBasicDemo,
    InputOtpControlledDemo,
    InputOtpMaskDemo,
    InputOtpIntegerOnlyDemo,
    InputOtpFilledDemo,
    InputOtpSizesDemo,
    InputOtpDisabledDemo,
    InputOtpTemplateDemo,
    InputOtpSampleDemo,
    InputOtpTemplateDrivenDemo,
    InputOtpReactiveFormsDemo,
    InputOtpSignalFormsDemo,
    InputOtpAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="InputOtp" slug="input-otp" [examples]="examples">
      <app-prose class="mt-4 block" [content]="introContent" />

      <h2 class="mt-8 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Import</h2>
      <app-code-block [code]="importCode" />

      <h2 id="example-basic" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Basic</h2>
      <app-prose class="mb-3 block" [content]="basicContent" />
      <div class="mt-4"><app-input-otp-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputOtpBasicCode" /></div>

      <h2 id="example-controlled" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Controlled</h2>
      <app-prose class="mb-3 block" [content]="controlledContent" />
      <div class="mt-4"><app-input-otp-controlled-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputOtpControlledCode" /></div>

      <h2 id="example-mask" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Mask</h2>
      <app-prose class="mb-3 block" [content]="maskContent" />
      <div class="mt-4"><app-input-otp-mask-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputOtpMaskCode" /></div>

      <h2 id="example-integer-only" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Integer Only</h2>
      <app-prose class="mb-3 block" [content]="integerOnlyContent" />
      <div class="mt-4"><app-input-otp-integer-only-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputOtpIntegerOnlyCode" /></div>

      <h2 id="example-filled" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Filled</h2>
      <app-prose class="mb-3 block" [content]="filledContent" />
      <div class="mt-4"><app-input-otp-filled-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputOtpFilledCode" /></div>

      <h2 id="example-sizes" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Sizes</h2>
      <app-prose class="mb-3 block" [content]="sizesContent" />
      <div class="mt-4"><app-input-otp-sizes-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputOtpSizesCode" /></div>

      <h2 id="example-disabled" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Disabled</h2>
      <app-prose class="mb-3 block" [content]="disabledContent" />
      <div class="mt-4"><app-input-otp-disabled-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputOtpDisabledCode" /></div>

      <h2 id="example-template" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Template</h2>
      <app-prose class="mb-3 block" [content]="templateContent" />
      <div class="mt-4"><app-input-otp-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputOtpTemplateCode" /></div>

      <h2 id="example-sample" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Sample</h2>
      <app-prose class="mb-3 block" [content]="sampleContent" />
      <div class="mt-4"><app-input-otp-sample-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputOtpSampleCode" /></div>

      <h2 id="example-template-driven" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Template Driven</h2>
      <app-prose class="mb-3 block" [content]="templateDrivenContent" />
      <div class="mt-4"><app-input-otp-template-driven-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputOtpTemplateDrivenCode" /></div>

      <h2 id="example-reactive-forms" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Reactive Forms</h2>
      <app-prose class="mb-3 block" [content]="reactiveFormsContent" />
      <div class="mt-4"><app-input-otp-reactive-forms-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputOtpReactiveFormsCode" /></div>

      <h2 id="example-signal-forms" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Signal Forms</h2>
      <app-prose class="mb-3 block" [content]="signalFormsContent" />
      <div class="mt-4"><app-input-otp-signal-forms-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputOtpSignalFormsCode" /></div>

      <h2 id="example-accessibility" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Accessibility</h2>
      <app-prose class="mb-3 block" [content]="accessibilityContent" />
      <div class="mt-4"><app-input-otp-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="inputOtpAccessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsInputOtp {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly controlledContent = controlledContent;
  protected readonly maskContent = maskContent;
  protected readonly integerOnlyContent = integerOnlyContent;
  protected readonly filledContent = filledContent;
  protected readonly sizesContent = sizesContent;
  protected readonly disabledContent = disabledContent;
  protected readonly templateContent = templateContent;
  protected readonly sampleContent = sampleContent;
  protected readonly templateDrivenContent = templateDrivenContent;
  protected readonly reactiveFormsContent = reactiveFormsContent;
  protected readonly signalFormsContent = signalFormsContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly inputOtpBasicCode = inputOtpBasicCode;
  protected readonly inputOtpControlledCode = inputOtpControlledCode;
  protected readonly inputOtpMaskCode = inputOtpMaskCode;
  protected readonly inputOtpIntegerOnlyCode = inputOtpIntegerOnlyCode;
  protected readonly inputOtpFilledCode = inputOtpFilledCode;
  protected readonly inputOtpSizesCode = inputOtpSizesCode;
  protected readonly inputOtpDisabledCode = inputOtpDisabledCode;
  protected readonly inputOtpTemplateCode = inputOtpTemplateCode;
  protected readonly inputOtpSampleCode = inputOtpSampleCode;
  protected readonly inputOtpTemplateDrivenCode = inputOtpTemplateDrivenCode;
  protected readonly inputOtpReactiveFormsCode = inputOtpReactiveFormsCode;
  protected readonly inputOtpSignalFormsCode = inputOtpSignalFormsCode;
  protected readonly inputOtpAccessibilityCode = inputOtpAccessibilityCode;
}
