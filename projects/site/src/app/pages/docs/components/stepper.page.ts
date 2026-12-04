import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { StepperBasicDemo } from './demos/stepper-basic.demo';
import { StepperLinearDemo } from './demos/stepper-linear.demo';
import { StepperNavigationDemo } from './demos/stepper-navigation.demo';
import { StepperTemplateDemo } from './demos/stepper-template.demo';
import { StepperStepsOnlyDemo } from './demos/stepper-steps-only.demo';
import { StepperVerticalDemo } from './demos/stepper-vertical.demo';
import { StepperAccessibilityDemo } from './demos/stepper-accessibility.demo';

import basicCode from './demos/stepper-basic.demo.html?raw';
import linearCode from './demos/stepper-linear.demo.html?raw';
import navigationCode from './demos/stepper-navigation.demo.html?raw';
import templateCode from './demos/stepper-template.demo.html?raw';
import stepsOnlyCode from './demos/stepper-steps-only.demo.html?raw';
import verticalCode from './demos/stepper-vertical.demo.html?raw';
import accessibilityCode from './demos/stepper-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/stepper.json';
import introContent from '../../../../content/docs/stepper-intro.txt?raw';
import basicContent from '../../../../content/docs/stepper-basic.txt?raw';
import linearContent from '../../../../content/docs/stepper-linear.txt?raw';
import navigationContent from '../../../../content/docs/stepper-navigation.txt?raw';
import templateContent from '../../../../content/docs/stepper-template.txt?raw';
import stepsOnlyContent from '../../../../content/docs/stepper-steps-only.txt?raw';
import verticalContent from '../../../../content/docs/stepper-vertical.txt?raw';
import accessibilityContent from '../../../../content/docs/stepper-accessibility.txt?raw';

const IMPORT_CODE = `import { StepPanelComponent, StepperComponent } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-linear', label: 'Linear' },
  { id: 'example-navigation', label: 'Custom navigation' },
  { id: 'example-template', label: 'Step template' },
  { id: 'example-steps-only', label: 'Steps only' },
  { id: 'example-vertical', label: 'Vertical' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'Stepper — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'Stepper component docs: a wizard with free or linear navigation, buttons inside the steps, custom step headers, a vertical layout and keyboard access.',
    },
  ],
};

@Component({
  selector: 'app-docs-stepper',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    StepperBasicDemo,
    StepperLinearDemo,
    StepperNavigationDemo,
    StepperTemplateDemo,
    StepperStepsOnlyDemo,
    StepperVerticalDemo,
    StepperAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="Stepper" slug="stepper" [examples]="examples">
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
      <div class="mt-4"><app-stepper-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-linear"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Linear
      </h2>
      <app-prose class="block" [content]="linearContent" />
      <div class="mt-4"><app-stepper-linear-demo /></div>
      <div class="mt-3"><app-code-block [code]="linearCode" /></div>

      <h2
        id="example-navigation"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Custom navigation
      </h2>
      <app-prose class="block" [content]="navigationContent" />
      <div class="mt-4"><app-stepper-navigation-demo /></div>
      <div class="mt-3"><app-code-block [code]="navigationCode" /></div>

      <h2
        id="example-template"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Step template
      </h2>
      <app-prose class="block" [content]="templateContent" />
      <div class="mt-4"><app-stepper-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="templateCode" /></div>

      <h2
        id="example-steps-only"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Steps only
      </h2>
      <app-prose class="block" [content]="stepsOnlyContent" />
      <div class="mt-4"><app-stepper-steps-only-demo /></div>
      <div class="mt-3"><app-code-block [code]="stepsOnlyCode" /></div>

      <h2
        id="example-vertical"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Vertical
      </h2>
      <app-prose class="block" [content]="verticalContent" />
      <div class="mt-4"><app-stepper-vertical-demo /></div>
      <div class="mt-3"><app-code-block [code]="verticalCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-stepper-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsStepper {
  protected readonly examples = EXAMPLES;
  protected readonly importCode = IMPORT_CODE;
  protected readonly introContent = introContent;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly basicCode = basicCode;
  protected readonly linearContent = linearContent;
  protected readonly linearCode = linearCode;
  protected readonly navigationContent = navigationContent;
  protected readonly navigationCode = navigationCode;
  protected readonly templateContent = templateContent;
  protected readonly templateCode = templateCode;
  protected readonly stepsOnlyContent = stepsOnlyContent;
  protected readonly stepsOnlyCode = stepsOnlyCode;
  protected readonly verticalContent = verticalContent;
  protected readonly verticalCode = verticalCode;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly accessibilityCode = accessibilityCode;
}
