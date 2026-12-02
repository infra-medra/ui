import { Component } from '@angular/core';
import { SpeedDialComponent, type MenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-speed-dial-linear-demo',
  imports: [SpeedDialComponent],
  templateUrl: './speed-dial-linear.demo.html',
})
export class SpeedDialLinearDemo {
  protected readonly items: MenuItem[] = [
    { label: 'Share', icon: 'arrow-up-tray' },
    { label: 'Copy link', icon: 'link' },
    { label: 'Delete', icon: 'trash' },
  ];
}
