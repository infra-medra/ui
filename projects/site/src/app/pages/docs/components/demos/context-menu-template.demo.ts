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
    { label: 'New file', icon: 'document-plus', shortcut: 'Ctrl+N' },
    { label: 'Duplicate', icon: 'document-duplicate', shortcut: 'Ctrl+D' },
    { label: 'Comments', icon: 'chat-bubble-left-ellipsis', badge: '3' },
    { separator: true },
    {
      label: 'Delete',
      icon: 'trash',
      shortcut: 'Del',
      class: 'text-danger-600 dark:text-danger-400',
    },
  ];
}
