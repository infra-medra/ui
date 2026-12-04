import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { ToggleSwitchBasicDemo } from './demos/toggle-switch-basic.demo';
import { ToggleSwitchControlledDemo } from './demos/toggle-switch-controlled.demo';
import { ToggleSwitchInvalidDemo } from './demos/toggle-switch-invalid.demo';
import { ToggleSwitchDisabledDemo } from './demos/toggle-switch-disabled.demo';
import { ToggleSwitchTemplateDrivenDemo } from './demos/toggle-switch-template-driven.demo';
import { ToggleSwitchReactiveFormsDemo } from './demos/toggle-switch-reactive-forms.demo';
import { ToggleSwitchSignalFormsDemo } from './demos/toggle-switch-signal-forms.demo';
import { ToggleSwitchTemplateDemo } from './demos/toggle-switch-template.demo';
import { ToggleSwitchAccessibilityDemo } from './demos/toggle-switch-accessibility.demo';

import toggleSwitchBasicCode from './demos/toggle-switch-basic.demo.html?raw';
import toggleSwitchControlledCode from './demos/toggle-switch-controlled.demo.html?raw';
import toggleSwitchInvalidCode from './demos/toggle-switch-invalid.demo.html?raw';
import toggleSwitchDisabledCode from './demos/toggle-switch-disabled.demo.html?raw';
import toggleSwitchTemplateDrivenCode from './demos/toggle-switch-template-driven.demo.html?raw';
import toggleSwitchReactiveFormsCode from './demos/toggle-switch-reactive-forms.demo.html?raw';
import toggleSwitchSignalFormsCode from './demos/toggle-switch-signal-forms.demo.html?raw';
import toggleSwitchTemplateCode from './demos/toggle-switch-template.demo.html?raw';
import toggleSwitchAccessibilityCode from './demos/toggle-switch-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/toggle-switch.json';
import introContent from '../../../../content/docs/toggle-switch-intro.txt?raw';
import basicContent from '../../../../content/docs/toggle-switch-basic.txt?raw';
import controlledContent from '../../../../content/docs/toggle-switch-controlled.txt?raw';
import invalidContent from '../../../../content/docs/toggle-switch-invalid.txt?raw';
import disabledContent from '../../../../content/docs/toggle-switch-disabled.txt?raw';
import templateDrivenContent from '../../../../content/docs/toggle-switch-template-driven.txt?raw';
import reactiveFormsContent from '../../../../content/docs/toggle-switch-reactive-forms.txt?raw';
import signalFormsContent from '../../../../content/docs/toggle-switch-signal-forms.txt?raw';
import templateContent from '../../../../content/docs/toggle-switch-template.txt?raw';
import accessibilityContent from '../../../../content/docs/toggle-switch-accessibility.txt?raw';

const IMPORT_CODE = `import { ToggleSwitchComponent } from '@medra.dev/ui';`;

export const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-controlled', label: 'Controlled' },
  { id: 'example-invalid', label: 'Invalid' },
  { id: 'example-disabled', label: 'Disabled' },
  { id: 'example-template-driven', label: 'Template Driven' },
  { id: 'example-reactive-forms', label: 'Reactive Forms' },
  { id: 'example-signal-forms', label: 'Signal Forms' },
  { id: 'example-template', label: 'Template' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'ToggleSwitch — MedraUi',
  meta: [
    {
      name: 'description',
      content: 'ToggleSwitch component docs: a binary iOS-style switch built on a visually-hidden native checkbox, with live examples and the full API reference.',
    },
  ],
};

@Component({
  selector: 'app-docs-toggle-switch',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    ToggleSwitchBasicDemo,
    ToggleSwitchControlledDemo,
    ToggleSwitchInvalidDemo,
    ToggleSwitchDisabledDemo,
    ToggleSwitchTemplateDrivenDemo,
    ToggleSwitchReactiveFormsDemo,
    ToggleSwitchSignalFormsDemo,
    ToggleSwitchTemplateDemo,
    ToggleSwitchAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="ToggleSwitch" slug="toggle-switch" [examples]="examples">
      <app-prose class="mt-4 block" [content]="introContent" />

      <h2 class="mt-8 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Import</h2>
      <app-code-block [code]="importCode" />

      <h2 id="example-basic" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Basic</h2>
      <app-prose class="mb-3 block" [content]="basicContent" />
      <div class="mt-4"><app-toggle-switch-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="toggleSwitchBasicCode" /></div>

      <h2 id="example-controlled" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Controlled</h2>
      <app-prose class="mb-3 block" [content]="controlledContent" />
      <div class="mt-4"><app-toggle-switch-controlled-demo /></div>
      <div class="mt-3"><app-code-block [code]="toggleSwitchControlledCode" /></div>

      <h2 id="example-invalid" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Invalid</h2>
      <app-prose class="mb-3 block" [content]="invalidContent" />
      <div class="mt-4"><app-toggle-switch-invalid-demo /></div>
      <div class="mt-3"><app-code-block [code]="toggleSwitchInvalidCode" /></div>

      <h2 id="example-disabled" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Disabled</h2>
      <app-prose class="mb-3 block" [content]="disabledContent" />
      <div class="mt-4"><app-toggle-switch-disabled-demo /></div>
      <div class="mt-3"><app-code-block [code]="toggleSwitchDisabledCode" /></div>

      <h2 id="example-template-driven" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Template Driven</h2>
      <app-prose class="mb-3 block" [content]="templateDrivenContent" />
      <div class="mt-4"><app-toggle-switch-template-driven-demo /></div>
      <div class="mt-3"><app-code-block [code]="toggleSwitchTemplateDrivenCode" /></div>

      <h2 id="example-reactive-forms" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Reactive Forms</h2>
      <app-prose class="mb-3 block" [content]="reactiveFormsContent" />
      <div class="mt-4"><app-toggle-switch-reactive-forms-demo /></div>
      <div class="mt-3"><app-code-block [code]="toggleSwitchReactiveFormsCode" /></div>

      <h2 id="example-signal-forms" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Signal Forms</h2>
      <app-prose class="mb-3 block" [content]="signalFormsContent" />
      <div class="mt-4"><app-toggle-switch-signal-forms-demo /></div>
      <div class="mt-3"><app-code-block [code]="toggleSwitchSignalFormsCode" /></div>

      <h2 id="example-template" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Template</h2>
      <app-prose class="mb-3 block" [content]="templateContent" />
      <div class="mt-4"><app-toggle-switch-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="toggleSwitchTemplateCode" /></div>

      <h2 id="example-accessibility" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Accessibility</h2>
      <app-prose class="mb-3 block" [content]="accessibilityContent" />
      <div class="mt-4"><app-toggle-switch-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="toggleSwitchAccessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsToggleSwitch {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly controlledContent = controlledContent;
  protected readonly invalidContent = invalidContent;
  protected readonly disabledContent = disabledContent;
  protected readonly templateDrivenContent = templateDrivenContent;
  protected readonly reactiveFormsContent = reactiveFormsContent;
  protected readonly signalFormsContent = signalFormsContent;
  protected readonly templateContent = templateContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly toggleSwitchBasicCode = toggleSwitchBasicCode;
  protected readonly toggleSwitchControlledCode = toggleSwitchControlledCode;
  protected readonly toggleSwitchInvalidCode = toggleSwitchInvalidCode;
  protected readonly toggleSwitchDisabledCode = toggleSwitchDisabledCode;
  protected readonly toggleSwitchTemplateDrivenCode = toggleSwitchTemplateDrivenCode;
  protected readonly toggleSwitchReactiveFormsCode = toggleSwitchReactiveFormsCode;
  protected readonly toggleSwitchSignalFormsCode = toggleSwitchSignalFormsCode;
  protected readonly toggleSwitchTemplateCode = toggleSwitchTemplateCode;
  protected readonly toggleSwitchAccessibilityCode = toggleSwitchAccessibilityCode;
}
