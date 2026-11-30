import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { TimelineBasicDemo } from './demos/timeline-basic.demo';
import { TimelineAlignmentDemo } from './demos/timeline-alignment.demo';
import { TimelineOppositeDemo } from './demos/timeline-opposite.demo';
import { TimelineHorizontalDemo } from './demos/timeline-horizontal.demo';
import { TimelineCustomDemo } from './demos/timeline-custom.demo';
import { TimelineAccessibilityDemo } from './demos/timeline-accessibility.demo';
import basicCode from './demos/timeline-basic.demo.html?raw';
import alignmentCode from './demos/timeline-alignment.demo.html?raw';
import oppositeCode from './demos/timeline-opposite.demo.html?raw';
import horizontalCode from './demos/timeline-horizontal.demo.html?raw';
import customCode from './demos/timeline-custom.demo.html?raw';
import accessibilityCode from './demos/timeline-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/timeline.json';
import introContent from '../../../../content/docs/timeline-intro.txt?raw';
import basicContent from '../../../../content/docs/timeline-basic.txt?raw';
import alignmentContent from '../../../../content/docs/timeline-alignment.txt?raw';
import oppositeContent from '../../../../content/docs/timeline-opposite.txt?raw';
import horizontalContent from '../../../../content/docs/timeline-horizontal.txt?raw';
import customContent from '../../../../content/docs/timeline-custom.txt?raw';
import accessibilityContent from '../../../../content/docs/timeline-accessibility.txt?raw';

const IMPORT_CODE = `import { TimelineComponent, type TimelineTemplateContext } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-alignment', label: 'Alignment' },
  { id: 'example-opposite', label: 'Opposite' },
  { id: 'example-horizontal', label: 'Horizontal' },
  { id: 'example-custom', label: 'Custom' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'Timeline — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'Timeline component docs: an ordered list of connected events with content, marker and opposite templates, vertical and horizontal layouts, left, right and alternate alignment, and an accessible name.',
    },
  ],
};

@Component({
  selector: 'app-docs-timeline',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    TimelineBasicDemo,
    TimelineAlignmentDemo,
    TimelineOppositeDemo,
    TimelineHorizontalDemo,
    TimelineCustomDemo,
    TimelineAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="Timeline" slug="timeline" [examples]="examples">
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
      <div class="mt-4"><app-timeline-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-alignment"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Alignment
      </h2>
      <app-prose class="block" [content]="alignmentContent" />
      <div class="mt-4"><app-timeline-alignment-demo /></div>
      <div class="mt-3"><app-code-block [code]="alignmentCode" /></div>

      <h2
        id="example-opposite"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Opposite
      </h2>
      <app-prose class="block" [content]="oppositeContent" />
      <div class="mt-4"><app-timeline-opposite-demo /></div>
      <div class="mt-3"><app-code-block [code]="oppositeCode" /></div>

      <h2
        id="example-horizontal"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Horizontal
      </h2>
      <app-prose class="block" [content]="horizontalContent" />
      <div class="mt-4"><app-timeline-horizontal-demo /></div>
      <div class="mt-3"><app-code-block [code]="horizontalCode" /></div>

      <h2
        id="example-custom"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Custom
      </h2>
      <app-prose class="block" [content]="customContent" />
      <div class="mt-4"><app-timeline-custom-demo /></div>
      <div class="mt-3"><app-code-block [code]="customCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-timeline-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsTimeline {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly basicContent = basicContent;
  protected readonly alignmentContent = alignmentContent;
  protected readonly oppositeContent = oppositeContent;
  protected readonly horizontalContent = horizontalContent;
  protected readonly customContent = customContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly basicCode = basicCode;
  protected readonly alignmentCode = alignmentCode;
  protected readonly oppositeCode = oppositeCode;
  protected readonly horizontalCode = horizontalCode;
  protected readonly customCode = customCode;
  protected readonly accessibilityCode = accessibilityCode;
  protected readonly apiEntries = apiEntries as ApiEntry[];
}
