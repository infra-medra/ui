import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { TreeSelectBasicDemo } from './demos/tree-select-basic.demo';
import { TreeSelectFilterableDemo } from './demos/tree-select-filterable.demo';
import { TreeSelectLoadingDemo } from './demos/tree-select-loading.demo';
import { TreeSelectSizesDemo } from './demos/tree-select-sizes.demo';
import { TreeSelectFilledDemo } from './demos/tree-select-filled.demo';
import { TreeSelectFluidDemo } from './demos/tree-select-fluid.demo';
import { TreeSelectDisabledDemo } from './demos/tree-select-disabled.demo';
import { TreeSelectInvalidDemo } from './demos/tree-select-invalid.demo';
import { TreeSelectMultipleDemo } from './demos/tree-select-multiple.demo';
import { TreeSelectCheckboxDemo } from './demos/tree-select-checkbox.demo';
import { TreeSelectTemplateDemo } from './demos/tree-select-template.demo';
import { TreeSelectVirtualScrollDemo } from './demos/tree-select-virtual-scroll.demo';
import { TreeSelectLazyDemo } from './demos/tree-select-lazy.demo';
import { TreeSelectFloatLabelDemo } from './demos/tree-select-float-label.demo';
import { TreeSelectIftaLabelDemo } from './demos/tree-select-ifta-label.demo';
import { TreeSelectTemplateDrivenDemo } from './demos/tree-select-template-driven.demo';
import { TreeSelectReactiveFormsDemo } from './demos/tree-select-reactive-forms.demo';
import { TreeSelectSignalFormsDemo } from './demos/tree-select-signal-forms.demo';
import { TreeSelectAccessibilityDemo } from './demos/tree-select-accessibility.demo';

import treeSelectBasicCode from './demos/tree-select-basic.demo.html?raw';
import treeSelectFilterableCode from './demos/tree-select-filterable.demo.html?raw';
import treeSelectLoadingCode from './demos/tree-select-loading.demo.html?raw';
import treeSelectSizesCode from './demos/tree-select-sizes.demo.html?raw';
import treeSelectFilledCode from './demos/tree-select-filled.demo.html?raw';
import treeSelectFluidCode from './demos/tree-select-fluid.demo.html?raw';
import treeSelectDisabledCode from './demos/tree-select-disabled.demo.html?raw';
import treeSelectInvalidCode from './demos/tree-select-invalid.demo.html?raw';
import treeSelectMultipleCode from './demos/tree-select-multiple.demo.html?raw';
import treeSelectCheckboxCode from './demos/tree-select-checkbox.demo.html?raw';
import treeSelectTemplateCode from './demos/tree-select-template.demo.html?raw';
import treeSelectVirtualScrollCode from './demos/tree-select-virtual-scroll.demo.html?raw';
import treeSelectLazyCode from './demos/tree-select-lazy.demo.html?raw';
import treeSelectFloatLabelCode from './demos/tree-select-float-label.demo.html?raw';
import treeSelectIftaLabelCode from './demos/tree-select-ifta-label.demo.html?raw';
import treeSelectTemplateDrivenCode from './demos/tree-select-template-driven.demo.html?raw';
import treeSelectReactiveFormsCode from './demos/tree-select-reactive-forms.demo.html?raw';
import treeSelectSignalFormsCode from './demos/tree-select-signal-forms.demo.html?raw';
import treeSelectAccessibilityCode from './demos/tree-select-accessibility.demo.html?raw';

import apiEntries from '../../../../content/api/tree-select.json';
import introContent from '../../../../content/docs/tree-select-intro.txt?raw';
import basicContent from '../../../../content/docs/tree-select-basic.txt?raw';
import filterableContent from '../../../../content/docs/tree-select-filterable.txt?raw';
import loadingContent from '../../../../content/docs/tree-select-loading.txt?raw';
import sizesContent from '../../../../content/docs/tree-select-sizes.txt?raw';
import filledContent from '../../../../content/docs/tree-select-filled.txt?raw';
import fluidContent from '../../../../content/docs/tree-select-fluid.txt?raw';
import disabledContent from '../../../../content/docs/tree-select-disabled.txt?raw';
import invalidContent from '../../../../content/docs/tree-select-invalid.txt?raw';
import multipleContent from '../../../../content/docs/tree-select-multiple.txt?raw';
import checkboxContent from '../../../../content/docs/tree-select-checkbox.txt?raw';
import templateContent from '../../../../content/docs/tree-select-template.txt?raw';
import virtualScrollContent from '../../../../content/docs/tree-select-virtual-scroll.txt?raw';
import lazyContent from '../../../../content/docs/tree-select-lazy.txt?raw';
import floatLabelContent from '../../../../content/docs/tree-select-float-label.txt?raw';
import iftaLabelContent from '../../../../content/docs/tree-select-ifta-label.txt?raw';
import templateDrivenContent from '../../../../content/docs/tree-select-template-driven.txt?raw';
import reactiveFormsContent from '../../../../content/docs/tree-select-reactive-forms.txt?raw';
import signalFormsContent from '../../../../content/docs/tree-select-signal-forms.txt?raw';
import accessibilityContent from '../../../../content/docs/tree-select-accessibility.txt?raw';

const IMPORT_CODE = `import { TreeSelectComponent, type TreeNode } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-filter-clear', label: 'Filter & Clear' },
  { id: 'example-loading', label: 'Loading' },
  { id: 'example-sizes', label: 'Sizes' },
  { id: 'example-filled', label: 'Filled' },
  { id: 'example-fluid', label: 'Fluid' },
  { id: 'example-disabled', label: 'Disabled' },
  { id: 'example-invalid', label: 'Invalid' },
  { id: 'example-multiple', label: 'Multiple' },
  { id: 'example-checkbox', label: 'Checkbox' },
  { id: 'example-template', label: 'Template' },
  { id: 'example-virtual-scroll', label: 'Virtual Scroll' },
  { id: 'example-lazy', label: 'Lazy' },
  { id: 'example-float-label', label: 'Float Label' },
  { id: 'example-ifta-label', label: 'Ifta Label' },
  { id: 'example-template-driven', label: 'Template Driven' },
  { id: 'example-reactive-forms', label: 'Reactive Forms' },
  { id: 'example-signal-forms', label: 'Signal Forms' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'TreeSelect — MedraUi',
  meta: [
    {
      name: 'description',
      content: 'TreeSelect component docs: a Select-style trigger that opens a Tree picker in a floating panel, with live examples and the full API reference.',
    },
  ],
};

@Component({
  selector: 'app-docs-tree-select',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    TreeSelectBasicDemo,
    TreeSelectFilterableDemo,
    TreeSelectLoadingDemo,
    TreeSelectSizesDemo,
    TreeSelectFilledDemo,
    TreeSelectFluidDemo,
    TreeSelectDisabledDemo,
    TreeSelectInvalidDemo,
    TreeSelectMultipleDemo,
    TreeSelectCheckboxDemo,
    TreeSelectTemplateDemo,
    TreeSelectVirtualScrollDemo,
    TreeSelectLazyDemo,
    TreeSelectFloatLabelDemo,
    TreeSelectIftaLabelDemo,
    TreeSelectTemplateDrivenDemo,
    TreeSelectReactiveFormsDemo,
    TreeSelectSignalFormsDemo,
    TreeSelectAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="TreeSelect" slug="tree-select" [examples]="examples">
      <app-prose class="mt-4 block" [content]="introContent" />

      <h2 class="mt-8 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Import</h2>
      <app-code-block [code]="importCode" />

      <h2 id="example-basic" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Basic</h2>
      <app-prose class="block" [content]="basicContent" />
      <div class="mt-4">
        <app-tree-select-basic-demo />
        <div class="mt-3"><app-code-block [code]="treeSelectBasicCode" /></div>
      </div>

      <h2 id="example-filter-clear" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Filter &amp; Clear</h2>
      <app-prose class="block" [content]="filterableContent" />
      <div class="mt-4">
        <app-tree-select-filterable-demo />
        <div class="mt-3"><app-code-block [code]="treeSelectFilterableCode" /></div>
      </div>

      <h2 id="example-loading" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Loading</h2>
      <app-prose class="block" [content]="loadingContent" />
      <div class="mt-4">
        <app-tree-select-loading-demo />
        <div class="mt-3"><app-code-block [code]="treeSelectLoadingCode" /></div>
      </div>

      <h2 id="example-sizes" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Sizes</h2>
      <app-prose class="block" [content]="sizesContent" />
      <div class="mt-4">
        <app-tree-select-sizes-demo />
        <div class="mt-3"><app-code-block [code]="treeSelectSizesCode" /></div>
      </div>

      <h2 id="example-filled" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Filled</h2>
      <app-prose class="block" [content]="filledContent" />
      <div class="mt-4">
        <app-tree-select-filled-demo />
        <div class="mt-3"><app-code-block [code]="treeSelectFilledCode" /></div>
      </div>

      <h2 id="example-fluid" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Fluid</h2>
      <app-prose class="block" [content]="fluidContent" />
      <div class="mt-4">
        <app-tree-select-fluid-demo />
        <div class="mt-3"><app-code-block [code]="treeSelectFluidCode" /></div>
      </div>

      <h2 id="example-disabled" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Disabled</h2>
      <app-prose class="block" [content]="disabledContent" />
      <div class="mt-4">
        <app-tree-select-disabled-demo />
        <div class="mt-3"><app-code-block [code]="treeSelectDisabledCode" /></div>
      </div>

      <h2 id="example-invalid" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Invalid</h2>
      <app-prose class="block" [content]="invalidContent" />
      <div class="mt-4">
        <app-tree-select-invalid-demo />
        <div class="mt-3"><app-code-block [code]="treeSelectInvalidCode" /></div>
      </div>

      <h2 id="example-multiple" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Multiple</h2>
      <app-prose class="block" [content]="multipleContent" />
      <div class="mt-4">
        <app-tree-select-multiple-demo />
        <div class="mt-3"><app-code-block [code]="treeSelectMultipleCode" /></div>
      </div>

      <h2 id="example-checkbox" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Checkbox</h2>
      <app-prose class="block" [content]="checkboxContent" />
      <div class="mt-4">
        <app-tree-select-checkbox-demo />
        <div class="mt-3"><app-code-block [code]="treeSelectCheckboxCode" /></div>
      </div>

      <h2 id="example-template" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Template</h2>
      <app-prose class="block" [content]="templateContent" />
      <div class="mt-4">
        <app-tree-select-template-demo />
        <div class="mt-3"><app-code-block [code]="treeSelectTemplateCode" /></div>
      </div>

      <h2 id="example-virtual-scroll" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Virtual Scroll</h2>
      <app-prose class="block" [content]="virtualScrollContent" />
      <div class="mt-4">
        <app-tree-select-virtual-scroll-demo />
        <div class="mt-3"><app-code-block [code]="treeSelectVirtualScrollCode" /></div>
      </div>

      <h2 id="example-lazy" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Lazy</h2>
      <app-prose class="block" [content]="lazyContent" />
      <div class="mt-4">
        <app-tree-select-lazy-demo />
        <div class="mt-3"><app-code-block [code]="treeSelectLazyCode" /></div>
      </div>

      <h2 id="example-float-label" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Float Label</h2>
      <app-prose class="block" [content]="floatLabelContent" />
      <div class="mt-4">
        <app-tree-select-float-label-demo />
        <div class="mt-3"><app-code-block [code]="treeSelectFloatLabelCode" /></div>
      </div>

      <h2 id="example-ifta-label" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Ifta Label</h2>
      <app-prose class="block" [content]="iftaLabelContent" />
      <div class="mt-4">
        <app-tree-select-ifta-label-demo />
        <div class="mt-3"><app-code-block [code]="treeSelectIftaLabelCode" /></div>
      </div>

      <h2 id="example-template-driven" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Template Driven</h2>
      <app-prose class="block" [content]="templateDrivenContent" />
      <div class="mt-4">
        <app-tree-select-template-driven-demo />
        <div class="mt-3"><app-code-block [code]="treeSelectTemplateDrivenCode" /></div>
      </div>

      <h2 id="example-reactive-forms" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Reactive Forms</h2>
      <app-prose class="block" [content]="reactiveFormsContent" />
      <div class="mt-4">
        <app-tree-select-reactive-forms-demo />
        <div class="mt-3"><app-code-block [code]="treeSelectReactiveFormsCode" /></div>
      </div>

      <h2 id="example-signal-forms" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Signal Forms</h2>
      <app-prose class="block" [content]="signalFormsContent" />
      <div class="mt-4">
        <app-tree-select-signal-forms-demo />
        <div class="mt-3"><app-code-block [code]="treeSelectSignalFormsCode" /></div>
      </div>

      <h2 id="example-accessibility" class="mt-10 mb-3 font-display text-lg font-medium text-surface-900 dark:text-surface-50">Accessibility</h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4">
        <app-tree-select-accessibility-demo />
        <div class="mt-3"><app-code-block [code]="treeSelectAccessibilityCode" /></div>
      </div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsTreeSelect {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly basicContent = basicContent;
  protected readonly filterableContent = filterableContent;
  protected readonly loadingContent = loadingContent;
  protected readonly sizesContent = sizesContent;
  protected readonly filledContent = filledContent;
  protected readonly fluidContent = fluidContent;
  protected readonly disabledContent = disabledContent;
  protected readonly invalidContent = invalidContent;
  protected readonly multipleContent = multipleContent;
  protected readonly checkboxContent = checkboxContent;
  protected readonly templateContent = templateContent;
  protected readonly virtualScrollContent = virtualScrollContent;
  protected readonly lazyContent = lazyContent;
  protected readonly floatLabelContent = floatLabelContent;
  protected readonly iftaLabelContent = iftaLabelContent;
  protected readonly templateDrivenContent = templateDrivenContent;
  protected readonly reactiveFormsContent = reactiveFormsContent;
  protected readonly signalFormsContent = signalFormsContent;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly treeSelectBasicCode = treeSelectBasicCode;
  protected readonly treeSelectFilterableCode = treeSelectFilterableCode;
  protected readonly treeSelectLoadingCode = treeSelectLoadingCode;
  protected readonly treeSelectSizesCode = treeSelectSizesCode;
  protected readonly treeSelectFilledCode = treeSelectFilledCode;
  protected readonly treeSelectFluidCode = treeSelectFluidCode;
  protected readonly treeSelectDisabledCode = treeSelectDisabledCode;
  protected readonly treeSelectInvalidCode = treeSelectInvalidCode;
  protected readonly treeSelectMultipleCode = treeSelectMultipleCode;
  protected readonly treeSelectCheckboxCode = treeSelectCheckboxCode;
  protected readonly treeSelectTemplateCode = treeSelectTemplateCode;
  protected readonly treeSelectVirtualScrollCode = treeSelectVirtualScrollCode;
  protected readonly treeSelectLazyCode = treeSelectLazyCode;
  protected readonly treeSelectFloatLabelCode = treeSelectFloatLabelCode;
  protected readonly treeSelectIftaLabelCode = treeSelectIftaLabelCode;
  protected readonly treeSelectTemplateDrivenCode = treeSelectTemplateDrivenCode;
  protected readonly treeSelectReactiveFormsCode = treeSelectReactiveFormsCode;
  protected readonly treeSelectSignalFormsCode = treeSelectSignalFormsCode;
  protected readonly treeSelectAccessibilityCode = treeSelectAccessibilityCode;
}
