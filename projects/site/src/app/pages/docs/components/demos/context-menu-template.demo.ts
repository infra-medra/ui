import { Component } from '@angular/core';
import {
  BadgeComponent,
  ContextMenuDirective,
  IconComponent,
  type TieredMenuItem,
} from '@medra.dev/ui';

/** The template reads `shortcut`, an app-level field next to the item's own. */
interface ShortcutItem extends TieredMenuItem {
  readonly shortcut?: string;
}

@Component({
  selector: 'app-context-menu-template-demo',
  imports: [BadgeComponent, ContextMenuDirective, IconComponent],
  templateUrl: './context-menu-template.demo.html',
})
export class ContextMenuTemplateDemo {
  protected readonly items: ShortcutItem[] = [
    { label: 'New file', icon: 'fa-solid fa-file-circle-plus', shortcut: 'Ctrl+N' },
    { label: 'Duplicate', icon: 'fa-regular fa-copy', shortcut: 'Ctrl+D' },
    { label: 'Comments', icon: 'fa-solid fa-comment-dots', badge: '3' },
    { separator: true },
    {
      label: 'Delete',
      icon: 'fa-solid fa-trash',
      shortcut: 'Del',
      class: 'text-danger-600 dark:text-danger-400',
    },
  ];
}
