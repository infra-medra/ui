import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { TagBasicDemo } from './demos/tag-basic.demo';
import { TagSeverityDemo } from './demos/tag-severity.demo';
import { TagPillDemo } from './demos/tag-pill.demo';
import { TagIconDemo } from './demos/tag-icon.demo';
import { TagTemplateDemo } from './demos/tag-template.demo';
import { TagAccessibilityDemo } from './demos/tag-accessibility.demo';

import basicCode from './demos/tag-basic.demo.html?raw';
import severityCode from './demos/tag-severity.demo.html?raw';
import pillCode from './demos/tag-pill.demo.html?raw';
import iconCode from './demos/tag-icon.demo.html?raw';
import templateCode from './demos/tag-template.demo.html?raw';
import accessibilityCode from './demos/tag-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/tag.json';
import introContent from '../../../../content/docs/tag-intro.txt?raw';
import basicContent from '../../../../content/docs/tag-basic.txt?raw';
import severityContent from '../../../../content/docs/tag-severity.txt?raw';
import pillContent from '../../../../content/docs/tag-pill.txt?raw';
import iconContent from '../../../../content/docs/tag-icon.txt?raw';
import templateContent from '../../../../content/docs/tag-template.txt?raw';
import accessibilityContent from '../../../../content/docs/tag-accessibility.txt?raw';

const IMPORT_CODE = `import { IconComponent, TagComponent } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-severity', label: 'Severity' },
  { id: 'example-pill', label: 'Pill' },
  { id: 'example-icon', label: 'Icon' },
  { id: 'example-template', label: 'Template' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'Tag — MedraUi',
  meta: [
    {
      name: 'description',
      content: 'Tag component docs: status labels, severities, pill shapes, leading icons, custom templates, and accessibility guidance.',
    },
  ],
};

@Component({
  selector: 'app-docs-tag',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    TagBasicDemo,
    TagSeverityDemo,
    TagPillDemo,
    TagIconDemo,
    TagTemplateDemo,
    TagAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="Tag" slug="tag" [examples]="examples">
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
      <div class="mt-4"><app-tag-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-severity"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Severity
      </h2>
      <app-prose class="block" [content]="severityContent" />
      <div class="mt-4"><app-tag-severity-demo /></div>
      <div class="mt-3"><app-code-block [code]="severityCode" /></div>

      <h2
        id="example-pill"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Pill
      </h2>
      <app-prose class="block" [content]="pillContent" />
      <div class="mt-4"><app-tag-pill-demo /></div>
      <div class="mt-3"><app-code-block [code]="pillCode" /></div>

      <h2
        id="example-icon"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Icon
      </h2>
      <app-prose class="block" [content]="iconContent" />
      <div class="mt-4"><app-tag-icon-demo /></div>
      <div class="mt-3"><app-code-block [code]="iconCode" /></div>

      <h2
        id="example-template"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Template
      </h2>
      <app-prose class="block" [content]="templateContent" />
      <div class="mt-4"><app-tag-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="templateCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-tag-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsTag {
  protected readonly examples = EXAMPLES;
  protected readonly importCode = IMPORT_CODE;
  protected readonly introContent = introContent;
  protected readonly basicContent = basicContent;
  protected readonly basicCode = basicCode;
  protected readonly severityContent = severityContent;
  protected readonly severityCode = severityCode;
  protected readonly pillContent = pillContent;
  protected readonly pillCode = pillCode;
  protected readonly iconContent = iconContent;
  protected readonly iconCode = iconCode;
  protected readonly templateContent = templateContent;
  protected readonly templateCode = templateCode;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly accessibilityCode = accessibilityCode;
  protected readonly apiEntries = apiEntries as ApiEntry[];
}
