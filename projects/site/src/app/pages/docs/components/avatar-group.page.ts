import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { AvatarGroupBasicDemo } from './demos/avatar-group-basic.demo';
import { AvatarGroupSizeDemo } from './demos/avatar-group-size.demo';
import { AvatarGroupOverflowDemo } from './demos/avatar-group-overflow.demo';
import { AvatarGroupRingDemo } from './demos/avatar-group-ring.demo';
import { AvatarGroupAccessibilityDemo } from './demos/avatar-group-accessibility.demo';

import basicCode from './demos/avatar-group-basic.demo.html?raw';
import sizeCode from './demos/avatar-group-size.demo.html?raw';
import overflowCode from './demos/avatar-group-overflow.demo.html?raw';
import ringCode from './demos/avatar-group-ring.demo.html?raw';
import accessibilityCode from './demos/avatar-group-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/avatar-group.json';
import introContent from '../../../../content/docs/avatar-group-intro.txt?raw';
import basicContent from '../../../../content/docs/avatar-group-basic.txt?raw';
import sizeContent from '../../../../content/docs/avatar-group-size.txt?raw';
import overflowContent from '../../../../content/docs/avatar-group-overflow.txt?raw';
import ringContent from '../../../../content/docs/avatar-group-ring.txt?raw';
import accessibilityContent from '../../../../content/docs/avatar-group-accessibility.txt?raw';

const IMPORT_CODE = `import { AvatarComponent, AvatarGroupComponent } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-size', label: 'Size' },
  { id: 'example-overflow', label: 'Overflow' },
  { id: 'example-ring', label: 'Ring' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'AvatarGroup — MedraUi',
  meta: [
    {
      name: 'description',
      content: 'AvatarGroup component docs: stacked facepiles, sizes and shapes, +N overflow tiles, separator rings, and accessibility guidance.',
    },
  ],
};

@Component({
  selector: 'app-docs-avatar-group',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    AvatarGroupBasicDemo,
    AvatarGroupSizeDemo,
    AvatarGroupOverflowDemo,
    AvatarGroupRingDemo,
    AvatarGroupAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="AvatarGroup" slug="avatar-group" [examples]="examples">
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
      <div class="mt-4"><app-avatar-group-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-size"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Size
      </h2>
      <app-prose class="block" [content]="sizeContent" />
      <div class="mt-4"><app-avatar-group-size-demo /></div>
      <div class="mt-3"><app-code-block [code]="sizeCode" /></div>

      <h2
        id="example-overflow"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Overflow
      </h2>
      <app-prose class="block" [content]="overflowContent" />
      <div class="mt-4"><app-avatar-group-overflow-demo /></div>
      <div class="mt-3"><app-code-block [code]="overflowCode" /></div>

      <h2
        id="example-ring"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Ring
      </h2>
      <app-prose class="block" [content]="ringContent" />
      <div class="mt-4"><app-avatar-group-ring-demo /></div>
      <div class="mt-3"><app-code-block [code]="ringCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-avatar-group-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsAvatarGroup {
  protected readonly examples = EXAMPLES;
  protected readonly introContent = introContent;
  protected readonly importCode = IMPORT_CODE;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly basicCode = basicCode;
  protected readonly sizeContent = sizeContent;
  protected readonly sizeCode = sizeCode;
  protected readonly overflowContent = overflowContent;
  protected readonly overflowCode = overflowCode;
  protected readonly ringContent = ringContent;
  protected readonly ringCode = ringCode;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly accessibilityCode = accessibilityCode;
}
