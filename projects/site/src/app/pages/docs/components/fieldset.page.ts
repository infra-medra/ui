import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { FieldsetBasicDemo } from './demos/fieldset-basic.demo';
import { FieldsetToggleableDemo } from './demos/fieldset-toggleable.demo';
import { FieldsetControlledDemo } from './demos/fieldset-controlled.demo';
import { FieldsetIndicatorDemo } from './demos/fieldset-indicator.demo';
import { FieldsetTemplateDemo } from './demos/fieldset-template.demo';
import { FieldsetDisabledDemo } from './demos/fieldset-disabled.demo';
import { FieldsetAccessibilityDemo } from './demos/fieldset-accessibility.demo';

import basicCode from './demos/fieldset-basic.demo.html?raw';
import toggleableCode from './demos/fieldset-toggleable.demo.html?raw';
import controlledCode from './demos/fieldset-controlled.demo.html?raw';
import indicatorCode from './demos/fieldset-indicator.demo.html?raw';
import templateCode from './demos/fieldset-template.demo.html?raw';
import disabledCode from './demos/fieldset-disabled.demo.html?raw';
import accessibilityCode from './demos/fieldset-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/fieldset.json';
import introContent from '../../../../content/docs/fieldset-intro.txt?raw';
import basicContent from '../../../../content/docs/fieldset-basic.txt?raw';
import toggleableContent from '../../../../content/docs/fieldset-toggleable.txt?raw';
import controlledContent from '../../../../content/docs/fieldset-controlled.txt?raw';
import indicatorContent from '../../../../content/docs/fieldset-indicator.txt?raw';
import templateContent from '../../../../content/docs/fieldset-template.txt?raw';
import disabledContent from '../../../../content/docs/fieldset-disabled.txt?raw';
import accessibilityContent from '../../../../content/docs/fieldset-accessibility.txt?raw';

const IMPORT_CODE = `import { FieldsetComponent, FieldsetLegendDirective } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-toggleable', label: 'Toggleable' },
  { id: 'example-controlled', label: 'Controlled' },
  { id: 'example-indicator', label: 'Indicator' },
  { id: 'example-template', label: 'Template' },
  { id: 'example-disabled', label: 'Disabled' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'Fieldset — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'Fieldset component docs: a native fieldset that groups form controls under a legend, with collapsing, a custom toggle icon, a rich legend, disabling and an accessible group name.',
    },
  ],
};

@Component({
  selector: 'app-docs-fieldset',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    FieldsetBasicDemo,
    FieldsetToggleableDemo,
    FieldsetControlledDemo,
    FieldsetIndicatorDemo,
    FieldsetTemplateDemo,
    FieldsetDisabledDemo,
    FieldsetAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="Fieldset" slug="fieldset" [examples]="examples">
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
      <div class="mt-4"><app-fieldset-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-toggleable"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Toggleable
      </h2>
      <app-prose class="block" [content]="toggleableContent" />
      <div class="mt-4"><app-fieldset-toggleable-demo /></div>
      <div class="mt-3"><app-code-block [code]="toggleableCode" /></div>

      <h2
        id="example-controlled"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Controlled
      </h2>
      <app-prose class="block" [content]="controlledContent" />
      <div class="mt-4"><app-fieldset-controlled-demo /></div>
      <div class="mt-3"><app-code-block [code]="controlledCode" /></div>

      <h2
        id="example-indicator"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Indicator
      </h2>
      <app-prose class="block" [content]="indicatorContent" />
      <div class="mt-4"><app-fieldset-indicator-demo /></div>
      <div class="mt-3"><app-code-block [code]="indicatorCode" /></div>

      <h2
        id="example-template"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Template
      </h2>
      <app-prose class="block" [content]="templateContent" />
      <div class="mt-4"><app-fieldset-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="templateCode" /></div>

      <h2
        id="example-disabled"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Disabled
      </h2>
      <app-prose class="block" [content]="disabledContent" />
      <div class="mt-4"><app-fieldset-disabled-demo /></div>
      <div class="mt-3"><app-code-block [code]="disabledCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-fieldset-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsFieldset {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly basicContent = basicContent;
  protected readonly toggleableContent = toggleableContent;
  protected readonly controlledContent = controlledContent;
  protected readonly indicatorContent = indicatorContent;
  protected readonly templateContent = templateContent;
  protected readonly disabledContent = disabledContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly basicCode = basicCode;
  protected readonly toggleableCode = toggleableCode;
  protected readonly controlledCode = controlledCode;
  protected readonly indicatorCode = indicatorCode;
  protected readonly templateCode = templateCode;
  protected readonly disabledCode = disabledCode;
  protected readonly accessibilityCode = accessibilityCode;
  protected readonly apiEntries = apiEntries as ApiEntry[];
}
