import { Component } from '@angular/core';
import { DockComponent, type MenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-dock-router-demo',
  imports: [DockComponent],
  templateUrl: './dock-router.demo.html',
})
export class DockRouterDemo {
  protected readonly items: MenuItem[] = [
    { label: 'Steps docs', icon: 'document-text', routerLink: '/docs/components/steps' },
    { label: 'SpeedDial docs', icon: 'star', routerLink: '/docs/components/speed-dial' },
    { label: 'Angular docs', icon: 'home', url: 'https://angular.dev', target: '_blank' },
  ];
}
