import { Component } from '@angular/core';
import { DockComponent, IconComponent, type MenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-dock-template-demo',
  imports: [DockComponent, IconComponent],
  templateUrl: './dock-template.demo.html',
})
export class DockTemplateDemo {
  protected readonly items: MenuItem[] = [
    { label: 'Mail', icon: 'fa-solid fa-envelope' },
    { label: 'Calendar', icon: 'fa-solid fa-calendar' },
    { label: 'Photos', icon: 'fa-solid fa-image' },
    { label: 'Trash', icon: 'fa-solid fa-trash' },
  ];

  /** One tile color per position in the dock. */
  protected readonly tileColors = [
    'bg-brand-100 text-brand-700 dark:bg-brand-900 dark:text-brand-200',
    'bg-success-100 text-success-700 dark:bg-success-900 dark:text-success-200',
    'bg-warn-100 text-warn-700 dark:bg-warn-900 dark:text-warn-200',
    'bg-surface-200 text-surface-700 dark:bg-surface-700 dark:text-surface-100',
  ];
}
