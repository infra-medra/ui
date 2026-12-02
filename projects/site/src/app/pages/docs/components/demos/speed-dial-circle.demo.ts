import { Component } from '@angular/core';
import { SpeedDialComponent, type MenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-speed-dial-circle-demo',
  imports: [SpeedDialComponent],
  templateUrl: './speed-dial-circle.demo.html',
})
export class SpeedDialCircleDemo {
  protected readonly items: MenuItem[] = [
    { label: 'Share', icon: 'arrow-up-tray' },
    { label: 'Copy link', icon: 'link' },
    { label: 'Email', icon: 'envelope' },
    { label: 'Export', icon: 'arrow-down-tray' },
    { label: 'Tag', icon: 'tag' },
    { label: 'Delete', icon: 'trash' },
  ];
}
