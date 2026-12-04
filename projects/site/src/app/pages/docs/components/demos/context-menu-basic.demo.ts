import { Component, signal } from '@angular/core';
import { ContextMenuDirective, type TieredMenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-context-menu-basic-demo',
  imports: [ContextMenuDirective],
  templateUrl: './context-menu-basic.demo.html',
})
export class ContextMenuBasicDemo {
  protected readonly lastAction = signal('No action yet.');
  protected readonly items: TieredMenuItem[] = [
    { label: 'Open', icon: 'fa-solid fa-file-lines', command: () => this.lastAction.set('Open') },
    { label: 'Rename', icon: 'fa-solid fa-pencil', command: () => this.lastAction.set('Rename') },
    {
      label: 'Duplicate',
      icon: 'fa-regular fa-copy',
      command: () => this.lastAction.set('Duplicate'),
    },
    { separator: true },
    {
      label: 'Delete',
      icon: 'fa-solid fa-trash',
      class: 'text-danger-600 dark:text-danger-400',
      command: () => this.lastAction.set('Delete'),
    },
  ];
}
