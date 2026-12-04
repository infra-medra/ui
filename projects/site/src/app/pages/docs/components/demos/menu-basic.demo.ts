import { Component, signal } from '@angular/core';
import { ButtonDirective, MenuComponent, type MenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-menu-basic-demo',
  imports: [ButtonDirective, MenuComponent],
  templateUrl: './menu-basic.demo.html',
})
export class MenuBasicDemo {
  protected readonly lastAction = signal('No action yet.');

  protected readonly items: MenuItem[] = [
    { label: 'New file', icon: 'fa-solid fa-file-circle-plus', command: () => this.lastAction.set('Selected: New file') },
    { label: 'Rename', icon: 'fa-solid fa-pencil', command: () => this.lastAction.set('Selected: Rename') },
    { separator: true },
    { label: 'Delete', icon: 'fa-solid fa-trash', command: () => this.lastAction.set('Selected: Delete') },
  ];
}
