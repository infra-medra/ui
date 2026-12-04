import { Component, signal } from '@angular/core';
import { SpeedDialComponent, type MenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-speed-dial-basic-demo',
  imports: [SpeedDialComponent],
  templateUrl: './speed-dial-basic.demo.html',
})
export class SpeedDialBasicDemo {
  protected readonly lastAction = signal('No action yet.');

  protected readonly items: MenuItem[] = [
    { label: 'Share', icon: 'fa-solid fa-upload' },
    { label: 'Copy link', icon: 'fa-solid fa-link' },
    { label: 'Delete', icon: 'fa-solid fa-trash' },
  ];

  protected onSelect(item: MenuItem): void {
    this.lastAction.set(`Selected: ${item.label}`);
  }
}
