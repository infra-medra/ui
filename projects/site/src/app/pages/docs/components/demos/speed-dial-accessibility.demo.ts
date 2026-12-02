import { Component } from '@angular/core';
import { SpeedDialComponent, type MenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-speed-dial-accessibility-demo',
  imports: [SpeedDialComponent],
  templateUrl: './speed-dial-accessibility.demo.html',
})
export class SpeedDialAccessibilityDemo {
  protected readonly items: MenuItem[] = [
    { label: 'Edit', icon: 'pencil' },
    { label: 'Duplicate', icon: 'document-duplicate' },
    { label: 'Delete', icon: 'trash' },
  ];
}
