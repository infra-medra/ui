import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { OrganizationChartBasicDemo } from './demos/organization-chart-basic.demo';
import { OrganizationChartCollapsibleDemo } from './demos/organization-chart-collapsible.demo';
import { OrganizationChartControlledDemo } from './demos/organization-chart-controlled.demo';
import { OrganizationChartContentDemo } from './demos/organization-chart-content.demo';
import { OrganizationChartSingleSelectionDemo } from './demos/organization-chart-single-selection.demo';
import { OrganizationChartMultipleSelectionDemo } from './demos/organization-chart-multiple-selection.demo';
import { OrganizationChartCheckboxSelectionDemo } from './demos/organization-chart-checkbox-selection.demo';
import { OrganizationChartAccessibilityDemo } from './demos/organization-chart-accessibility.demo';
import { OrganizationChartCanvasDemo } from './demos/organization-chart-canvas.demo';
import { OrganizationChartCanvasLargeDemo } from './demos/organization-chart-canvas-large.demo';
import basicCode from './demos/organization-chart-basic.demo.html?raw';
import collapsibleCode from './demos/organization-chart-collapsible.demo.html?raw';
import controlledCode from './demos/organization-chart-controlled.demo.html?raw';
import contentCode from './demos/organization-chart-content.demo.html?raw';
import singleSelectionCode from './demos/organization-chart-single-selection.demo.html?raw';
import multipleSelectionCode from './demos/organization-chart-multiple-selection.demo.html?raw';
import checkboxSelectionCode from './demos/organization-chart-checkbox-selection.demo.html?raw';
import accessibilityCode from './demos/organization-chart-accessibility.demo.html?raw';
import canvasCode from './demos/organization-chart-canvas.demo.html?raw';
import canvasLargeCode from './demos/organization-chart-canvas-large.demo.html?raw';
import apiEntries from '../../../../content/api/organization-chart.json';
import introContent from '../../../../content/docs/organization-chart-intro.txt?raw';
import basicContent from '../../../../content/docs/organization-chart-basic.txt?raw';
import collapsibleContent from '../../../../content/docs/organization-chart-collapsible.txt?raw';
import controlledContent from '../../../../content/docs/organization-chart-controlled.txt?raw';
import contentContent from '../../../../content/docs/organization-chart-content.txt?raw';
import singleSelectionContent from '../../../../content/docs/organization-chart-single-selection.txt?raw';
import multipleSelectionContent from '../../../../content/docs/organization-chart-multiple-selection.txt?raw';
import checkboxSelectionContent from '../../../../content/docs/organization-chart-checkbox-selection.txt?raw';
import accessibilityContent from '../../../../content/docs/organization-chart-accessibility.txt?raw';
import canvasContent from '../../../../content/docs/organization-chart-canvas.txt?raw';
import canvasLargeContent from '../../../../content/docs/organization-chart-canvas-large.txt?raw';

const IMPORT_CODE = `import { OrganizationChartComponent, type OrgChartNode } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-collapsible', label: 'Collapsible' },
  { id: 'example-controlled', label: 'Controlled' },
  { id: 'example-content', label: 'Content' },
  { id: 'example-single-selection', label: 'Single selection' },
  { id: 'example-multiple-selection', label: 'Multiple selection' },
  { id: 'example-checkbox-selection', label: 'Checkbox selection' },
  { id: 'example-canvas', label: 'Canvas' },
  { id: 'example-canvas-large', label: 'Large charts' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'OrganizationChart — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'OrganizationChart component docs: a hierarchy drawn with CSS connector lines, with collapsible and controlled branches, custom node content, single, multiple and cascading checkbox selection, tree semantics and keyboard navigation.',
    },
  ],
};

@Component({
  selector: 'app-docs-organization-chart',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    OrganizationChartBasicDemo,
    OrganizationChartCollapsibleDemo,
    OrganizationChartControlledDemo,
    OrganizationChartContentDemo,
    OrganizationChartSingleSelectionDemo,
    OrganizationChartMultipleSelectionDemo,
    OrganizationChartCheckboxSelectionDemo,
    OrganizationChartAccessibilityDemo,
    OrganizationChartCanvasDemo,
    OrganizationChartCanvasLargeDemo,
  ],
  template: `
    <app-component-doc title="OrganizationChart" slug="organization-chart" [examples]="examples">
      <app-prose class="mt-4 block" [content]="introContent" />

      <h2 class="mt-8 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Import</h2>
      <app-code-block [code]="importCode" />

      <h2 id="example-basic" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Basic</h2>
      <app-prose class="block" [content]="basicContent" />
      <div class="mt-4"><app-organization-chart-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2 id="example-collapsible" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Collapsible</h2>
      <app-prose class="block" [content]="collapsibleContent" />
      <div class="mt-4"><app-organization-chart-collapsible-demo /></div>
      <div class="mt-3"><app-code-block [code]="collapsibleCode" /></div>

      <h2 id="example-controlled" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Controlled</h2>
      <app-prose class="block" [content]="controlledContent" />
      <div class="mt-4"><app-organization-chart-controlled-demo /></div>
      <div class="mt-3"><app-code-block [code]="controlledCode" /></div>

      <h2 id="example-content" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Content</h2>
      <app-prose class="block" [content]="contentContent" />
      <div class="mt-4"><app-organization-chart-content-demo /></div>
      <div class="mt-3"><app-code-block [code]="contentCode" /></div>

      <h2 id="example-single-selection" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Single selection</h2>
      <app-prose class="block" [content]="singleSelectionContent" />
      <div class="mt-4"><app-organization-chart-single-selection-demo /></div>
      <div class="mt-3"><app-code-block [code]="singleSelectionCode" /></div>

      <h2 id="example-multiple-selection" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Multiple selection</h2>
      <app-prose class="block" [content]="multipleSelectionContent" />
      <div class="mt-4"><app-organization-chart-multiple-selection-demo /></div>
      <div class="mt-3"><app-code-block [code]="multipleSelectionCode" /></div>

      <h2 id="example-checkbox-selection" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Checkbox selection</h2>
      <app-prose class="block" [content]="checkboxSelectionContent" />
      <div class="mt-4"><app-organization-chart-checkbox-selection-demo /></div>
      <div class="mt-3"><app-code-block [code]="checkboxSelectionCode" /></div>

      <h2 id="example-canvas" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Canvas</h2>
      <app-prose class="block" [content]="canvasContent" />
      <div class="mt-4"><app-organization-chart-canvas-demo /></div>
      <div class="mt-3"><app-code-block [code]="canvasCode" /></div>

      <h2 id="example-canvas-large" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Large charts</h2>
      <app-prose class="block" [content]="canvasLargeContent" />
      <div class="mt-4"><app-organization-chart-canvas-large-demo /></div>
      <div class="mt-3"><app-code-block [code]="canvasLargeCode" /></div>

      <h2 id="example-accessibility" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Accessibility</h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-organization-chart-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsOrganizationChart {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly basicContent = basicContent;
  protected readonly collapsibleContent = collapsibleContent;
  protected readonly controlledContent = controlledContent;
  protected readonly contentContent = contentContent;
  protected readonly singleSelectionContent = singleSelectionContent;
  protected readonly multipleSelectionContent = multipleSelectionContent;
  protected readonly checkboxSelectionContent = checkboxSelectionContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly canvasContent = canvasContent;
  protected readonly canvasLargeContent = canvasLargeContent;
  protected readonly basicCode = basicCode;
  protected readonly collapsibleCode = collapsibleCode;
  protected readonly controlledCode = controlledCode;
  protected readonly contentCode = contentCode;
  protected readonly singleSelectionCode = singleSelectionCode;
  protected readonly multipleSelectionCode = multipleSelectionCode;
  protected readonly checkboxSelectionCode = checkboxSelectionCode;
  protected readonly accessibilityCode = accessibilityCode;
  protected readonly canvasCode = canvasCode;
  protected readonly canvasLargeCode = canvasLargeCode;
  protected readonly apiEntries = apiEntries as ApiEntry[];
}
