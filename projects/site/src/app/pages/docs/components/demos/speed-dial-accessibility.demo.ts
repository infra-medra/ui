import { Component } from '@angular/core';
import { SpeedDialComponent, type MenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-speed-dial-accessibility-demo',
  imports: [SpeedDialComponent],
  templateUrl: './speed-dial-accessibility.demo.html',
})
export class SpeedDialAccessibilityDemo {
  protected readonly items: MenuItem[] = [
    { label: 'Edit', icon: 'fa-solid fa-pencil' },
    { label: 'Duplicate', icon: 'fa-regular fa-copy' },
    { label: 'Delete', icon: 'fa-solid fa-trash' },
  ];
}
