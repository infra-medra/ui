import { Component, signal } from '@angular/core';
import { ButtonDirective, ContextMenuDirective, type TieredMenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-context-menu-global-demo',
  imports: [ButtonDirective, ContextMenuDirective],
  templateUrl: './context-menu-global.demo.html',
})
export class ContextMenuGlobalDemo {
  protected readonly enabled = signal(false);
  protected readonly lastAction = signal('No action yet.');
  protected readonly items: TieredMenuItem[] = [
    { label: 'Back to top', command: () => window.scrollTo({ top: 0 }) },
    { label: 'Copy page link', command: () => this.lastAction.set('Copy page link') },
    { separator: true },
    { label: 'Print', command: () => this.lastAction.set('Print') },
  ];
}
