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
      icon: 'link',
      items: [
        { label: 'Copy link' },
        { label: 'Email', icon: 'envelope' },
        { label: 'Export', icon: 'arrow-down-tray', items: [{ label: 'PDF' }, { label: 'PNG' }] },
      ],
    },
    { label: 'Rename', icon: 'pencil' },
    { separator: true },
    { label: 'Delete', icon: 'trash', class: 'text-danger-600 dark:text-danger-400' },
  ];
}
