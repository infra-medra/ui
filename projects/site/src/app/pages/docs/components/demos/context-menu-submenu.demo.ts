import { Component } from '@angular/core';
import { ContextMenuDirective, type TieredMenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-context-menu-submenu-demo',
  imports: [ContextMenuDirective],
  templateUrl: './context-menu-submenu.demo.html',
})
export class ContextMenuSubmenuDemo {
  protected readonly items: TieredMenuItem[] = [
    {
      label: 'Share',
      icon: 'fa-solid fa-link',
      items: [
        { label: 'Copy link' },
        { label: 'Email', icon: 'fa-solid fa-envelope' },
        { label: 'Export', icon: 'fa-solid fa-download', items: [{ label: 'PDF' }, { label: 'PNG' }] },
      ],
    },
    { label: 'Rename', icon: 'fa-solid fa-pencil' },
    { separator: true },
    { label: 'Delete', icon: 'fa-solid fa-trash', class: 'text-danger-600 dark:text-danger-400' },
  ];
}
