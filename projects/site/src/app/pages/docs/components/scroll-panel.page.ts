import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { ScrollPanelBasicDemo } from './demos/scroll-panel-basic.demo';
import { ScrollPanelHorizontalDemo } from './demos/scroll-panel-horizontal.demo';
import { ScrollPanelCustomDemo } from './demos/scroll-panel-custom.demo';
import { ScrollPanelScrollToDemo } from './demos/scroll-panel-scroll-to.demo';
import { ScrollPanelKeyboardStepDemo } from './demos/scroll-panel-keyboard-step.demo';
import { ScrollPanelAccessibilityDemo } from './demos/scroll-panel-accessibility.demo';

import basicCode from './demos/scroll-panel-basic.demo.html?raw';
import horizontalCode from './demos/scroll-panel-horizontal.demo.html?raw';
import customCode from './demos/scroll-panel-custom.demo.html?raw';
import scrollToCode from './demos/scroll-panel-scroll-to.demo.html?raw';
import keyboardStepCode from './demos/scroll-panel-keyboard-step.demo.html?raw';
import accessibilityCode from './demos/scroll-panel-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/scroll-panel.json';
import introContent from '../../../../content/docs/scroll-panel-intro.txt?raw';
import basicContent from '../../../../content/docs/scroll-panel-basic.txt?raw';
import horizontalContent from '../../../../content/docs/scroll-panel-horizontal.txt?raw';
import customContent from '../../../../content/docs/scroll-panel-custom.txt?raw';
import scrollToContent from '../../../../content/docs/scroll-panel-scroll-to.txt?raw';
import keyboardStepContent from '../../../../content/docs/scroll-panel-keyboard-step.txt?raw';
import accessibilityContent from '../../../../content/docs/scroll-panel-accessibility.txt?raw';

const IMPORT_CODE = `import { ScrollPanelComponent } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-horizontal', label: 'Horizontal' },
  { id: 'example-custom', label: 'Custom' },
  { id: 'example-scroll-to', label: 'Scroll to' },
  { id: 'example-keyboard-step', label: 'Keyboard step' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'ScrollPanel — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'ScrollPanel component docs: a focusable scrollable box with a themed native scrollbar, custom colors and size, scrolling by code, a keyboard step and an accessible name.',
    },
  ],
};

@Component({
  selector: 'app-docs-scroll-panel',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    ScrollPanelBasicDemo,
    ScrollPanelHorizontalDemo,
    ScrollPanelCustomDemo,
    ScrollPanelScrollToDemo,
    ScrollPanelKeyboardStepDemo,
    ScrollPanelAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="ScrollPanel" slug="scroll-panel" [examples]="examples">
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
      <div class="mt-4"><app-scroll-panel-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-horizontal"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Horizontal
      </h2>
      <app-prose class="block" [content]="horizontalContent" />
      <div class="mt-4"><app-scroll-panel-horizontal-demo /></div>
      <div class="mt-3"><app-code-block [code]="horizontalCode" /></div>

      <h2
        id="example-custom"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Custom
      </h2>
      <app-prose class="block" [content]="customContent" />
      <div class="mt-4"><app-scroll-panel-custom-demo /></div>
      <div class="mt-3"><app-code-block [code]="customCode" /></div>

      <h2
        id="example-scroll-to"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Scroll to
      </h2>
      <app-prose class="block" [content]="scrollToContent" />
      <div class="mt-4"><app-scroll-panel-scroll-to-demo /></div>
      <div class="mt-3"><app-code-block [code]="scrollToCode" /></div>

      <h2
        id="example-keyboard-step"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Keyboard step
      </h2>
      <app-prose class="block" [content]="keyboardStepContent" />
      <div class="mt-4"><app-scroll-panel-keyboard-step-demo /></div>
      <div class="mt-3"><app-code-block [code]="keyboardStepCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-scroll-panel-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsScrollPanel {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly basicContent = basicContent;
  protected readonly horizontalContent = horizontalContent;
  protected readonly customContent = customContent;
  protected readonly scrollToContent = scrollToContent;
  protected readonly keyboardStepContent = keyboardStepContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly basicCode = basicCode;
  protected readonly horizontalCode = horizontalCode;
  protected readonly customCode = customCode;
  protected readonly scrollToCode = scrollToCode;
  protected readonly keyboardStepCode = keyboardStepCode;
  protected readonly accessibilityCode = accessibilityCode;
  protected readonly apiEntries = apiEntries as ApiEntry[];
}
