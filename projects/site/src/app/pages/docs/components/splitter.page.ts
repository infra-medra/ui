import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { SplitterBasicDemo } from './demos/splitter-basic.demo';
import { SplitterVerticalDemo } from './demos/splitter-vertical.demo';
import { SplitterSizeDemo } from './demos/splitter-size.demo';
import { SplitterMinMaxDemo } from './demos/splitter-min-max.demo';
import { SplitterNestedDemo } from './demos/splitter-nested.demo';
import { SplitterCollapsibleDemo } from './demos/splitter-collapsible.demo';
import { SplitterStatefulDemo } from './demos/splitter-stateful.demo';
import { SplitterEventsDemo } from './demos/splitter-events.demo';
import { SplitterAccessibilityDemo } from './demos/splitter-accessibility.demo';

import basicCode from './demos/splitter-basic.demo.html?raw';
import verticalCode from './demos/splitter-vertical.demo.html?raw';
import sizeCode from './demos/splitter-size.demo.html?raw';
import minMaxCode from './demos/splitter-min-max.demo.html?raw';
import nestedCode from './demos/splitter-nested.demo.html?raw';
import collapsibleCode from './demos/splitter-collapsible.demo.html?raw';
import statefulCode from './demos/splitter-stateful.demo.html?raw';
import eventsCode from './demos/splitter-events.demo.html?raw';
import accessibilityCode from './demos/splitter-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/splitter.json';
import introContent from '../../../../content/docs/splitter-intro.txt?raw';
import basicContent from '../../../../content/docs/splitter-basic.txt?raw';
import verticalContent from '../../../../content/docs/splitter-vertical.txt?raw';
import sizeContent from '../../../../content/docs/splitter-size.txt?raw';
import minMaxContent from '../../../../content/docs/splitter-min-max.txt?raw';
import nestedContent from '../../../../content/docs/splitter-nested.txt?raw';
import collapsibleContent from '../../../../content/docs/splitter-collapsible.txt?raw';
import statefulContent from '../../../../content/docs/splitter-stateful.txt?raw';
import eventsContent from '../../../../content/docs/splitter-events.txt?raw';
import accessibilityContent from '../../../../content/docs/splitter-accessibility.txt?raw';

const IMPORT_CODE = `import {
  SplitterComponent,
  SplitterGutterComponent,
  SplitterPanelComponent,
} from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-vertical', label: 'Vertical' },
  { id: 'example-size', label: 'Size' },
  { id: 'example-min-max', label: 'Min and max' },
  { id: 'example-nested', label: 'Nested' },
  { id: 'example-collapsible', label: 'Collapsible' },
  { id: 'example-stateful', label: 'Stateful' },
  { id: 'example-events', label: 'Events' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'Splitter — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'Splitter component docs: resizable panels with drag and keyboard gutters, sizes, limits, nesting, collapsing, saved state and resize events.',
    },
  ],
};

@Component({
  selector: 'app-docs-splitter',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    SplitterBasicDemo,
    SplitterVerticalDemo,
    SplitterSizeDemo,
    SplitterMinMaxDemo,
    SplitterNestedDemo,
    SplitterCollapsibleDemo,
    SplitterStatefulDemo,
    SplitterEventsDemo,
    SplitterAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="Splitter" slug="splitter" [examples]="examples">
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
      <div class="mt-4"><app-splitter-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-vertical"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Vertical
      </h2>
      <app-prose class="block" [content]="verticalContent" />
      <div class="mt-4"><app-splitter-vertical-demo /></div>
      <div class="mt-3"><app-code-block [code]="verticalCode" /></div>

      <h2
        id="example-size"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Size
      </h2>
      <app-prose class="block" [content]="sizeContent" />
      <div class="mt-4"><app-splitter-size-demo /></div>
      <div class="mt-3"><app-code-block [code]="sizeCode" /></div>

      <h2
        id="example-min-max"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Min and max
      </h2>
      <app-prose class="block" [content]="minMaxContent" />
      <div class="mt-4"><app-splitter-min-max-demo /></div>
      <div class="mt-3"><app-code-block [code]="minMaxCode" /></div>

      <h2
        id="example-nested"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Nested
      </h2>
      <app-prose class="block" [content]="nestedContent" />
      <div class="mt-4"><app-splitter-nested-demo /></div>
      <div class="mt-3"><app-code-block [code]="nestedCode" /></div>

      <h2
        id="example-collapsible"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Collapsible
      </h2>
      <app-prose class="block" [content]="collapsibleContent" />
      <div class="mt-4"><app-splitter-collapsible-demo /></div>
      <div class="mt-3"><app-code-block [code]="collapsibleCode" /></div>

      <h2
        id="example-stateful"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Stateful
      </h2>
      <app-prose class="block" [content]="statefulContent" />
      <div class="mt-4"><app-splitter-stateful-demo /></div>
      <div class="mt-3"><app-code-block [code]="statefulCode" /></div>

      <h2
        id="example-events"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Events
      </h2>
      <app-prose class="block" [content]="eventsContent" />
      <div class="mt-4"><app-splitter-events-demo /></div>
      <div class="mt-3"><app-code-block [code]="eventsCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-splitter-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsSplitter {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly basicContent = basicContent;
  protected readonly verticalContent = verticalContent;
  protected readonly sizeContent = sizeContent;
  protected readonly minMaxContent = minMaxContent;
  protected readonly nestedContent = nestedContent;
  protected readonly collapsibleContent = collapsibleContent;
  protected readonly statefulContent = statefulContent;
  protected readonly eventsContent = eventsContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly basicCode = basicCode;
  protected readonly verticalCode = verticalCode;
  protected readonly sizeCode = sizeCode;
  protected readonly minMaxCode = minMaxCode;
  protected readonly nestedCode = nestedCode;
  protected readonly collapsibleCode = collapsibleCode;
  protected readonly statefulCode = statefulCode;
  protected readonly eventsCode = eventsCode;
  protected readonly accessibilityCode = accessibilityCode;
  protected readonly apiEntries = apiEntries as ApiEntry[];
}
