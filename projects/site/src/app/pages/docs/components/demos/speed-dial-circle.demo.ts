import { Component } from '@angular/core';
import { SpeedDialComponent, type MenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-speed-dial-circle-demo',
  imports: [SpeedDialComponent],
  templateUrl: './speed-dial-circle.demo.html',
})
export class SpeedDialCircleDemo {
  protected readonly items: MenuItem[] = [
    { label: 'Share', icon: 'fa-solid fa-upload' },
    { label: 'Copy link', icon: 'fa-solid fa-link' },
    { label: 'Email', icon: 'fa-solid fa-envelope' },
    { label: 'Export', icon: 'fa-solid fa-download' },
    { label: 'Tag', icon: 'fa-solid fa-tag' },
    { label: 'Delete', icon: 'fa-solid fa-trash' },
  ];
}
