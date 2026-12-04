import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { ChipBasicDemo } from './demos/chip-basic.demo';
import { ChipIconDemo } from './demos/chip-icon.demo';
import { ChipImageDemo } from './demos/chip-image.demo';
import { ChipTemplateDemo } from './demos/chip-template.demo';
import { ChipAccessibilityDemo } from './demos/chip-accessibility.demo';

import basicCode from './demos/chip-basic.demo.html?raw';
import iconCode from './demos/chip-icon.demo.html?raw';
import imageCode from './demos/chip-image.demo.html?raw';
import templateCode from './demos/chip-template.demo.html?raw';
import accessibilityCode from './demos/chip-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/chip.json';
import introContent from '../../../../content/docs/chip-intro.txt?raw';
import basicContent from '../../../../content/docs/chip-basic.txt?raw';
import iconContent from '../../../../content/docs/chip-icon.txt?raw';
import imageContent from '../../../../content/docs/chip-image.txt?raw';
import templateContent from '../../../../content/docs/chip-template.txt?raw';
import accessibilityContent from '../../../../content/docs/chip-accessibility.txt?raw';

const IMPORT_CODE = `import { ChipComponent } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-icon', label: 'Icon' },
  { id: 'example-image', label: 'Image' },
  { id: 'example-template', label: 'Template' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'Chip — MedraUi',
  meta: [
    {
      name: 'description',
      content: 'Chip component docs: entity pills, leading icons, images with fallback, custom remove templates, and accessibility guidance.',
    },
  ],
};

@Component({
  selector: 'app-docs-chip',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    ChipBasicDemo,
    ChipIconDemo,
    ChipImageDemo,
    ChipTemplateDemo,
    ChipAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="Chip" slug="chip" [examples]="examples">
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
      <div class="mt-4"><app-chip-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-icon"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Icon
      </h2>
      <app-prose class="block" [content]="iconContent" />
      <div class="mt-4"><app-chip-icon-demo /></div>
      <div class="mt-3"><app-code-block [code]="iconCode" /></div>

      <h2
        id="example-image"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Image
      </h2>
      <app-prose class="block" [content]="imageContent" />
      <div class="mt-4"><app-chip-image-demo /></div>
      <div class="mt-3"><app-code-block [code]="imageCode" /></div>

      <h2
        id="example-template"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Template
      </h2>
      <app-prose class="block" [content]="templateContent" />
      <div class="mt-4"><app-chip-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="templateCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-chip-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsChip {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly basicCode = basicCode;
  protected readonly iconContent = iconContent;
  protected readonly iconCode = iconCode;
  protected readonly imageContent = imageContent;
  protected readonly imageCode = imageCode;
  protected readonly templateContent = templateContent;
  protected readonly templateCode = templateCode;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly accessibilityCode = accessibilityCode;
}
