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
    { label: 'Files', icon: 'folder' },
    { label: 'Mail', icon: 'envelope' },
    { label: 'Calendar', icon: 'calendar' },
    { label: 'Trash', icon: 'trash' },
  ];
}
