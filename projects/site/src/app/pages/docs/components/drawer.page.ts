import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { DrawerBasicDemo } from './demos/drawer-basic.demo';
import { DrawerPositionDemo } from './demos/drawer-position.demo';
import { DrawerFullScreenDemo } from './demos/drawer-full-screen.demo';
import { DrawerResponsiveDemo } from './demos/drawer-responsive.demo';
import { DrawerNonModalDemo } from './demos/drawer-non-modal.demo';
import { DrawerTemplateDemo } from './demos/drawer-template.demo';
import { DrawerHeadlessDemo } from './demos/drawer-headless.demo';
import { DrawerBehaviorDemo } from './demos/drawer-behavior.demo';
import { DrawerAccessibilityDemo } from './demos/drawer-accessibility.demo';

import basicCode from './demos/drawer-basic.demo.html?raw';
import positionCode from './demos/drawer-position.demo.html?raw';
import fullScreenCode from './demos/drawer-full-screen.demo.html?raw';
import responsiveCode from './demos/drawer-responsive.demo.html?raw';
import nonModalCode from './demos/drawer-non-modal.demo.html?raw';
import templateCode from './demos/drawer-template.demo.html?raw';
import headlessCode from './demos/drawer-headless.demo.html?raw';
import behaviorCode from './demos/drawer-behavior.demo.html?raw';
import accessibilityCode from './demos/drawer-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/drawer.json';
import introContent from '../../../../content/docs/drawer-intro.txt?raw';
import basicContent from '../../../../content/docs/drawer-basic.txt?raw';
import positionContent from '../../../../content/docs/drawer-position.txt?raw';
import fullScreenContent from '../../../../content/docs/drawer-full-screen.txt?raw';
import responsiveContent from '../../../../content/docs/drawer-responsive.txt?raw';
import nonModalContent from '../../../../content/docs/drawer-non-modal.txt?raw';
import templateContent from '../../../../content/docs/drawer-template.txt?raw';
import headlessContent from '../../../../content/docs/drawer-headless.txt?raw';
import behaviorContent from '../../../../content/docs/drawer-behavior.txt?raw';
import accessibilityContent from '../../../../content/docs/drawer-accessibility.txt?raw';

const IMPORT_CODE = `import { DrawerComponent, type DrawerHeadlessContext, type DrawerPosition } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-position', label: 'Position' },
  { id: 'example-full-screen', label: 'Full Screen' },
  { id: 'example-responsive', label: 'Responsive' },
  { id: 'example-non-modal', label: 'Non-modal' },
  { id: 'example-template', label: 'Template' },
  { id: 'example-headless', label: 'Headless' },
  { id: 'example-behavior', label: 'Behavior' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'Drawer — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'Drawer component docs: an inline panel that slides in from any edge or covers the screen, with modal and non-modal modes, responsive sizing, header, footer, close icon and headless templates, dismiss control and accessibility guidance.',
    },
  ],
};

@Component({
  selector: 'app-docs-drawer',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    DrawerBasicDemo,
    DrawerPositionDemo,
    DrawerFullScreenDemo,
    DrawerResponsiveDemo,
    DrawerNonModalDemo,
    DrawerTemplateDemo,
    DrawerHeadlessDemo,
    DrawerBehaviorDemo,
    DrawerAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="Drawer" slug="drawer" [examples]="examples">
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
      <div class="mt-4"><app-drawer-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-position"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Position
      </h2>
      <app-prose class="block" [content]="positionContent" />
      <div class="mt-4"><app-drawer-position-demo /></div>
      <div class="mt-3"><app-code-block [code]="positionCode" /></div>

      <h2
        id="example-full-screen"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Full Screen
      </h2>
      <app-prose class="block" [content]="fullScreenContent" />
      <div class="mt-4"><app-drawer-full-screen-demo /></div>
      <div class="mt-3"><app-code-block [code]="fullScreenCode" /></div>

      <h2
        id="example-responsive"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Responsive
      </h2>
      <app-prose class="block" [content]="responsiveContent" />
      <div class="mt-4"><app-drawer-responsive-demo /></div>
      <div class="mt-3"><app-code-block [code]="responsiveCode" /></div>

      <h2
        id="example-non-modal"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Non-modal
      </h2>
      <app-prose class="block" [content]="nonModalContent" />
      <div class="mt-4"><app-drawer-non-modal-demo /></div>
      <div class="mt-3"><app-code-block [code]="nonModalCode" /></div>

      <h2
        id="example-template"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Template
      </h2>
      <app-prose class="block" [content]="templateContent" />
      <div class="mt-4"><app-drawer-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="templateCode" /></div>

      <h2
        id="example-headless"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Headless
      </h2>
      <app-prose class="block" [content]="headlessContent" />
      <div class="mt-4"><app-drawer-headless-demo /></div>
      <div class="mt-3"><app-code-block [code]="headlessCode" /></div>

      <h2
        id="example-behavior"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Behavior
      </h2>
      <app-prose class="block" [content]="behaviorContent" />
      <div class="mt-4"><app-drawer-behavior-demo /></div>
      <div class="mt-3"><app-code-block [code]="behaviorCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-drawer-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsDrawer {
  protected readonly examples = EXAMPLES;
  protected readonly importCode = IMPORT_CODE;
  protected readonly introContent = introContent;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly basicCode = basicCode;
  protected readonly positionContent = positionContent;
  protected readonly positionCode = positionCode;
  protected readonly fullScreenContent = fullScreenContent;
  protected readonly fullScreenCode = fullScreenCode;
  protected readonly responsiveContent = responsiveContent;
  protected readonly responsiveCode = responsiveCode;
  protected readonly nonModalContent = nonModalContent;
  protected readonly nonModalCode = nonModalCode;
  protected readonly templateContent = templateContent;
  protected readonly templateCode = templateCode;
  protected readonly headlessContent = headlessContent;
  protected readonly headlessCode = headlessCode;
  protected readonly behaviorContent = behaviorContent;
  protected readonly behaviorCode = behaviorCode;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly accessibilityCode = accessibilityCode;
}
