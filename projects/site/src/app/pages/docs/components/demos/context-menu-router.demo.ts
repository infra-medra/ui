import { Component } from '@angular/core';
import { ContextMenuDirective, type TieredMenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-context-menu-router-demo',
  imports: [ContextMenuDirective],
  templateUrl: './context-menu-router.demo.html',
})
export class ContextMenuRouterDemo {
  protected readonly items: TieredMenuItem[] = [
    { label: 'Installation guide', routerLink: '/docs/getting-started/installation' },
    { label: 'Quick start', routerLink: '/docs/getting-started/quick-start' },
    { separator: true },
    { label: 'Angular docs', url: 'https://angular.dev', target: '_blank' },
  ];
}
