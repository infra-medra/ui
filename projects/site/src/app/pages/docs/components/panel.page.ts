import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { PanelBasicDemo } from './demos/panel-basic.demo';
import { PanelToggleableDemo } from './demos/panel-toggleable.demo';
import { PanelControlledDemo } from './demos/panel-controlled.demo';
import { PanelIndicatorDemo } from './demos/panel-indicator.demo';
import { PanelTemplateDemo } from './demos/panel-template.demo';
import { PanelAccessibilityDemo } from './demos/panel-accessibility.demo';

import basicCode from './demos/panel-basic.demo.html?raw';
import toggleableCode from './demos/panel-toggleable.demo.html?raw';
import controlledCode from './demos/panel-controlled.demo.html?raw';
import indicatorCode from './demos/panel-indicator.demo.html?raw';
import templateCode from './demos/panel-template.demo.html?raw';
import accessibilityCode from './demos/panel-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/panel.json';
import introContent from '../../../../content/docs/panel-intro.txt?raw';
import basicContent from '../../../../content/docs/panel-basic.txt?raw';
import toggleableContent from '../../../../content/docs/panel-toggleable.txt?raw';
import controlledContent from '../../../../content/docs/panel-controlled.txt?raw';
import indicatorContent from '../../../../content/docs/panel-indicator.txt?raw';
import templateContent from '../../../../content/docs/panel-template.txt?raw';
import accessibilityContent from '../../../../content/docs/panel-accessibility.txt?raw';

const IMPORT_CODE = `import {
  PanelComponent,
  PanelFooterDirective,
  PanelHeaderDirective,
  PanelIconsDirective,
} from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-toggleable', label: 'Toggleable' },
  { id: 'example-controlled', label: 'Controlled' },
  { id: 'example-indicator', label: 'Indicator' },
  { id: 'example-template', label: 'Template' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'Panel — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'Panel component docs: a titled container that can collapse, with controlled state, a custom toggle icon, a rich header, header actions, a footer and an accessible region.',
    },
  ],
};

@Component({
  selector: 'app-docs-panel',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    PanelBasicDemo,
    PanelToggleableDemo,
    PanelControlledDemo,
    PanelIndicatorDemo,
    PanelTemplateDemo,
    PanelAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="Panel" slug="panel" [examples]="examples">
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
      <div class="mt-4"><app-panel-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-toggleable"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Toggleable
      </h2>
      <app-prose class="block" [content]="toggleableContent" />
      <div class="mt-4"><app-panel-toggleable-demo /></div>
      <div class="mt-3"><app-code-block [code]="toggleableCode" /></div>

      <h2
        id="example-controlled"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Controlled
      </h2>
      <app-prose class="block" [content]="controlledContent" />
      <div class="mt-4"><app-panel-controlled-demo /></div>
      <div class="mt-3"><app-code-block [code]="controlledCode" /></div>

      <h2
        id="example-indicator"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Indicator
      </h2>
      <app-prose class="block" [content]="indicatorContent" />
      <div class="mt-4"><app-panel-indicator-demo /></div>
      <div class="mt-3"><app-code-block [code]="indicatorCode" /></div>

      <h2
        id="example-template"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Template
      </h2>
      <app-prose class="block" [content]="templateContent" />
      <div class="mt-4"><app-panel-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="templateCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-panel-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsPanel {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly basicContent = basicContent;
  protected readonly toggleableContent = toggleableContent;
  protected readonly controlledContent = controlledContent;
  protected readonly indicatorContent = indicatorContent;
  protected readonly templateContent = templateContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly basicCode = basicCode;
  protected readonly toggleableCode = toggleableCode;
  protected readonly controlledCode = controlledCode;
  protected readonly indicatorCode = indicatorCode;
  protected readonly templateCode = templateCode;
  protected readonly accessibilityCode = accessibilityCode;
  protected readonly apiEntries = apiEntries as ApiEntry[];
}
