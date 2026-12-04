import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { AccordionBasicDemo } from './demos/accordion-basic.demo';
import { AccordionMultipleDemo } from './demos/accordion-multiple.demo';
import { AccordionControlledDemo } from './demos/accordion-controlled.demo';
import { AccordionDisabledDemo } from './demos/accordion-disabled.demo';
import { AccordionRichHeaderDemo } from './demos/accordion-rich-header.demo';
import { AccordionDynamicDemo } from './demos/accordion-dynamic.demo';
import { AccordionEventsDemo } from './demos/accordion-events.demo';
import { AccordionAccessibilityDemo } from './demos/accordion-accessibility.demo';

import accordionBasicCode from './demos/accordion-basic.demo.html?raw';
import accordionMultipleCode from './demos/accordion-multiple.demo.html?raw';
import accordionControlledCode from './demos/accordion-controlled.demo.html?raw';
import accordionDisabledCode from './demos/accordion-disabled.demo.html?raw';
import accordionRichHeaderCode from './demos/accordion-rich-header.demo.html?raw';
import accordionDynamicCode from './demos/accordion-dynamic.demo.html?raw';
import accordionEventsCode from './demos/accordion-events.demo.html?raw';
import accordionAccessibilityCode from './demos/accordion-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/accordion.json';
import introContent from '../../../../content/docs/accordion-intro.txt?raw';
import basicContent from '../../../../content/docs/accordion-basic.txt?raw';
import multipleContent from '../../../../content/docs/accordion-multiple.txt?raw';
import controlledContent from '../../../../content/docs/accordion-controlled.txt?raw';
import disabledContent from '../../../../content/docs/accordion-disabled.txt?raw';
import richHeaderContent from '../../../../content/docs/accordion-rich-header.txt?raw';
import dynamicContent from '../../../../content/docs/accordion-dynamic.txt?raw';
import eventsContent from '../../../../content/docs/accordion-events.txt?raw';
import accessibilityContent from '../../../../content/docs/accordion-accessibility.txt?raw';

const IMPORT_CODE = `import { AccordionComponent, AccordionTabComponent } from '@medra.dev/ui';`;

export const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-multiple', label: 'Multiple' },
  { id: 'example-controlled', label: 'Controlled' },
  { id: 'example-disabled', label: 'Disabled' },
  { id: 'example-template', label: 'Template' },
  { id: 'example-dynamic', label: 'Dynamic' },
  { id: 'example-indicator', label: 'Indicator' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'Accordion — MedraUi',
  meta: [
    {
      name: 'description',
      content: 'Accordion component docs: collapsible panels with single and multiple modes, controlled state, dynamic tabs, custom icons, and keyboard accessibility.',
    },
  ],
};

@Component({
  selector: 'app-docs-accordion',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    AccordionBasicDemo,
    AccordionMultipleDemo,
    AccordionControlledDemo,
    AccordionDisabledDemo,
    AccordionRichHeaderDemo,
    AccordionDynamicDemo,
    AccordionEventsDemo,
    AccordionAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="Accordion" slug="accordion" [examples]="examples">
      <app-prose class="mt-4 block" [content]="introContent" />

      <h2 class="mt-8 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Import</h2>
      <app-code-block [code]="importCode" />

      <h2 id="example-basic" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Basic</h2>
      <app-prose class="mb-3 block" [content]="basicContent" />
      <div class="mt-4"><app-accordion-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="accordionBasicCode" /></div>

      <h2 id="example-multiple" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Multiple</h2>
      <app-prose class="mb-3 block" [content]="multipleContent" />
      <div class="mt-4"><app-accordion-multiple-demo /></div>
      <div class="mt-3"><app-code-block [code]="accordionMultipleCode" /></div>

      <h2 id="example-controlled" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Controlled</h2>
      <app-prose class="mb-3 block" [content]="controlledContent" />
      <div class="mt-4"><app-accordion-controlled-demo /></div>
      <div class="mt-3"><app-code-block [code]="accordionControlledCode" /></div>

      <h2 id="example-disabled" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Disabled</h2>
      <app-prose class="mb-3 block" [content]="disabledContent" />
      <div class="mt-4"><app-accordion-disabled-demo /></div>
      <div class="mt-3"><app-code-block [code]="accordionDisabledCode" /></div>

      <h2 id="example-template" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Template</h2>
      <app-prose class="mb-3 block" [content]="richHeaderContent" />
      <div class="mt-4"><app-accordion-rich-header-demo /></div>
      <div class="mt-3"><app-code-block [code]="accordionRichHeaderCode" /></div>

      <h2 id="example-dynamic" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Dynamic</h2>
      <app-prose class="mb-3 block" [content]="dynamicContent" />
      <div class="mt-4"><app-accordion-dynamic-demo /></div>
      <div class="mt-3"><app-code-block [code]="accordionDynamicCode" /></div>

      <h2 id="example-indicator" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Indicator</h2>
      <app-prose class="mb-3 block" [content]="eventsContent" />
      <div class="mt-4"><app-accordion-events-demo /></div>
      <div class="mt-3"><app-code-block [code]="accordionEventsCode" /></div>

      <h2 id="example-accessibility" class="mt-8 mb-3 scroll-mt-20 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Accessibility</h2>
      <app-prose class="mb-3 block" [content]="accessibilityContent" />
      <div class="mt-4"><app-accordion-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accordionAccessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsAccordion {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly basicContent = basicContent;
  protected readonly multipleContent = multipleContent;
  protected readonly controlledContent = controlledContent;
  protected readonly disabledContent = disabledContent;
  protected readonly richHeaderContent = richHeaderContent;
  protected readonly dynamicContent = dynamicContent;
  protected readonly eventsContent = eventsContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly accordionBasicCode = accordionBasicCode;
  protected readonly accordionMultipleCode = accordionMultipleCode;
  protected readonly accordionControlledCode = accordionControlledCode;
  protected readonly accordionDisabledCode = accordionDisabledCode;
  protected readonly accordionRichHeaderCode = accordionRichHeaderCode;
  protected readonly accordionDynamicCode = accordionDynamicCode;
  protected readonly accordionEventsCode = accordionEventsCode;
  protected readonly accordionAccessibilityCode = accordionAccessibilityCode;
}
