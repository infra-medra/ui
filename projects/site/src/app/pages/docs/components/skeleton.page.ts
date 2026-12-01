import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { SkeletonBasicDemo } from './demos/skeleton-basic.demo';
import { SkeletonShapesDemo } from './demos/skeleton-shapes.demo';
import { SkeletonColorDemo } from './demos/skeleton-color.demo';
import { SkeletonCardDemo } from './demos/skeleton-card.demo';
import { SkeletonListDemo } from './demos/skeleton-list.demo';
import { SkeletonDataTableDemo } from './demos/skeleton-data-table.demo';
import { SkeletonGridDemo } from './demos/skeleton-grid.demo';
import { SkeletonAccessibilityDemo } from './demos/skeleton-accessibility.demo';

import basicCode from './demos/skeleton-basic.demo.html?raw';
import shapesCode from './demos/skeleton-shapes.demo.html?raw';
import colorCode from './demos/skeleton-color.demo.html?raw';
import cardCode from './demos/skeleton-card.demo.html?raw';
import listCode from './demos/skeleton-list.demo.html?raw';
import dataTableCode from './demos/skeleton-data-table.demo.html?raw';
import gridCode from './demos/skeleton-grid.demo.html?raw';
import accessibilityCode from './demos/skeleton-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/skeleton.json';
import introContent from '../../../../content/docs/skeleton-intro.txt?raw';
import basicContent from '../../../../content/docs/skeleton-basic.txt?raw';
import shapesContent from '../../../../content/docs/skeleton-shapes.txt?raw';
import colorContent from '../../../../content/docs/skeleton-color.txt?raw';
import cardContent from '../../../../content/docs/skeleton-card.txt?raw';
import listContent from '../../../../content/docs/skeleton-list.txt?raw';
import dataTableContent from '../../../../content/docs/skeleton-data-table.txt?raw';
import gridContent from '../../../../content/docs/skeleton-grid.txt?raw';
import accessibilityContent from '../../../../content/docs/skeleton-accessibility.txt?raw';

const IMPORT_CODE = `import { SkeletonComponent } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-shapes', label: 'Shapes' },
  { id: 'example-color', label: 'Color' },
  { id: 'example-card', label: 'Card' },
  { id: 'example-list', label: 'List' },
  { id: 'example-data-table', label: 'DataTable' },
  { id: 'example-grid', label: 'Grid' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'Skeleton — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'Skeleton component docs: loading placeholders in any size and shape, custom colors, card, list, table and grid layouts, and accessibility guidance.',
    },
  ],
};

@Component({
  selector: 'app-docs-skeleton',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    SkeletonBasicDemo,
    SkeletonShapesDemo,
    SkeletonColorDemo,
    SkeletonCardDemo,
    SkeletonListDemo,
    SkeletonDataTableDemo,
    SkeletonGridDemo,
    SkeletonAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="Skeleton" slug="skeleton" [examples]="examples">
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
      <div class="mt-4"><app-skeleton-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-shapes"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Shapes
      </h2>
      <app-prose class="block" [content]="shapesContent" />
      <div class="mt-4"><app-skeleton-shapes-demo /></div>
      <div class="mt-3"><app-code-block [code]="shapesCode" /></div>

      <h2
        id="example-color"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Color
      </h2>
      <app-prose class="block" [content]="colorContent" />
      <div class="mt-4"><app-skeleton-color-demo /></div>
      <div class="mt-3"><app-code-block [code]="colorCode" /></div>

      <h2
        id="example-card"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Card
      </h2>
      <app-prose class="block" [content]="cardContent" />
      <div class="mt-4"><app-skeleton-card-demo /></div>
      <div class="mt-3"><app-code-block [code]="cardCode" /></div>

      <h2
        id="example-list"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        List
      </h2>
      <app-prose class="block" [content]="listContent" />
      <div class="mt-4"><app-skeleton-list-demo /></div>
      <div class="mt-3"><app-code-block [code]="listCode" /></div>

      <h2
        id="example-data-table"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        DataTable
      </h2>
      <app-prose class="block" [content]="dataTableContent" />
      <div class="mt-4"><app-skeleton-data-table-demo /></div>
      <div class="mt-3"><app-code-block [code]="dataTableCode" /></div>

      <h2
        id="example-grid"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Grid
      </h2>
      <app-prose class="block" [content]="gridContent" />
      <div class="mt-4"><app-skeleton-grid-demo /></div>
      <div class="mt-3"><app-code-block [code]="gridCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-skeleton-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsSkeleton {
  protected readonly examples = EXAMPLES;
  protected readonly importCode = IMPORT_CODE;
  protected readonly introContent = introContent;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly basicCode = basicCode;
  protected readonly shapesContent = shapesContent;
  protected readonly shapesCode = shapesCode;
  protected readonly colorContent = colorContent;
  protected readonly colorCode = colorCode;
  protected readonly cardContent = cardContent;
  protected readonly cardCode = cardCode;
  protected readonly listContent = listContent;
  protected readonly listCode = listCode;
  protected readonly dataTableContent = dataTableContent;
  protected readonly dataTableCode = dataTableCode;
  protected readonly gridContent = gridContent;
  protected readonly gridCode = gridCode;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly accessibilityCode = accessibilityCode;
}
