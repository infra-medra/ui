import { Component } from '@angular/core';
import { SpeedDialComponent, type MenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-speed-dial-linear-demo',
  imports: [SpeedDialComponent],
  templateUrl: './speed-dial-linear.demo.html',
})
export class SpeedDialLinearDemo {
  protected readonly items: MenuItem[] = [
    { label: 'Share', icon: 'fa-solid fa-upload' },
    { label: 'Copy link', icon: 'fa-solid fa-link' },
    { label: 'Delete', icon: 'fa-solid fa-trash' },
  ];
}
