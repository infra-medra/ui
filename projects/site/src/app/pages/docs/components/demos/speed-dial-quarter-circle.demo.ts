import { Component } from '@angular/core';
import { SpeedDialComponent, type MenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-speed-dial-quarter-circle-demo',
  imports: [SpeedDialComponent],
  templateUrl: './speed-dial-quarter-circle.demo.html',
})
export class SpeedDialQuarterCircleDemo {
  protected readonly items: MenuItem[] = [
    { label: 'Share', icon: 'arrow-up-tray' },
    { label: 'Copy link', icon: 'link' },
    { label: 'Delete', icon: 'trash' },
  ];
}
