import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { PopoverBasicDemo } from './demos/popover-basic.demo';
import { PopoverControlledDemo } from './demos/popover-controlled.demo';
import { PopoverTemplateDemo } from './demos/popover-template.demo';
import { PopoverPositionDemo } from './demos/popover-position.demo';
import { PopoverDismissableDemo } from './demos/popover-dismissable.demo';
import { PopoverFocusDemo } from './demos/popover-focus.demo';
import { PopoverAccessibilityDemo } from './demos/popover-accessibility.demo';

import basicCode from './demos/popover-basic.demo.html?raw';
import controlledCode from './demos/popover-controlled.demo.html?raw';
import templateCode from './demos/popover-template.demo.html?raw';
import positionCode from './demos/popover-position.demo.html?raw';
import dismissableCode from './demos/popover-dismissable.demo.html?raw';
import focusCode from './demos/popover-focus.demo.html?raw';
import accessibilityCode from './demos/popover-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/popover.json';
import introContent from '../../../../content/docs/popover-intro.txt?raw';
import basicContent from '../../../../content/docs/popover-basic.txt?raw';
import controlledContent from '../../../../content/docs/popover-controlled.txt?raw';
import templateContent from '../../../../content/docs/popover-template.txt?raw';
import positionContent from '../../../../content/docs/popover-position.txt?raw';
import dismissableContent from '../../../../content/docs/popover-dismissable.txt?raw';
import focusContent from '../../../../content/docs/popover-focus.txt?raw';
import accessibilityContent from '../../../../content/docs/popover-accessibility.txt?raw';

const IMPORT_CODE = `import { PopoverComponent, type PopoverContentContext } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-controlled', label: 'Controlled' },
  { id: 'example-template', label: 'Template' },
  { id: 'example-position', label: 'Position' },
  { id: 'example-dismissable', label: 'Dismissable' },
  { id: 'example-focus', label: 'Focus' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'Popover — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'Popover component docs: a non-modal panel of your own content anchored to a trigger or another element, with focus on open, a content template that closes itself, custom positions, dismiss control and accessibility guidance.',
    },
  ],
};

@Component({
  selector: 'app-docs-popover',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    PopoverBasicDemo,
    PopoverControlledDemo,
    PopoverTemplateDemo,
    PopoverPositionDemo,
    PopoverDismissableDemo,
    PopoverFocusDemo,
    PopoverAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="Popover" slug="popover" [examples]="examples">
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
      <div class="mt-4"><app-popover-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-controlled"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Controlled
      </h2>
      <app-prose class="block" [content]="controlledContent" />
      <div class="mt-4"><app-popover-controlled-demo /></div>
      <div class="mt-3"><app-code-block [code]="controlledCode" /></div>

      <h2
        id="example-template"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Template
      </h2>
      <app-prose class="block" [content]="templateContent" />
      <div class="mt-4"><app-popover-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="templateCode" /></div>

      <h2
        id="example-position"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Position
      </h2>
      <app-prose class="block" [content]="positionContent" />
      <div class="mt-4"><app-popover-position-demo /></div>
      <div class="mt-3"><app-code-block [code]="positionCode" /></div>

      <h2
        id="example-dismissable"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Dismissable
      </h2>
      <app-prose class="block" [content]="dismissableContent" />
      <div class="mt-4"><app-popover-dismissable-demo /></div>
      <div class="mt-3"><app-code-block [code]="dismissableCode" /></div>

      <h2
        id="example-focus"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Focus
      </h2>
      <app-prose class="block" [content]="focusContent" />
      <div class="mt-4"><app-popover-focus-demo /></div>
      <div class="mt-3"><app-code-block [code]="focusCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-popover-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsPopover {
  protected readonly examples = EXAMPLES;
  protected readonly importCode = IMPORT_CODE;
  protected readonly introContent = introContent;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly basicCode = basicCode;
  protected readonly controlledContent = controlledContent;
  protected readonly controlledCode = controlledCode;
  protected readonly templateContent = templateContent;
  protected readonly templateCode = templateCode;
  protected readonly positionContent = positionContent;
  protected readonly positionCode = positionCode;
  protected readonly dismissableContent = dismissableContent;
  protected readonly dismissableCode = dismissableCode;
  protected readonly focusContent = focusContent;
  protected readonly focusCode = focusCode;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly accessibilityCode = accessibilityCode;
}
