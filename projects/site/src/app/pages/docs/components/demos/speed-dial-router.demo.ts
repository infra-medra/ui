import { Component } from '@angular/core';
import { SpeedDialComponent, type MenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-speed-dial-router-demo',
  imports: [SpeedDialComponent],
  templateUrl: './speed-dial-router.demo.html',
})
export class SpeedDialRouterDemo {
  protected readonly items: MenuItem[] = [
    { label: 'Steps docs', icon: 'fa-solid fa-file-lines', routerLink: '/docs/components/steps' },
    { label: 'Stepper docs', icon: 'fa-solid fa-file-lines', routerLink: '/docs/components/stepper' },
  ];
}
