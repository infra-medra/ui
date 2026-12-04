import { Component } from '@angular/core';
import { DockComponent, type MenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-dock-router-demo',
  imports: [DockComponent],
  templateUrl: './dock-router.demo.html',
})
export class DockRouterDemo {
  protected readonly items: MenuItem[] = [
    { label: 'Steps docs', icon: 'fa-solid fa-file-lines', routerLink: '/docs/components/steps' },
    { label: 'SpeedDial docs', icon: 'fa-solid fa-star', routerLink: '/docs/components/speed-dial' },
    { label: 'Angular docs', icon: 'fa-solid fa-house', url: 'https://angular.dev', target: '_blank' },
  ];
}
