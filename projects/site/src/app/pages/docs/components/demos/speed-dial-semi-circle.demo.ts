import { Component } from '@angular/core';
import { SpeedDialComponent, type MenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-speed-dial-semi-circle-demo',
  imports: [SpeedDialComponent],
  templateUrl: './speed-dial-semi-circle.demo.html',
})
export class SpeedDialSemiCircleDemo {
  protected readonly items: MenuItem[] = [
    { label: 'Share', icon: 'fa-solid fa-upload' },
    { label: 'Copy link', icon: 'fa-solid fa-link' },
    { label: 'Delete', icon: 'fa-solid fa-trash' },
  ];
}
