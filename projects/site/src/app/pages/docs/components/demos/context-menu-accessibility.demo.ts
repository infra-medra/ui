import { Component } from '@angular/core';
import { ContextMenuDirective, type TieredMenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-context-menu-accessibility-demo',
  imports: [ContextMenuDirective],
  templateUrl: './context-menu-accessibility.demo.html',
})
export class ContextMenuAccessibilityDemo {
  protected readonly items: TieredMenuItem[] = [
    { label: 'Open' },
    { label: 'Rename' },
    { label: 'Share', items: [{ label: 'Copy link' }, { label: 'Email' }] },
    { separator: true },
    { label: 'Delete', class: 'text-danger-600 dark:text-danger-400' },
  ];
}
