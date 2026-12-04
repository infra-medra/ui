import { Component } from '@angular/core';
import type { RouteMeta } from '@analogjs/router';
import { ApiTableComponent } from '../../../shared/api-table';
import { ComponentDocComponent } from '../../../shared/component-doc';
import { ProseComponent } from '../../../shared/prose';
import { CodeBlockComponent } from '../../../shared/code-block';
import type { ApiEntry } from '../../../shared/api-entry';
import { AvatarBasicDemo } from './demos/avatar-basic.demo';
import { AvatarIconDemo } from './demos/avatar-icon.demo';
import { AvatarImageDemo } from './demos/avatar-image.demo';
import { AvatarBadgeDemo } from './demos/avatar-badge.demo';
import { AvatarShapeDemo } from './demos/avatar-shape.demo';
import { AvatarSizesDemo } from './demos/avatar-sizes.demo';
import { AvatarAvatarGroupDemo } from './demos/avatar-avatar-group.demo';
import { AvatarTemplateDemo } from './demos/avatar-template.demo';
import { AvatarAccessibilityDemo } from './demos/avatar-accessibility.demo';

import basicCode from './demos/avatar-basic.demo.html?raw';
import iconCode from './demos/avatar-icon.demo.html?raw';
import imageCode from './demos/avatar-image.demo.html?raw';
import badgeCode from './demos/avatar-badge.demo.html?raw';
import shapeCode from './demos/avatar-shape.demo.html?raw';
import sizesCode from './demos/avatar-sizes.demo.html?raw';
import avatarGroupCode from './demos/avatar-avatar-group.demo.html?raw';
import templateCode from './demos/avatar-template.demo.html?raw';
import accessibilityCode from './demos/avatar-accessibility.demo.html?raw';
import apiEntries from '../../../../content/api/avatar.json';
import introContent from '../../../../content/docs/avatar-intro.txt?raw';
import basicContent from '../../../../content/docs/avatar-basic.txt?raw';
import iconContent from '../../../../content/docs/avatar-icon.txt?raw';
import imageContent from '../../../../content/docs/avatar-image.txt?raw';
import badgeContent from '../../../../content/docs/avatar-badge.txt?raw';
import shapeContent from '../../../../content/docs/avatar-shape.txt?raw';
import sizesContent from '../../../../content/docs/avatar-sizes.txt?raw';
import avatarGroupContent from '../../../../content/docs/avatar-avatar-group.txt?raw';
import templateContent from '../../../../content/docs/avatar-template.txt?raw';
import accessibilityContent from '../../../../content/docs/avatar-accessibility.txt?raw';

const IMPORT_CODE = `import { AvatarComponent, AvatarGroupComponent } from '@medra.dev/ui';`;

const EXAMPLES = [
  { id: 'example-basic', label: 'Basic' },
  { id: 'example-icon', label: 'Icon' },
  { id: 'example-image', label: 'Image' },
  { id: 'example-badge', label: 'Badge' },
  { id: 'example-shape', label: 'Shape' },
  { id: 'example-sizes', label: 'Sizes' },
  { id: 'example-avatar-group', label: 'AvatarGroup' },
  { id: 'example-template', label: 'Template' },
  { id: 'example-accessibility', label: 'Accessibility' },
];

export const routeMeta: RouteMeta = {
  title: 'Avatar — MedraUi',
  meta: [
    {
      name: 'description',
      content:
        'Avatar component docs: custom content templates, images with automatic broken-image recovery, initials, custom icons, overlay badges, shapes, sizes, groups and accessibility guidance.',
    },
  ],
};

@Component({
  selector: 'app-docs-avatar',
  imports: [
    ComponentDocComponent,
    ProseComponent,
    ApiTableComponent,
    CodeBlockComponent,
    AvatarBasicDemo,
    AvatarIconDemo,
    AvatarImageDemo,
    AvatarBadgeDemo,
    AvatarShapeDemo,
    AvatarSizesDemo,
    AvatarAvatarGroupDemo,
    AvatarTemplateDemo,
    AvatarAccessibilityDemo,
  ],
  template: `
    <app-component-doc title="Avatar" slug="avatar" [examples]="examples">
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
      <div class="mt-4"><app-avatar-basic-demo /></div>
      <div class="mt-3"><app-code-block [code]="basicCode" /></div>

      <h2
        id="example-icon"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Icon
      </h2>
      <app-prose class="block" [content]="iconContent" />
      <div class="mt-4"><app-avatar-icon-demo /></div>
      <div class="mt-3"><app-code-block [code]="iconCode" /></div>

      <h2
        id="example-image"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Image
      </h2>
      <app-prose class="block" [content]="imageContent" />
      <div class="mt-4"><app-avatar-image-demo /></div>
      <div class="mt-3"><app-code-block [code]="imageCode" /></div>

      <h2
        id="example-badge"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Badge
      </h2>
      <app-prose class="block" [content]="badgeContent" />
      <div class="mt-4"><app-avatar-badge-demo /></div>
      <div class="mt-3"><app-code-block [code]="badgeCode" /></div>

      <h2
        id="example-shape"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Shape
      </h2>
      <app-prose class="block" [content]="shapeContent" />
      <div class="mt-4"><app-avatar-shape-demo /></div>
      <div class="mt-3"><app-code-block [code]="shapeCode" /></div>

      <h2
        id="example-sizes"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Sizes
      </h2>
      <app-prose class="block" [content]="sizesContent" />
      <div class="mt-4"><app-avatar-sizes-demo /></div>
      <div class="mt-3"><app-code-block [code]="sizesCode" /></div>

      <h2
        id="example-avatar-group"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        AvatarGroup
      </h2>
      <app-prose class="block" [content]="avatarGroupContent" />
      <div class="mt-4"><app-avatar-avatar-group-demo /></div>
      <div class="mt-3"><app-code-block [code]="avatarGroupCode" /></div>

      <h2
        id="example-template"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Template
      </h2>
      <app-prose class="block" [content]="templateContent" />
      <div class="mt-4"><app-avatar-template-demo /></div>
      <div class="mt-3"><app-code-block [code]="templateCode" /></div>

      <h2
        id="example-accessibility"
        class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-medium text-surface-900 dark:text-surface-50"
      >
        Accessibility
      </h2>
      <app-prose class="block" [content]="accessibilityContent" />
      <div class="mt-4"><app-avatar-accessibility-demo /></div>
      <div class="mt-3"><app-code-block [code]="accessibilityCode" /></div>

      <app-api-table api [entries]="apiEntries" />
    </app-component-doc>
  `,
})
export default class DocsAvatar {
  protected readonly examples = EXAMPLES;
  protected readonly importCode = IMPORT_CODE;
  protected readonly introContent = introContent;
  protected readonly apiEntries = apiEntries as ApiEntry[];
  protected readonly basicContent = basicContent;
  protected readonly basicCode = basicCode;
  protected readonly iconContent = iconContent;
  protected readonly iconCode = iconCode;
  protected readonly imageContent = imageContent;
  protected readonly imageCode = imageCode;
  protected readonly badgeContent = badgeContent;
  protected readonly badgeCode = badgeCode;
  protected readonly shapeContent = shapeContent;
  protected readonly shapeCode = shapeCode;
  protected readonly sizesContent = sizesContent;
  protected readonly sizesCode = sizesCode;
  protected readonly avatarGroupContent = avatarGroupContent;
  protected readonly avatarGroupCode = avatarGroupCode;
  protected readonly templateContent = templateContent;
  protected readonly templateCode = templateCode;
  protected readonly accessibilityContent = accessibilityContent;
  protected readonly accessibilityCode = accessibilityCode;
}
