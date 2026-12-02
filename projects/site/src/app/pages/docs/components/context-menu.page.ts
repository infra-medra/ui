import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { ContextMenuBasicDemo } from './demos/context-menu-basic.demo';
import { ContextMenuSubmenuDemo } from './demos/context-menu-submenu.demo';
import { ContextMenuGlobalDemo } from './demos/context-menu-global.demo';
import { ContextMenuCommandDemo } from './demos/context-menu-command.demo';
import { ContextMenuTemplateDemo } from './demos/context-menu-template.demo';
import { ContextMenuRouterDemo } from './demos/context-menu-router.demo';
import { ContextMenuAccessibilityDemo } from './demos/context-menu-accessibility.demo';

import basicCode from './demos/context-menu-basic.demo.html?raw';
import submenuCode from './demos/context-menu-submenu.demo.html?raw';
import globalCode from './demos/context-menu-global.demo.html?raw';
import commandCode from './demos/context-menu-command.demo.html?raw';
import templateCode from './demos/context-menu-template.demo.html?raw';
import routerCode from './demos/context-menu-router.demo.html?raw';
import accessibilityCode from './demos/context-menu-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/context-menu.json';
import introContent from '../../../../content/docs/context-menu-intro.txt?raw';
import basicContent from '../../../../content/docs/context-menu-basic.txt?raw';
import submenuContent from '../../../../content/docs/context-menu-submenu.txt?raw';
import globalContent from '../../../../content/docs/context-menu-global.txt?raw';
import commandContent from '../../../../content/docs/context-menu-command.txt?raw';
import templateContent from '../../../../content/docs/context-menu-template.txt?raw';
import routerContent from '../../../../content/docs/context-menu-router.txt?raw';
import accessibilityContent from '../../../../content/docs/context-menu-accessibility.txt?raw';

const IMPORT_CODE = `import { ContextMenuDirective, type TieredMenuItem } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-submenu', label: 'Submenu' },
  { id: 'example-global', label: 'Global' },
  { id: 'example-command', label: 'Command' },
  { id: 'example-template', label: 'Template' },
  { id: 'example-router', label: 'Router' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'ContextMenu — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'ContextMenu component docs: a menu at the pointer on right-click, with submenus, a page-wide mode, one menu for a list, custom items, Router links and keyboard access.',
    },
  ],
};

@Component({
  selector: 'app-docs-context-menu',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    ContextMenuBasicDemo,
    ContextMenuSubmenuDemo,
    ContextMenuGlobalDemo,
    ContextMenuCommandDemo,
    ContextMenuTemplateDemo,
    ContextMenuRouterDemo,
    ContextMenuAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="ContextMenu" slug="context-menu" [examples]="examples">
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
      <div class="mt-4"><app-context-menu-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-submenu"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Submenu
      </h2>
      <app-prose class="block" [content]="submenuContent" />
      <div class="mt-4"><app-context-menu-submenu-demo /></div>
      <div class="mt-3"><app-code-block [code]="submenuCode" /></div>

      <h2
        id="example-global"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Global
      </h2>
      <app-prose class="block" [content]="globalContent" />
      <div class="mt-4"><app-context-menu-global-demo /></div>
      <div class="mt-3"><app-code-block [code]="globalCode" /></div>

      <h2
        id="example-command"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Command
      </h2>
      <app-prose class="block" [content]="commandContent" />
      <div class="mt-4"><app-context-menu-command-demo /></div>
      <div class="mt-3"><app-code-block [code]="commandCode" /></div>

      <h2
        id="example-template"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Template
      </h2>
      <app-prose class="block" [content]="templateContent" />
      <div class="mt-4"><app-context-menu-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="templateCode" /></div>

      <h2
        id="example-router"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Router
      </h2>
      <app-prose class="block" [content]="routerContent" />
      <div class="mt-4"><app-context-menu-router-demo /></div>
      <div class="mt-3"><app-code-block [code]="routerCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-context-menu-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsContextMenu {
  protected readonly examples = EXAMPLES;
  protected readonly importCode = IMPORT_CODE;
  protected readonly introContent = introContent;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly basicCode = basicCode;
  protected readonly submenuContent = submenuContent;
  protected readonly submenuCode = submenuCode;
  protected readonly globalContent = globalContent;
  protected readonly globalCode = globalCode;
  protected readonly commandContent = commandContent;
  protected readonly commandCode = commandCode;
  protected readonly templateContent = templateContent;
  protected readonly templateCode = templateCode;
  protected readonly routerContent = routerContent;
  protected readonly routerCode = routerCode;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly accessibilityCode = accessibilityCode;
}
