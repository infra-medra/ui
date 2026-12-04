import { Component, signal } from '@angular/core';
import { DockComponent, type MenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-dock-accessibility-demo',
  imports: [DockComponent],
  templateUrl: './dock-accessibility.demo.html',
})
export class DockAccessibilityDemo {
  protected readonly focusInside = signal(false);

  protected readonly items: MenuItem[] = [
    { label: 'Files', icon: 'fa-solid fa-folder' },
    { label: 'Mail', icon: 'fa-solid fa-envelope' },
    { label: 'Calendar', icon: 'fa-solid fa-calendar' },
    { label: 'Trash', icon: 'fa-solid fa-trash' },
  ];
}
