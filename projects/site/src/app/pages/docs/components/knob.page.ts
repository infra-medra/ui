import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { KnobBasicDemo } from './demos/knob-basic.demo';
import { KnobMinMaxDemo } from './demos/knob-min-max.demo';
import { KnobStepDemo } from './demos/knob-step.demo';
import { KnobTemplateDemo } from './demos/knob-template.demo';
import { KnobStrokeDemo } from './demos/knob-stroke.demo';
import { KnobSizeDemo } from './demos/knob-size.demo';
import { KnobColorsTemplateDemo } from './demos/knob-colors-template.demo';
import { KnobReactiveDemo } from './demos/knob-reactive.demo';
import { KnobReadonlyDemo } from './demos/knob-readonly.demo';
import { KnobDisabledDemo } from './demos/knob-disabled.demo';
import { KnobTemplateDrivenDemo } from './demos/knob-template-driven.demo';
import { KnobReactiveFormsDemo } from './demos/knob-reactive-forms.demo';
import { KnobSignalFormsDemo } from './demos/knob-signal-forms.demo';
import { KnobAccessibilityDemo } from './demos/knob-accessibility.demo';

import knobBasicCode from './demos/knob-basic.demo.html?raw';
import knobMinMaxCode from './demos/knob-min-max.demo.html?raw';
import knobStepCode from './demos/knob-step.demo.html?raw';
import knobTemplateCode from './demos/knob-template.demo.html?raw';
import knobStrokeCode from './demos/knob-stroke.demo.html?raw';
import knobSizeCode from './demos/knob-size.demo.html?raw';
import knobColorsTemplateCode from './demos/knob-colors-template.demo.html?raw';
import knobReactiveCode from './demos/knob-reactive.demo.html?raw';
import knobReadonlyCode from './demos/knob-readonly.demo.html?raw';
import knobDisabledCode from './demos/knob-disabled.demo.html?raw';
import knobTemplateDrivenCode from './demos/knob-template-driven.demo.html?raw';
import knobReactiveFormsCode from './demos/knob-reactive-forms.demo.html?raw';
import knobSignalFormsCode from './demos/knob-signal-forms.demo.html?raw';
import knobAccessibilityCode from './demos/knob-accessibility.demo.html?raw';

import apiEntries from '../../../../content/api/knob.json';
import introContent from '../../../../content/docs/knob-intro.txt?raw';
import basicContent from '../../../../content/docs/knob-basic.txt?raw';
import minMaxContent from '../../../../content/docs/knob-min-max.txt?raw';
import stepContent from '../../../../content/docs/knob-step.txt?raw';
import templateContent from '../../../../content/docs/knob-template.txt?raw';
import strokeContent from '../../../../content/docs/knob-stroke.txt?raw';
import sizeContent from '../../../../content/docs/knob-size.txt?raw';
import colorsTemplateContent from '../../../../content/docs/knob-colors-template.txt?raw';
import reactiveContent from '../../../../content/docs/knob-reactive.txt?raw';
import readonlyContent from '../../../../content/docs/knob-readonly.txt?raw';
import disabledContent from '../../../../content/docs/knob-disabled.txt?raw';
import templateDrivenContent from '../../../../content/docs/knob-template-driven.txt?raw';
import reactiveFormsContent from '../../../../content/docs/knob-reactive-forms.txt?raw';
import signalFormsContent from '../../../../content/docs/knob-signal-forms.txt?raw';
import accessibilityContent from '../../../../content/docs/knob-accessibility.txt?raw';

const IMPORT_CODE = `import { KnobComponent } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-min-max', label: 'Min/Max' },
  { id: 'example-step', label: 'Step' },
  { id: 'example-template', label: 'Template' },
  { id: 'example-stroke', label: 'Stroke' },
  { id: 'example-size', label: 'Size' },
  { id: 'example-color', label: 'Color' },
  { id: 'example-reactive', label: 'Reactive' },
  { id: 'example-readonly', label: 'ReadOnly' },
  { id: 'example-disabled', label: 'Disabled' },
  { id: 'example-template-driven', label: 'Template Driven' },
  { id: 'example-reactive-forms', label: 'Reactive Forms' },
  { id: 'example-signal-forms', label: 'Signal Forms' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'Knob — MedraUi',
  meta: [
    {
      name: 'description',
      content: 'Knob component docs: a circular numeric dial with min/max/step, keyboard support, forms integration, and the full API reference.',
    },
  ],
};

@Component({
  selector: 'app-docs-knob',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    KnobBasicDemo,
    KnobMinMaxDemo,
    KnobStepDemo,
    KnobTemplateDemo,
    KnobStrokeDemo,
    KnobSizeDemo,
    KnobColorsTemplateDemo,
    KnobReactiveDemo,
    KnobReadonlyDemo,
    KnobDisabledDemo,
    KnobTemplateDrivenDemo,
    KnobReactiveFormsDemo,
    KnobSignalFormsDemo,
    KnobAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="Knob" slug="knob" [examples]="examples">
      <app-prose class="mt-4 block" [content]="introContent" />

      <h2 class="mt-8 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Import</h2>
      <app-code-block [code]="importCode" />

      <h2 id="example-basic" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Basic</h2>
      <app-prose class="block" [content]="basicContent" />
      <div class="mt-4"><app-knob-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="knobBasicCode" /></div>

      <h2 id="example-min-max" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Min/Max</h2>
      <app-prose class="block" [content]="minMaxContent" />
      <div class="mt-4"><app-knob-min-max-demo /></div>
      <div class="mt-3"><app-code-block [code]="knobMinMaxCode" /></div>

      <h2 id="example-step" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Step</h2>
      <app-prose class="block" [content]="stepContent" />
      <div class="mt-4"><app-knob-step-demo /></div>
      <div class="mt-3"><app-code-block [code]="knobStepCode" /></div>

      <h2 id="example-template" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Template</h2>
      <app-prose class="block" [content]="templateContent" />
      <div class="mt-4"><app-knob-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="knobTemplateCode" /></div>

      <h2 id="example-stroke" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Stroke</h2>
      <app-prose class="block" [content]="strokeContent" />
      <div class="mt-4"><app-knob-stroke-demo /></div>
      <div class="mt-3"><app-code-block [code]="knobStrokeCode" /></div>

      <h2 id="example-size" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Size</h2>
      <app-prose class="block" [content]="sizeContent" />
      <div class="mt-4"><app-knob-size-demo /></div>
      <div class="mt-3"><app-code-block [code]="knobSizeCode" /></div>

      <h2 id="example-color" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Color</h2>
      <app-prose class="block" [content]="colorsTemplateContent" />
      <div class="mt-4"><app-knob-colors-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="knobColorsTemplateCode" /></div>

      <h2 id="example-reactive" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Reactive</h2>
      <app-prose class="block" [content]="reactiveContent" />
      <div class="mt-4"><app-knob-reactive-demo /></div>
      <div class="mt-3"><app-code-block [code]="knobReactiveCode" /></div>

      <h2 id="example-readonly" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">ReadOnly</h2>
      <app-prose class="block" [content]="readonlyContent" />
      <div class="mt-4"><app-knob-readonly-demo /></div>
      <div class="mt-3"><app-code-block [code]="knobReadonlyCode" /></div>

      <h2 id="example-disabled" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Disabled</h2>
      <app-prose class="block" [content]="disabledContent" />
      <div class="mt-4"><app-knob-disabled-demo /></div>
      <div class="mt-3"><app-code-block [code]="knobDisabledCode" /></div>

      <h2 id="example-template-driven" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Template Driven</h2>
      <app-prose class="block" [content]="templateDrivenContent" />
      <div class="mt-4"><app-knob-template-driven-demo /></div>
      <div class="mt-3"><app-code-block [code]="knobTemplateDrivenCode" /></div>

      <h2 id="example-reactive-forms" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Reactive Forms</h2>
      <app-prose class="block" [content]="reactiveFormsContent" />
      <div class="mt-4"><app-knob-reactive-forms-demo /></div>
      <div class="mt-3"><app-code-block [code]="knobReactiveFormsCode" /></div>

      <h2 id="example-signal-forms" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Signal Forms</h2>
      <app-prose class="block" [content]="signalFormsContent" />
      <div class="mt-4"><app-knob-signal-forms-demo /></div>
      <div class="mt-3"><app-code-block [code]="knobSignalFormsCode" /></div>

      <h2 id="example-accessibility" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Accessibility</h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-knob-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="knobAccessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsKnob {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly basicContent = basicContent;
  protected readonly minMaxContent = minMaxContent;
  protected readonly stepContent = stepContent;
  protected readonly templateContent = templateContent;
  protected readonly strokeContent = strokeContent;
  protected readonly sizeContent = sizeContent;
  protected readonly colorsTemplateContent = colorsTemplateContent;
  protected readonly reactiveContent = reactiveContent;
  protected readonly readonlyContent = readonlyContent;
  protected readonly disabledContent = disabledContent;
  protected readonly templateDrivenContent = templateDrivenContent;
  protected readonly reactiveFormsContent = reactiveFormsContent;
  protected readonly signalFormsContent = signalFormsContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly knobBasicCode = knobBasicCode;
  protected readonly knobMinMaxCode = knobMinMaxCode;
  protected readonly knobStepCode = knobStepCode;
  protected readonly knobTemplateCode = knobTemplateCode;
  protected readonly knobStrokeCode = knobStrokeCode;
  protected readonly knobSizeCode = knobSizeCode;
  protected readonly knobColorsTemplateCode = knobColorsTemplateCode;
  protected readonly knobReactiveCode = knobReactiveCode;
  protected readonly knobReadonlyCode = knobReadonlyCode;
  protected readonly knobDisabledCode = knobDisabledCode;
  protected readonly knobTemplateDrivenCode = knobTemplateDrivenCode;
  protected readonly knobReactiveFormsCode = knobReactiveFormsCode;
  protected readonly knobSignalFormsCode = knobSignalFormsCode;
  protected readonly knobAccessibilityCode = knobAccessibilityCode;
}
